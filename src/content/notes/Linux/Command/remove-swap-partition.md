---
title: '删除 Swap 分区'
description: '删除 Swap 分区并扩容主分区'
---

## 1. 关闭 swap

```shell
sudo swapoff /dev/vda2
```

## 2. 修改分区

编辑磁盘

```shell
sudo fdisk /dev/vda
```

查看分区

```
Command (m for help): p
```

删除分区

```
Command (m for help): d
Partition number (1,2, default 2): 2
```

保存并应用修改

```
Command (m for help): w
```

## 3. 扩容主分区

安装 gdisk (仅 GPT 格式需要)

```shell
sudo dnf install gdisk
```

安装 growpart

```shell
sudo dnf install cloud-utils-growpart
```

执行扩容

```shell
sudo growpart /dev/vda 1
```

扩容文件系统

```shell
sudo resize2fs /dev/vda1
```

删除开机自动加载 Swap 配置

```shell
sudo vim /etc/fstab
```

*删除：*

```
/dev/vda2 none swap sw 0 0
```
