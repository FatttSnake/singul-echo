---
title: 'MySQL 初始化'
---

## 命令

```shell
sudo mysql_secure_installation
```

## 操作

```text
Securing the MySQL server deployment.

---------- 分支 1-1 开始：如果未设置 root 密码，默认密码为空 ----------
Connecting to MySQL using a blank password.
---------- 分支 1-1 结束 ----------

---------- 分支 1-2 开始：如果已设置 root 密码，需手动输入 ----------
Enter password for user root:
---------- 分支 1-2 结束 ----------

VALIDATE PASSWORD COMPONENT can be used to test passwords
and improve security. It checks the strength of password
and allows the users to set only those passwords which are
secure enough. Would you like to setup VALIDATE PASSWORD component?

Press y|Y for Yes, any other key for No: 

---------- 分支 2-1 开始：输入 y 或 Y ----------
There are three levels of password validation policy:

LOW    Length >= 8  # 弱，长度 >= 8
MEDIUM Length >= 8, numeric, mixed case, and special characters  # 中，长度 >= 8 且包含数字、大小写字母和特殊字符
STRONG Length >= 8, numeric, mixed case, special characters and dictionary                  file  # 强，长度 >= 8 且包含数字、大小写字母、特殊字符和非常见单词弱密码

Please enter 0 = LOW, 1 = MEDIUM and 2 = STRONG:  # 选择密码验证策略等级
---------- 分支 2-1 结束： ----------

---------- 分支 2-2 开始：输入 y 或 Y 之外的其他内容 ----------

---------- 分支 2-2 结束： ----------


Please set the password for root here.

New password:  # 设置 root 密码

Re-enter new password:  # 重复 root 密码


By default, a MySQL installation has an anonymous user,
allowing anyone to log into MySQL without having to have
a user account created for them. This is intended only for
testing, and to make the installation go a bit smoother.
You should remove them before moving into a production
environment.

Remove anonymous users? (Press y|Y for Yes, any other key for No) :  # 移除匿名用户


Normally, root should only be allowed to connect from
'localhost'. This ensures that someone cannot guess at
the root password from the network.

Disallow root login remotely? (Press y|Y for Yes, any other key for No) :  # 禁用 root 账户远程登录

By default, MySQL comes with a database named 'test' that
anyone can access. This is also intended only for testing,
and should be removed before moving into a production
environment.


Remove test database and access to it? (Press y|Y for Yes, any other key for No) :  # 移除测试数据库

Reloading the privilege tables will ensure that all changes
made so far will take effect immediately.

Reload privilege tables now? (Press y|Y for Yes, any other key for No) :  # 重新加载权限表

All done!
```
