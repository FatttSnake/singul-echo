---
title: '常见问题'
---

## Unable to find vcvarsall.bat

修改 `<graalvm-jdk-home>\bin` 目录下的 `native-image.cmd` 文件

```java
@echo off
call "C:\Program Files\Microsoft Visual Studio\2022\Community\VC\Auxiliary\Build\vcvars64.bat"
```
