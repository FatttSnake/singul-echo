---
title: 'MySQL 用户操作'
---

## 创建用户并设置密码

```sql
CREATE USER '用户名'@'主机名' IDENTIFIED BY '密码';
```

## 修改密码

```sql
ALTER USER '用户名'@'主机名' IDENTIFIED BY '新密码';
```

## 授予权限

授予单个数据库

```sql
GRANT SELECT, INSERT, UPDATE, DELETE ON 数据库名.* TO '用户名'@'主机名';
```

给管理员授予所有权限（包括授权权限）

```sql
GRANT ALL PRIVILEGES ON *.* TO '用户名'@'主机名' WITH GRANT OPTION;
```

## 重新加载权限表

```sql
FLUSH PRIVILEGES;
```

