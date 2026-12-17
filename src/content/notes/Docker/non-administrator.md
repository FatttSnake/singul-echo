---
title: '非管理员执行 docker 命令'
---

1. 添加 docker 群组

```bash
sudo groupadd docker
```

2. 将用户添加到 docker 群组

```bash
sudo usermod -aG docker {用户名}
```

3. 重新登录用户
