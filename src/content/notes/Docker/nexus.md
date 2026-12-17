---
title: 'Nexus 相关问题处理'
---

## Nginx 反向代理 Nexus, Docker push 失败

```nginx
server {
	# Disable any limits to avoid HTTP 413 for large image uploads
	client_max_body_size 0;
	# Required to avoid HTTP 411: see Issue #1486 (https://github.com/docker/docker/issues/1486)
	chunked_transfer_encoding on;
}
```
