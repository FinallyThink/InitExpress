# Mysql安装与使用(ubuntu)

```
$ sudo apt-get update  #更新软件源
$ sudo apt-get install mysql-server  #安装mysql
```

## 确认是否安装成功

```
 sudo netstat -tap | grep mysql 
```

## 启动关闭myslq
```
Linux
1.启动：/etc/init.d/mysqld start
2.停止：/etc/init.d/mysqld stop
3.重启：/etc/init.d/mysqld restart

Ubuntu 
1.启动：/etc/init.d/mysql start
2.停止：/etc/init.d/mysql stop
3.重启：/etc/init.d/mysql restart
```

## 如果出现乱码

(1)编辑配置文件。sudo vi /etc/mysql/mysql.conf.d/mysqld.cnf
(2)在[mysqld]下添加一行character_set_server=utf8。如下图

![Image text](./img/md_img/mysql_md/1.png)

## 重置root密码

```
ALTER USER 'root'@'localhost' IDENTIFIED BY '新密码';  #!用update保存的密码是明文
```


# 设置

## 远程访问设置

首先要注释掉 /etc/mysql/mysql.conf.d/mysqld.cnf 的 bind-address = 127.0.0.1。
或者把bind-address 改为你的开发ip

```
vi /etc/mysql/mysql.conf.d/mysqld.cnf #编辑文件
注:
1. 按 i 插入字符
2. 按 ESC 推出编辑模式
3. 按 SHIF + : 输入 wq 保存编辑并推出 !q 强行推出 q 不保存推出
```

###  删除匿名用户

旧版本mysql 有匿名用户 新版本没有（~~我忘记是从哪个版本开始没有匿名用户~~） 
为了安全起见请执行以下命令

```
mysql -u root -p         #登录mysql
mysql> use mysql;        #切换数据库
mysql> select user ,host from user; # 查看用户
mysql> delete from user where user=''; 删除用户
```

### 增加远程用户

```
旧版本  
mysql> grant all privileges on *.* to 'UserName'@'%' identified by 'PassWord' with grant option;

新版本执行以下命令
mysql> create user 'UserName'@'%' identified by 'PassWord'; 
mysql> grant privileges on *.* to 'username'@'%';  #赋予权限

撤销权限
mysql> revoke privilege ON databasename.tablename from 'username'@'%[host]';

刷新数据库
flush privileges;

注: all privileges 是指全部权限 , on *.* 是指所有的库, % 是指所有的ip都可以用这个账号登录

```
## 更改mysql端口号

```
编辑这个文件 
vi /etc/mysql/mysql.conf.d/mysqld.cnf 

在 [mysqld]下 加上下面这段话

port = 123456

将你的mysql 端口设置为123456 当然你不要直接复制粘贴设置为123456;
```

## 参考文献

《MYSQL基础教程》 人民邮电出版社 2020 1.1 版
