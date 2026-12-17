---
title: 'Gradle 签名'
description: 'Kotlin DSL Android 应用签名脚本'
---

配置 Release 签名

```kotlin
import java.io.FileInputStream  
import java.util.Properties  
  
val keystoreProperties = rootProject.file("keystore.properties").run {  
    if (!exists()) {  
        null  
    } else {  
        Properties().apply {  
            load(FileInputStream(this@run))  
        }  
    }  
}

android {
	signingConfigs {  
	    keystoreProperties?.let {  
	        create("release") {  
	            storeFile = rootProject.file(it["storeFile"] as String)  
	            storePassword = it["storePassword"] as String  
	            keyAlias = it["keyAlias"] as String  
	            keyPassword = it["keyPassword"] as String  
	        }  
	    }
    }
	
	buildTypes {
		release {
			signingConfig = signingConfigs.findByName("release")
		}
	}
}
```
