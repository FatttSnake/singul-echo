---
title: '远程访问'
---

## 1. 无认证远程访问

### 1.1 配置 `Docker` 守护进程

```shell
sudo mkdir -p /etc/systemd/system/docker.service.d

cat <<EOF | sudo tee /etc/systemd/system/docker.service.d/override.conf
[Service]
ExecStart=
ExecStart=/usr/bin/dockerd \
  -H fd:// \
  -H tcp://0.0.0.0:2375 \
  --containerd=/run/containerd/containerd.sock
EOF
```

### 1.2 重载配置

```shell
sudo systemctl daemon-reload
sudo systemctl restart docker
```

### 1.3 防火墙放行

```shell
sudo firewall-cmd --zone=public --add-port=2375/tcp --permanent
```

## 2. 配置密钥访问

### 2.1 生成 CA 证书

```shell
# CA私钥 (密码保护)
openssl genrsa -aes256 -out ca-key.pem 4096

# CA证书 (有效期10年)
openssl req -new -x509 -days 3650 -key ca-key.pem -sha256 -out ca.pem
```

### 2.2 生成服务器证书

```shell
# 服务器私钥
openssl genrsa -out server-key.pem 4096

# 生成证书签名请求(CSR)
openssl req -subj "/CN=$(hostname)" -sha256 -new -key server-key.pem -out server.csr

# 创建证书扩展文件
echo "subjectAltName = IP:$(hostname -I | awk '{print $1}'),IP:0.0.0.0" > extfile.cnf
#echo "subjectAltName = DNS:$(hostname),IP:$(hostname -I | awk '{print $1}'),IP:0.0.0.0" > extfile.cnf
echo "extendedKeyUsage = serverAuth" >> extfile.cnf

# 签发服务器证书
openssl x509 -req -days 3650 -sha256 -in server.csr -CA ca.pem -CAkey ca-key.pem \
  -CAcreateserial -out server-cert.pem -extfile extfile.cnf
```

### 2.3 生成客户端证书

```shell
# 客户端私钥
openssl genrsa -out key.pem 4096

# 客户端CSR
openssl req -subj '/CN=client' -new -key key.pem -out client.csr

# 客户端证书扩展
echo "extendedKeyUsage = clientAuth" > extfile-client.cnf

# 签发客户端证书
openssl x509 -req -days 365 -sha256 -in client.csr -CA ca.pem -CAkey ca-key.pem \
  -CAcreateserial -out cert.pem -extfile extfile-client.cnf
```

### 2.4 删除多余文件

```shell
rm -v client.csr server.csr extfile*.cnf
```

### 2.5 修改权限

```shell
chmod -v 0400 ca-key.pem key.pem server-key.pem
chmod -v 0444 ca.pem server-cert.pem cert.pem
```

## 2.6 配置 `Docker` 守护进程

```shell
sudo mkdir -p /etc/systemd/system/docker.service.d

cat <<EOF | sudo tee /etc/systemd/system/docker.service.d/override.conf
[Service]
ExecStart=
ExecStart=/usr/bin/dockerd \
  --tlsverify \
  --tlscacert=/opt/remote-dev/docker-ca/ca.pem \
  --tlscert=/opt/remote-dev/docker-ca/server-cert.pem \
  --tlskey=/opt/remote-dev/docker-ca/server-key.pem \
  -H fd:// \
  -H tcp://0.0.0.0:2376 \
  --containerd=/run/containerd/containerd.sock
EOF
```

### 2.7 重载配置

```shell
sudo systemctl daemon-reload
sudo systemctl restart docker
```

### 2.8 防火墙放行

```shell
sudo firewall-cmd --zone=public --add-port=2376/tcp --permanent
```
