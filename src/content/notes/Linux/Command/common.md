---
title: '常用命令'
---

## 查看端口占用

```bash
lsof -i:{端口}
```

---

## Git 设置代理

```bash
git config --global http.proxy {代理地址}
```

---

## GPG 列出密钥

```bash
gpg --list-keys
```

---

## GPG 导入密钥

```bash
gpg --pinentry-mode loopback --import {文件名}
```

---

## GPG 导出密钥

```bash
gpg -a -o {文件名} --export-secret-keys {Key ID}
```

---

## GPG 指定 `Home` 目录

```bash
gpg --homedir {目录} --list-keys
```

---

## npm 设置代理

```bash
npm config set proxy={代理地址}
```

---

## pnpm 设置代理

```bash
pnpm config set proxy {代理地址}
```

---

## 查找文件时排除目录

```shell
find / -path /mnt -prune -o -name .m2 -type d -print
find / \( -path /mnt -o -path /tmp \) -prune -o -name .m2 -type d -print
```

- path /mnt：匹配路径 /mnt。
- prune：不进入 /mnt 目录进行搜索。
- o：逻辑“或”，表示如果前面的条件不匹配（即路径不是 /mnt），则执行后面的操作。
- name .m2：查找名为 .m2 的文件或目录。
- type d：只匹配目录（因为 .m2 通常是目录）。
- print：打印匹配的路径。

