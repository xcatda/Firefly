---
title: Ubuntu Java MC开服
published: 2026-03-12
description: '使用Ubuntu开服MC'
image: './images/farbic.png'
tags: [折腾, 游戏]
category: '折腾'
draft: false 
lang: ''
---
误删Linux引导，/efi/Ubuntu/文件夹删除

![Ubuntu 图片 1](images/ubuntu-mc-server/ubuntu-mc-server-01.png)

尝试在虚拟机中修复

![Ubuntu 图片 2](images/ubuntu-mc-server/ubuntu-mc-server-02.png)

报错

尝试编辑.vmx文件来启用uefi

![Ubuntu 图片 3](images/ubuntu-mc-server/ubuntu-mc-server-03.png)

更该成功

![Ubuntu 图片 4](images/ubuntu-mc-server/ubuntu-mc-server-04.png)

无法引导

可能与电脑没有TPM可信任模块有关

尝试物理机修复

![Ubuntu 图片 5](images/ubuntu-mc-server/ubuntu-mc-server-05.jpeg)

报错，以为物理机的问题，看了一眼发现是没网，wifi不能用，只能插网线

![Ubuntu 图片 6](images/ubuntu-mc-server/ubuntu-mc-server-06.jpeg)

换了个造型，一切正常

![Ubuntu 图片 7](images/ubuntu-mc-server/ubuntu-mc-server-07.jpeg)

成功安装修复软件

![Ubuntu 图片 8](images/ubuntu-mc-server/ubuntu-mc-server-08.jpeg)

修复成功，Linux to go制作成功

回到虚拟机，虚拟机启动物理操作系统

![Ubuntu 图片 9](images/ubuntu-mc-server/ubuntu-mc-server-09.png)

重新创建虚拟机，发现更换了Ubuntu64位后可以用uefi引导

![Ubuntu 图片 10](images/ubuntu-mc-server/ubuntu-mc-server-10.png)

成功引导，美滋滋进系统

![Ubuntu 图片 11](images/ubuntu-mc-server/ubuntu-mc-server-11.png)

开始尝试搭建我的世界服务器

安装java

额，有点艰辛

也算是用apt install在线安装上了，但是不知道怎么用这种方式安装不知道包名的软件

先搞远程连接，xshell，没这win和linux数据不好传

刚开始连不上，感觉是没开放端口，也可能虚拟机IP不对

不仅ip不对，原来还要安装ssh的包

![Ubuntu 图片 12](images/ubuntu-mc-server/ubuntu-mc-server-12.png)

连上了oiii

![Ubuntu 图片 13](images/ubuntu-mc-server/ubuntu-mc-server-13.png)

装上mcsmanage，方便管理

网络问题，尝试手动安装

![Ubuntu 图片 14](images/ubuntu-mc-server/ubuntu-mc-server-14.png)

Xftp传输失败，感觉和权限有关，上传到/home下正常

果然是权限不够

在终端用sudo mv移过去了

用删除命令rm -rf 文件夹路径删除了移过去的压缩包

- `-r` 表示递归删除目录及其内容。
- `-f` 表示强制删除，不提示确认。

解压第二个包时发现多了一层目录

Sudo mv /\*移动文件夹内所有文件，这个通配符的妙用

![Ubuntu 图片 15](images/ubuntu-mc-server/ubuntu-mc-server-15.png)

![Ubuntu 图片 16](images/ubuntu-mc-server/ubuntu-mc-server-16.png)

安装完成，现在开个端口就可以访问了一个是23333一个24444

发先开放后还是连接不上，回头看报告，原来有个终端未运行，而且要两个终端后台运行

![Ubuntu 图片 17](images/ubuntu-mc-server/ubuntu-mc-server-17.png)

看不懂啊，尝试问豆包

![Ubuntu 图片 18](images/ubuntu-mc-server/ubuntu-mc-server-18.png)

所以这是版本问题吗

照着这样去做了

![Ubuntu 图片 19](images/ubuntu-mc-server/ubuntu-mc-server-19.png)

第二步没有清理，应该影响不大，因为已经跑起来了！！！

![Ubuntu 图片 20](images/ubuntu-mc-server/ubuntu-mc-server-20.png)

![Ubuntu 图片 21](images/ubuntu-mc-server/ubuntu-mc-server-21.png)

中途出现了一个小问题，巴拉巴拉啥的咱也看不懂，反正这样做就是对的

我宣布这次豆包大力功！！！

![Ubuntu 图片 22](images/ubuntu-mc-server/ubuntu-mc-server-22.png)

连上了！！！oiii

准备核心中….

![Ubuntu 图片 23](images/ubuntu-mc-server/ubuntu-mc-server-23.png)

这是爆内存了吗hahaha

我是傻逼，不识字

Invalid maximum heap size: -Xmx无效的最大堆内存大小：-Xmx

![Ubuntu 图片 24](images/ubuntu-mc-server/ubuntu-mc-server-24.png)

原来是多打了一个空格

![Ubuntu 图片 25](images/ubuntu-mc-server/ubuntu-mc-server-25.png)

跑起来力

![Ubuntu 图片 26](images/ubuntu-mc-server/ubuntu-mc-server-26.png)

HELLO WORLD！

启动参数有待改进

参见[Arclight 服务端完全配置指南\_arclight服务端-CSDN博客](https://blog.csdn.net/SHIMOXIJIMU/article/details/153484257)

创建实例

![Ubuntu 图片 27](images/ubuntu-mc-server/ubuntu-mc-server-27.png)

开服力！！！

![Ubuntu 图片 28](images/ubuntu-mc-server/ubuntu-mc-server-28.png)

差点忘记开放端口

![Ubuntu 图片 29](images/ubuntu-mc-server/ubuntu-mc-server-29.png)

撒花！！！

加个模组试试

![Ubuntu 图片 30](images/ubuntu-mc-server/ubuntu-mc-server-30.png)

完结撒花！！！

![Ubuntu 图片 31](images/ubuntu-mc-server/ubuntu-mc-server-31.png)

不知道后期是个什么样子
