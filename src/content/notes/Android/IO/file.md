---
title: '文件操作'
---

## 文件选择

```kotlin
var fileChooserCallback by remember { mutableStateOf<ValueCallback<Array<Uri>>?>(null) }
  
val fileChooserLauncher = rememberLauncherForActivityResult(
		ActivityResultContracts.StartActivityForResult()
	) {
        if (it.resultCode == Activity.RESULT_OK) {
            it.data?.data?.let { uri ->
                fileChooserCallback?.onReceiveValue(arrayOf(uri))
            } ?: {
                fileChooserCallback?.onReceiveValue(emptyArray())
            }
        } else {
            fileChooserCallback?.onReceiveValue(emptyArray())
        }
    }

fileChooserCallback = filePathCallback  // save fileChooserCallback
val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
    addCategory(Intent.CATEGORY_OPENABLE)
    type = "*/*"
}
fileChooserLauncher.launch(
    Intent.createChooser(
        intent,
        ResourcesUtils.getString(
            context = context,
            resId = R.string.core_file_select_one_text
        )
    )
)
```
