---
title: 'Base64 相关代码'
---

## string ↔ base64（仅支持 ASCII）

```javascript
btoa('xxxx')  // 'eHh4eA=='
atob('eHh4eA==')  // 'xxxx'
```

---

## string ↔ encodeURI ↔ base64

```javascript
btoa(encodeURIComponent('你好xxxx'))  // 'JUU0JUJEJUEwJUU1JUE1JUJEeHh4eA=='
decodeURIComponent(atob('JUU0JUJEJUEwJUU1JUE1JUJEeHh4eA=='))  // '你好xxxx'
```

---

## string ↔ Uint8Array ↔ base64

```javascript
btoa(String.fromCharCode(...new TextEncoder().encode('你好xxxx')))  // '5L2g5aW9eHh4eA=='
new TextDecoder().decode(Uint8Array.from(atob('5L2g5aW9eHh4eA=='), c => c.charCodeAt(0)))  // '你好xxxx'
```

---

## string ↔ base64 (Node.js)

```javascript
Buffer.from('你好xxxx').toString('base64')  // '5L2g5aW9eHh4eA=='
Buffer.from('5L2g5aW9eHh4eA==', 'base64').toString()  // '你好xxxx'
```
