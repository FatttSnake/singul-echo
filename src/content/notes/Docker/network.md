---
title: 'Docker 网络相关配置'
---

## 加速


### 镜像加速

编辑 `/etc/docker/daemon.json` 添加：

```json
{
	"registry-mirrors": [
		"https://dockerhub.icu/"
	]
}
```

---

### `docker pull` 代理

创建目录：

```bash
sudo mkdir /etc/systemd/system/docker.service.d
```

编辑 `/etc/systemd/system/docker.service.d/http-proxy.conf` 添加：

```ini
[Service]
Environment="HTTP_PROXY={代理地址}"
Environment="HTTPS_PROXY={代理地址}"
```

重启服务：

```bash
sudo systemctl daemon-reload
sudo systemctl restart docker
```

---

### `docker build` 代理

添加 `--build-arg` 参数：

```bash
docker build --build-arg http_proxy=http://172.17.0.1:{端口} --build-arg https_proxy=http://172.17.0.1:{端口} ...
```

---

### docker daemon 代理

编辑 `/etc/docker/daemon.json` 添加：

```json
{
	"proxies":
		{
			"http-proxy": "http://127.0.0.1:{端口}",
			"https-proxy": "http://127.0.0.1:{端口}",
			"no-proxy": "localhost, 127.0.0.0/8"
		}
}
```

~~*只对 `build` 和 `run` 有效*~~
~~*一个容器一旦生成， 这些环境变量（`http_proxy` `https_proxy` `ftp_proxy` `no_proxy`）就会被继承到容器中， 就算把 `config.json` 删除， 这个容器依然使用创建时的环境变量，可以手动在容器内重新设置这些环境变量*~~

---

## 访问主机

docker-compose

```yaml
services:
	xxx:
        extra_hosts:
            - "host.docker.internal:host-gateway"
```

主机:：`host.docker.internal`
