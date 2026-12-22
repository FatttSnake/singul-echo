---
title: '重置 MySQL'
---

```shell
sudo systemctl stop mysqld
sudo rm -rf /var/lib/mysql/*
sudo systemctl start mysqld
```
