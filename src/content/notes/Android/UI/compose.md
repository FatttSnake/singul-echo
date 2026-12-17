---
title: 'Jetpack Compose'
description: 'Compose 相关问题处理'
---

## 圆角处理聚焦 mask 不匹配问题

```kotlin
Card(
	modifier = Modifier
		.clip(RoundedCornerShape(8.dp)), // Mask
	shape = RoundedCornerShape(8.dp)
)
```

---

## pixel 转 dp

```kotlin
val dp = with(LocalDensity.current) { 8.toDp() }
```

---

## 隐藏超出组件范围的内容

```kotlin
Box(
	modifier
		.clipToBounds()
)
```

---

## ClickableText

```kotlin 
val context = LocalContext.current
val primaryColor = MaterialTheme.colorScheme.primary
val annotatedString = buildAnnotatedString {
    val clickablePart = ResourcesUtils.getString(
        context = context,
        resId = replaceText
    )
    val mainText = ResourcesUtils.getString(
        context = context,
        resId = text,
        clickablePart
    )
    append(mainText.substringBefore(clickablePart))
    pushLink(LinkAnnotation.Clickable(
        tag = "Click",
        linkInteractionListener = { onClick() }
    ))
    withStyle(style = SpanStyle(color = primaryColor)) {
        append(clickablePart)
    }
    pop()
    append(mainText.substringAfter(clickablePart))
}

Text(text = annotatedString)
```
