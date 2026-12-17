---
title: '网络访问'
---

## 允许调用 http API

`AndroidManifest.xml` 添加以下内容

```xml
<application
	...
	android:networkSecurityConfig="@xml/network_security_config"
	...>
		...
</application>
```

创建文件 `res/xml/network_security_config.xml` ，添加以下内容：

```xml
<?xml version="1.0" encoding="utf-8"?>  
<network-security-config>  
    <base-config cleartextTrafficPermitted="true">  
        <trust-anchors>
	        <certificates src="system" />  
	    </trust-anchors>
	</base-config>
</network-security-config>
```
