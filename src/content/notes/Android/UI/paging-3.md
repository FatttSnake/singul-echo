---
title: 'Paging 3 相关问题处理'
---

## 解决滚动无法自动加载下一页 问题

```kotlin
items(
	count = pagingItems.itemCount // 使用 count
)
```

---

## 解决一次性加载全部页面 问题

```kotlin
items(
	count = pagingItems.itemCount
//	key = {} // 移除key
)
```
