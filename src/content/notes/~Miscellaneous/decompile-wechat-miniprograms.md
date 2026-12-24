---
title: '反编译微信小程序'
---

## 1. 一键解包（未分包）

[GitHub - zhuweiyou/wxapkg: 微信小程序一键解密和解包工具](https://github.com/zhuweiyou/wxapkg)

## 2. 分步解包（完整源码）

> [微信小程序反编译尝试-CSDN博客](https://blog.csdn.net/u010682223/article/details/148472964)

### 2.1 安装 `wedecode`

```shell
npm i wedecode
```

### 2.2 解密

使用 `node_modules\wedecode\decryption-tool\UnpackMiniApp.exe` 进行解密

### 2.3 反编译

```shell
npx wedecode
```

选择 `直接指定包路径（非扫描）`

输入 `decrypt` 包路径
