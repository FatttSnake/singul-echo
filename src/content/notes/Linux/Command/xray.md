---
title: 'Xray 服务端搭建问题处理'
---

## 443 端口绑定权限不足

Failed to start: app/proxyman/inbound: failed to listen TCP on 443 > transport/internet: failed to listen on address: 0.0.0.0:443 > transport/internet/tcp: failed to listen TCP on 0.0.0.0:443 > listen tcp 0.0.0.0:443: bind: permission denied

```shell
sudo setcap CAP_NET_BIND_SERVICE=+eip /usr/local/bin/xray
```

---

## 访问 `/opt/1panel/www/xhttp_client_upload.sock.lock` 权限不足

Failed to start: app/proxyman/inbound: failed to listen Unix Domain Socket on /opt/1panel/www/xhttp_client_upload.sock,0666 > transport/internet: failed to listen on unix address: /opt/1panel/www/xhttp_client_upload.sock,0666 > transport/internet/splithttp: failed to listen UNIX domain socket for XHTTP on /opt/1panel/www/xhttp_client_upload.sock,0666 > open /opt/1panel/www/xhttp_client_upload.sock.lock: permission denied

```shell
sudo chmod o+w /opt/1panel/www
```
