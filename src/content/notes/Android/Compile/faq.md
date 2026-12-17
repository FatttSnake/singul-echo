---
title: '常见问题'
description: '常见问题及其解决方案'
order: 1
---

## `'xxx'' is marked unstable with @Incubating`

```kotlin
@Suppress("UnstableApiUsage")
dependencyResolutionManagement {  
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)  
    repositories {  
        google()  
        mavenCentral()  
    }  
}
```
