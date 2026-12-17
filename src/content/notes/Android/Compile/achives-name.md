---
title: '产物文件名'
description: '自定义产物文件名，方便归档管理'
---

## 设置 `outputFileName` （仅对 APK 有效）

```kotlin
android {  
	applicationVariants.all {  
	    outputs.all {  
	        if (this is BaseVariantOutputImpl) {  
	            outputFileName =  
	                "${applicationId}-v${defaultConfig.versionName}(${defaultConfig.versionCode})-${buildType.name}.${outputFile.extension}"  
	        }  
	    }  
	}
}
```

---

## 设置 `archivesBaseName`

```kotlin
android {
	defaultConfig {
		setProperty("archivesBaseName", "$applicationId-v$versionName($versionCode)")
	}
}
```
