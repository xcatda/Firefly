---
title: Ubuntu学习日志
published: 2026-04-05
description: 'Linux从小白到入土的记录, 持续更新ing...'
image: './images/Linux.png'
tags: [折腾, 学习]
category: '学习'
draft: false 
lang: ''
---
查看已安装的软件

apt list -installed

搜索可能包含的软件

apt list -installed | grep -i “name”

卸载软件

sudo apt remove “name”

aptt install多个软件包时用空格隔开

要卸载xDroid，不好用

额。。。不会

看了教程好像用dpkg命令卸载

首先是查看已安装的软件

dpkg –list

![Learning Log 图片 1](images/ubuntu-learn-log/ubuntu-learn-log-01.png)

怎么没有

\*linux截屏还挺全能的，prtsc截全屏，shift+prtsc截某区域，alt+prtsc截当前窗口，ctrl+prtsc截全屏且存放到剪切板

所以加ctrl的就是只存到剪切版不存到picture文件夹内喽

好吧不是，反正两种方法都可以粘贴不知道有啥区别

![Learning Log 图片 2](images/ubuntu-learn-log/ubuntu-learn-log-02.png)

![Learning Log 图片 3](images/ubuntu-learn-log/ubuntu-learn-log-03.png)

好家伙还有特殊的卸载方法

localsend怎么接收不到文件，难道是端口没有开放？

![Learning Log 图片 4](images/ubuntu-learn-log/ubuntu-learn-log-04.png)

![Learning Log 图片 5](images/ubuntu-learn-log/ubuntu-learn-log-05.png)

果然，我真的太聪明了

![Learning Log 图片 6](images/ubuntu-learn-log/ubuntu-learn-log-06.png)

waydroid启动成功，可还有些东西要折腾，安装面具什么,窗口化什么的（tm这linux拼音输入法怎么这么难用）

这waydroid咋这么奇葩呢，优化有点小烂，arm架构的软件就不能转译吗，性能损失点就损失点吗，好歹我能跑起来对吧

还有这wifi怎么打不开

啊，先把snap商店更新了，应该要结束进程才可以更新

![Learning Log 图片 7](images/ubuntu-learn-log/ubuntu-learn-log-07.png)

查询进程指令 ：ps -aux | grep snap-store

![Learning Log 图片 8](images/ubuntu-learn-log/ubuntu-learn-log-08.png)

直接kill “进程号”杀死进程

![Learning Log 图片 9](images/ubuntu-learn-log/ubuntu-learn-log-09.png)

商店更新的干干净净，爽～

![Learning Log 图片 10](images/ubuntu-learn-log/ubuntu-learn-log-10.png)

![Learning Log 图片 11](images/ubuntu-learn-log/ubuntu-learn-log-11.png)

查看放行端口命令 sudo ufw status verbose

![Learning Log 图片 12](images/ubuntu-learn-log/ubuntu-learn-log-12.png)

把端口放行了，看看waydroid可不可以上网了

看样子好像是有网了，可是打开浏览器加载不出来，还弹出时钟，可能是系统时间不正确吧

改一下

啊好像不是这个问题，这bug好多啊，刚才怎么突然窗口飘移了

不好玩找了半天也不知怎么解决

先放个地址到这里，以后有问题翻这个网站

[https://docs.waydro.id/](https://docs.waydro.id/)

waydroid太麻烦了，看看虚拟机效果怎么样吧

下期预告kvm虚拟机

暂时不知道虚拟机怎么搞

推迟吧

![Learning Log 图片 13](images/ubuntu-learn-log/ubuntu-learn-log-13.png)

成功将waydroid的网络修复好了，豆包依旧发力，不知道具体那里出的问题，放火墙端口是开启的，那么应该是ip转发的问题了

![Learning Log 图片 14](images/ubuntu-learn-log/ubuntu-learn-log-14.png)

waydroid安装软件

waydroid app install name.apk

现在开始waydroid运行arm应用

这里用到waydroid-script

仓库地址https://github.com/casualsnek/waydroid\_script?tab=readme-ov-file

```
创建一个虚拟环境
python3 -m venv venv
```

安装脚本依赖

```
venv/bin/pip install -r requirements.txt
```

执行脚本

```
sudo venv/bin/python3 main.py
```

下面是两个转译器的区别，作为因特尔芯片大概用libhoudini会好一点，官放也讲了libndk在AMD上表现效果好一点

![Learning Log 图片 15](images/ubuntu-learn-log/ubuntu-learn-log-15.png)

![Learning Log 图片 16](images/ubuntu-learn-log/ubuntu-learn-log-16.png)

![Learning Log 图片 17](images/ubuntu-learn-log/ubuntu-learn-log-17.png)

报错了，网络问题，？？？什么鬼啊，我不是科学上网了吗，难道python虚拟环境还要配置代理？？这都是啥啊，这代理这东西怎么搞啊，国内还找不到相关教程，我该上那里去啊！！！

![Learning Log 图片 18](images/ubuntu-learn-log/ubuntu-learn-log-18.png)

选择Android11解决了？Android13就报那个错？啥回事？？

不过也算是解决了，不知道能不能运行

果然又是报错，不过又是刚才一样的报错，再试试看看

好吧，试了这么多还是只有gapps能装

好家伙，装了Android11的现在都不开机了

卸载了，可不要把我容器搞坏了

果然搞版本安卓不能装低版本的

还是想想怎么搭建这个魔法环境吧

nb,豆包又一次立大功，但是刚才设置代理怎么不行呢，难道是我原来虚拟环境有问题？毕竟刚才是全部删了重新再来的

这速度还是挺感人的

![Learning Log 图片 19](images/ubuntu-learn-log/ubuntu-learn-log-19.png)

![Learning Log 图片 20](images/ubuntu-learn-log/ubuntu-learn-log-20.png)

呃～还得是付费的来的实在，买了个机场一下就下完了

用的光速机场

<https://gsgs.nxxbbf.com/#/dashboard>

不知道什么时候跑路

挺便宜5r,速度8m左右，还行，这个价位可以了，毕竟按流量收费，只有100g

![Learning Log 图片 21](images/ubuntu-learn-log/ubuntu-learn-log-21.png)

完美，这下应该是可以转译arm的软件了，开始装酷狗概念版

完美了，安装成功                                 		正常运行爽飞了

![Learning Log 图片 22](images/ubuntu-learn-log/ubuntu-learn-log-22.png)

![Learning Log 图片 23](images/ubuntu-learn-log/ubuntu-learn-log-23.png)

![Learning Log 图片 24](images/ubuntu-learn-log/ubuntu-learn-log-24.png)

也是吧kgm to flac给部署好了，看到linux-386和amd64

amd64我知道是64位，但这个386没想到是32位

有点意思这个意思是64位处理器是amd先推出的，而因特尔刚开始的处理器是386

还好看了点书不然还正有点懵

![Learning Log 图片 25](images/ubuntu-learn-log/ubuntu-learn-log-25.png)

可惜了这个kgm to flac的库已经被dmca（数字千年版权法）了，要是早点我就给他克隆下来，我记得github好像是有这个功能的吧？如今也算是小小入门github了，下次有什么项目做完了一定要点个star,不能让这种好东西丢了，这个开源项目最容易涉及版权问题了，有啥好的就给他克隆了

这个waydroid的音量有点小啊，怎么调音量和共享文件夹在哪里，emm问题还有点多

![Learning Log 图片 26](images/ubuntu-learn-log/ubuntu-learn-log-26.png)

原来要到设置里设置啊，不过这状态栏没有音量设置，不是很理解诶

不需要什么共享文件夹了，直接就可以访问安卓内部存储

![Learning Log 图片 27](images/ubuntu-learn-log/ubuntu-learn-log-27.png)

第一批音乐也是解密成功了

![Learning Log 图片 28](images/ubuntu-learn-log/ubuntu-learn-log-28.png)

大工告成，爽听～

![Learning Log 图片 29](images/ubuntu-learn-log/ubuntu-learn-log-29.png)

2026.4.4

昨晚发现Cloudflare的那个zero trust相当于一个免费的VPN,今天接着折腾发现这东西太好用了，不仅免费而且速度还贼快

所以今天研究着研究着就自己搭了一个VPN节点

看的是零度解说

[https://www.youtube.com/watch?v=chcFg878840](https://www.youtube.com/watch?v=chcFg878840)

[https://www.freedidi.com/23618.html](https://www.freedidi.com/23618.html)

注册域名的网站是

[https://my.dnshe.com](https://my.dnshe.com/)

让我先试试好不好用，这个cloudflare的zero trust好用但是不能上chatgpt和grok,还有google商店，但是看这样一搞好像就可以用了

暂时不清楚原理，但是FREE

![Learning Log 图片 30](images/ubuntu-learn-log/ubuntu-learn-log-30.png)

![Learning Log 图片 31](images/ubuntu-learn-log/ubuntu-learn-log-31.png)

也是订阅上了

![Learning Log 图片 32](images/ubuntu-learn-log/ubuntu-learn-log-32.png)

这延迟感觉不太好看啊

看看能不能用吧，或者好不好用吧

这速度还挺可观

看看能不能上grok

![Learning Log 图片 33](images/ubuntu-learn-log/ubuntu-learn-log-33.png)

手机上使用起来还挺不错，nice

强强强

爽飞了

靠了要是这个如此美妙昨天5r买的那个机场就是狗屎

用了一会就timeout了，屎中屎

![Learning Log 图片 34](images/ubuntu-learn-log/ubuntu-learn-log-34.jpg)

![Learning Log 图片 35](images/ubuntu-learn-log/ubuntu-learn-log-35.jpg)

![Learning Log 图片 36](images/ubuntu-learn-log/ubuntu-learn-log-36.png)

电脑上的V2RayN数据看着也挺不错，难道是clash订阅没这个自适应的好？

反正现在爽用VPN,爽爽翻墙

![Learning Log 图片 37](images/ubuntu-learn-log/ubuntu-learn-log-37.png)

爽用，豆包和Grok为我的Ubuntu之旅保驾护航，爽飞了

这个Ubuntu学习文档只能在Ubuntu上访问，非常的不方便，而且虽然是移动硬盘但是Windows下不会i吃btfs4文件格式还要安装新的文件格式支持，所以云盘无疑是最优选择，而onedrive的通用性无疑是最优选择

这个grok显然比豆包好用一点，豆包有点像教傻子，而grok就比较直接不墨迹

前端安装和github上的一模一样

https://github.com/abraunegg/onedrive

[https://github.com/abraunegg/onedrive/blob/master/docs/ubuntu-package-install.md](https://github.com/abraunegg/onedrive/blob/master/docs/ubuntu-package-install.md)

然后就出现错误了，允许登陆那里那个跳转出了问题

登陆完了后会有个三秒的跳转，此时如果傻傻地等的话就会失败

然后又要重新再来一遍

![Learning Log 图片 38](images/ubuntu-learn-log/ubuntu-learn-log-38.png)

![Learning Log 图片 39](images/ubuntu-learn-log/ubuntu-learn-log-39.png)

就像这个演示的一样

具体原因grok也给出了解释

![Learning Log 图片 40](images/ubuntu-learn-log/ubuntu-learn-log-40.png)

![Learning Log 图片 41](images/ubuntu-learn-log/ubuntu-learn-log-41.png)

解决方法也是和github上的一样

<https://github.com/abraunegg/onedrive/blob/master/docs/usage.md#authorise-the-application-with-your-microsoft-onedrive-account>

现在也是登陆上了开始挂载，实现即使更改和保存，实现多设备访问

![Learning Log 图片 42](images/ubuntu-learn-log/ubuntu-learn-log-42.png)

现在已经在文件管理上可以看到目录了

![Learning Log 图片 43](images/ubuntu-learn-log/ubuntu-learn-log-43.png)

部分内容也是可以看到的，但是我的文档怎么看不到呢

算了，先把图形化管理界面装了

[https://github.com/bpozdena/OneDriveGUI](https://github.com/bpozdena/OneDriveGUI)

![Learning Log 图片 44](images/ubuntu-learn-log/ubuntu-learn-log-44.png)

好用的东西果然不会让你白白免费用，要等这么就才可以继续免费用

没有一直免费的东西但一直有免费的

豆包，启动～

![Learning Log 图片 45](images/ubuntu-learn-log/ubuntu-learn-log-45.png)

哦，过了一会这东西自动给同步上来了？这不会是全部下到本地来吧？

感觉好像是，算了，就当是备份了，反正最大也就5g

![Learning Log 图片 46](images/ubuntu-learn-log/ubuntu-learn-log-46.png)

![Learning Log 图片 47](images/ubuntu-learn-log/ubuntu-learn-log-47.png)

我想着这也没有config文件给我编辑啊，怎么就编辑上了

然后就这么运行命令，然后杀死终端，发现多了一个config.save文件，删掉后缀，导入gui软件，成功

额，我连创建一个文件都还不会…

通过命令systemctl --user status onedrive可以查看同步状态

![Learning Log 图片 48](images/ubuntu-learn-log/ubuntu-learn-log-48.png)

![Learning Log 图片 49](images/ubuntu-learn-log/ubuntu-learn-log-49.png)

 这个gui软件还存在问题用不了

 这是什么回是

![Learning Log 图片 50](images/ubuntu-learn-log/ubuntu-learn-log-50.png)

好像是curl版本太久，旧版本存在bug的问题，直接升级就是了

第一次升级失败

curl官方的ppa已经不再维护无法访问，所以添加失败

![Learning Log 图片 51](images/ubuntu-learn-log/ubuntu-learn-log-51.png)

直接编译源码升级

![Learning Log 图片 52](images/ubuntu-learn-log/ubuntu-learn-log-52.png)

![Learning Log 图片 53](images/ubuntu-learn-log/ubuntu-learn-log-53.png)

升级成功

![Learning Log 图片 54](images/ubuntu-learn-log/ubuntu-learn-log-54.png)

这应该是跑起来了吧？

![Learning Log 图片 55](images/ubuntu-learn-log/ubuntu-learn-log-55.png)

 不是这啥回事我的steam呢？？？

 重启一下吧

 神奇，无缘无故又好了

我现在要随时同步这个文档，现在可以下载但是还不能上传

？？怎么无缘无故onedrive挂了？

又得重新下载一遍

![Learning Log 图片 56](images/ubuntu-learn-log/ubuntu-learn-log-56.png)

开机自启用服务(后文会发现此处没有屌用)

systemctl --user enable --now  onedrive

![Learning Log 图片 57](images/ubuntu-learn-log/ubuntu-learn-log-57.png)

啊，又是报错

原来不能同时开啊

杀死onedrive就好了

![Learning Log 图片 58](images/ubuntu-learn-log/ubuntu-learn-log-58.png)

同步完成，非常及时啊

嗯，现在设备之间已经可以及时地传输文档了，下一个就是及时编辑和上传，简单来说就是创建快捷方式，让我一边编辑一边上传

我好像摸索到怎么创建文件了，如果是文本文档的话右键是啥也没有的，只有新建文件夹

这里用到nano name

直接终端输入然后ctrl+o保存就ok了

也是知道怎么创建快捷方式了

ln “源文件” “目标位置/目标文件名”

![Learning Log 图片 59](images/ubuntu-learn-log/ubuntu-learn-log-59.png)

 折腾了这么久，终于搞好了，上面那个有问题，首先上面那个是硬链接，相当于副本形式，不能直接修改源文件

我们需要的是快捷方式，用软链接要加上-s

![Learning Log 图片 60](images/ubuntu-learn-log/ubuntu-learn-log-60.png)

注意

这里一定要吧具体位置写好，不然就是一个断开的表情链接

![Learning Log 图片 61](images/ubuntu-learn-log/ubuntu-learn-log-61.png)

![Learning Log 图片 62](images/ubuntu-learn-log/ubuntu-learn-log-62.png)

原来桌面上也放着一个同文件名的文档，所以一直奇怪为什么桌面的文档修改了，而onedrive的文档么有修改呢

原来是直接定位到桌面那个去了，直接将桌面的那个文件当作源文件了

我以为tap补全就直接是onedrive文件夹下的那个文件了呢，没想到只是给你补全了文件名而没有地址

下一个就是自动备份了，在我每一次修改完成自动复制一份到本地，以免同步失败导致丢失

经历了九九八十一难，终于也是完成备份脚本的编辑了，搞了这么就就一个问题，一个空格的问题，我在脚本里输入的是半角空格而实际是全角空格，这导致找不到原文件所以没有执行脚本

![Learning Log 图片 63](images/ubuntu-learn-log/ubuntu-learn-log-63.png)

简单来说全角空格就是中文输入法下输入的空格，而半角是英文输入法下输入的

靠了，花了大几个小时去排查

也是吧脚本都做好了，虽然全是豆包写的，但好歹对于宏来说我全部都能看的懂

![Learning Log 图片 64](images/ubuntu-learn-log/ubuntu-learn-log-64.png)

![Learning Log 图片 65](images/ubuntu-learn-log/ubuntu-learn-log-65.png)

现在基本就结束了，完成任务!!!

不对，有反转，效果并不像我预期的那样，新的便旧的，最新的备份

这怎么都是一样的啊，还是前一次备份的

我想要的：保存+备份+备份前一次

现实：保存+前一次+前一次

怎么回事呢

发现原因原来是安全给他禁用了

去工具-选项-安全-宏安全性，把安全性改为中或低就好了，我改为了低，就不会弹提醒弹窗，这个中级就是鸡肋，也不告诉我有那些宏，就告诉我信不信认

我信任个锤子啊，我自己写的能不信认吗，我又不去下别人的

桥都麻袋，有问题，我要保存两次才可以让.new变成最新的，为了节省效率我吧回显都注释掉

我可能知道问题出在那里了，我这个宏是保存文档时执行，然而我文档还没保存就复制过去了，所以才会出现.new是上次，.old是上上次，我只需要把宏的执行改为文档保存完执行就好了

test

test

完美解决问题

好了今天所有的项目都做完了，下次还有什么花活整呢

下次就开始服务器的润色了吧

哈哈，刚做完的备份立马就用上了，原因是我想试试手机的同步效果怎么样，打开文档后发现还有今天的测试文档没删除的，一个“test”一个“文档”我就给他删了，没想到误删了本文，还好还好，我果然有先天之明

这里发现重启了之后gui软件报错，原因是onedrive已经启动，所以我要把onedrive从开机自启动里拉出来，两个不能同时运行

按照上文自启动命令，这里吧enable改为disable即可

![Learning Log 图片 66](images/ubuntu-learn-log/ubuntu-learn-log-66.png)

查了下资料学习一下全部的命令

刚开始直接照着输直接报错说找不到那个目录

问了豆包原来如此

直接输是系统级，和加上 --user不一样，两个位置不在一个地方所以说没找到文件

![Learning Log 图片 67](images/ubuntu-learn-log/ubuntu-learn-log-67.png)

![Learning Log 图片 68](images/ubuntu-learn-log/ubuntu-learn-log-68.png)

先给他终止了

输入systemctl --user status onedrive查看是否终止

![Learning Log 图片 69](images/ubuntu-learn-log/ubuntu-learn-log-69.png)

已经终止了，再回到gui看看

![Learning Log 图片 70](images/ubuntu-learn-log/ubuntu-learn-log-70.png)

gui也没问题了，重启下看看

test

呃，又出问题了，这此重启倒是没报错，但是这个gui必须要我手动点一下才开始同步，他真就开机自启动一下，不卡服务啊

![Learning Log 图片 71](images/ubuntu-learn-log/ubuntu-learn-log-71.png)

去设置里看了下，还好有这个服务，不然我真觉得这设计有点智障了

![Learning Log 图片 72](images/ubuntu-learn-log/ubuntu-learn-log-72.png)

这次再重启试试

![Learning Log 图片 73](images/ubuntu-learn-log/ubuntu-learn-log-73.png)

这啥玩意，只恨英语翻译不够强，只看懂了大概，拍照翻译了下，和我翻译的差不多，呃反正就是那个意思，虽然有些术语翻译的不对，但总体意思没问题

哦，重启之后就好了，那么这样岂不是，Finished！！

![Learning Log 图片 74](images/ubuntu-learn-log/ubuntu-learn-log-74.png)

![Learning Log 图片 75](images/ubuntu-learn-log/ubuntu-learn-log-75.jpg)

手机能够及时查看那么这段也是完成了

接下来还有一个问题就是这个宏只要对这一个文件生效其他的不生效

![Learning Log 图片 76](images/ubuntu-learn-log/ubuntu-learn-log-76.png)

只要修改事件下面这个保存位置就好了

test

不行，宏也会被备份传下去

这样只能修改宏文件了

![Learning Log 图片 77](images/ubuntu-learn-log/ubuntu-learn-log-77.png)

test

test ol

test ol2

test bad

test 2

test fin

上图的代码仅供参考，仅供提供逻辑

因为我快捷方式在名字后面加了ol所以在快捷方式处保存不会执行宏

下面是改良版，也是运行的版本

![Learning Log 图片 78](images/ubuntu-learn-log/ubuntu-learn-log-78.png)

Windows第一次下修改

Ubuntu收到

但是不爽，两边都不符合格式，这边改用较为通用的docx格式

更改上面代码的后缀检查一编

后缀是改了可是这备份的图标咋是zip啊

![Learning Log 图片 79](images/ubuntu-learn-log/ubuntu-learn-log-79.png)

zip就zip吧，不影响

宏失效了只有odt模式才能稳定支持宏，换回去吧

那么这样只有win下修改之后然后回到linux重新选择一遍宏了

​																															2026.4.5
