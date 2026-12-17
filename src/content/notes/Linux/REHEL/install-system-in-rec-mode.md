---
title: 'Recovery Mode 下安装 Linux 操作系统'
---

## 1. 启动 Recovery Mode

***<u>记录 IP 配置</u>***

## 2. 格式化磁盘（可选）

### 2.1 查看磁盘信息

```shell
lsblk
```

### 2.2 分区

```shell
gdisk /dev/vdb
```

```
o  创建新的 GPT 分区表

n    新建分区
1    分区号
     起始扇区：默认
+1M  结束扇区
ef02 BIOS 启动分区

n    新建分区
2    分区号
     起始扇区：默认
     结束扇区：默认
8300 Linux 文件系统

w  写入并退出
```

### 2.3 格式化

```shell
mkfs.ext4 /dev/vdb2
```

## 3. 配置安装器

修改 /dev/shm 大小

```shell
mount -o remount,size=1536M /dev/shm
```

### 3.1 下载 boot 镜像

```shell
wget https://dl.rockylinux.org/pub/rocky/9/isos/x86_64/Rocky-9-latest-x86_64-boot.iso
```

### 3.2 写入镜像到 Recovery Mode 磁盘

```shell
dd if=Rocky-9-latest-x86_64-boot.iso of=/dev/vda bs=4M status=progress
```

## 4. 安装系统

### 4.1 从服务器控制台重启服务器，并通过 VNC 操作

### 4.2 清理磁盘占用

`Ctrl + Alt + F2` 切换到控制台

```shell
wipefs -a /dev/vdb
```

`Ctrl + Alt + F6` 切换到安装器

### 4.3 正常操作安装系统

进入安装器，正常安装系统即可

*如无网络连接，则按已记录的 IP 配置进行设置*
