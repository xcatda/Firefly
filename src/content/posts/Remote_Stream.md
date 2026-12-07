---
title: 远程串流宿舍电脑：Tailscale + WoL + 合盖串流实战记录       
published: 2026-12-07
description: '远程开机+串流'
image: './images/zako.png'
tags: [软件, 日常, 折腾]
category: '折腾'
draft: false 
lang: ''
---
> 起因：已知校园网是一个巨大的内网, 那么可以实现在校园的任何位置操控电脑. 但是显示很骨干, 学校似乎采用了网段隔离, 有线连接是10.61, 而无线是10.62, 无法跨网段访问(有隔离). 从而采用了通用的方案
>
> 结果：远程开机、外网直连、登录界面串流

---

## 一、整体架构

```
手机 / 平板 (Tailscale)
        │  外网
        ▼
   Tailscale 虚拟网
   ├── openwrt    （宿舍路由器，常开）
   └── 笔记本
        │
        ▼
      路由器
  	  └── 笔记本（有线）
```

- 路由器常开，负责两件事：**Tailscale 组网** + **WoL 远程开机**。
- 手机/平板与笔记本之间最终走 **Tailscale direct**（实测 43ms）

---

## 二、路由器侧：userspace Tailscale + WoL

### 2.1 出现的问题：装不上官方包

路由器是Redmi AC2100 / MT7621 / ImmortalWrt，内核 `6.18.44`。官方 `tailscale` 包依赖 `kmod-tun`，而当前 snapshot 源里没有匹配内核的 `kmod-tun`，直接装必然失败。

### 2.2 解决：解包 APK，只取用户态二进制

Tailscale 支持 userspace 模式，不需要 TUN 设备。于是绕过依赖，直接从 APK 里取二进制：

```sh
apk extract tailscale-1.104.1-r1.apk
# 只保留 32.5MB 的 tailscaled，tailscale 做成指向它的软链接
```

> **重要修改**
> - 启动脚本设置 `GOMEMLIMIT=20MiB`、`GOGC=20`，把常驻内存压到约 26MB（118MB 内存的机器能接受）。
> - 开机自启脚本：`/etc/init.d/S80tailscale`；`tailscale serve` 的配置在重启后保留。
> - 实测路由器整体内存约 100MB 使用，稳定。

### 2.3 WoL：让路由器替手机发魔法包

```sh
opkg install etherwake luci-app-wol
```

`/etc/config/luci-wol` 预填目标机器

验证：`ubus call luci.wol exec` 返回 `code: 0`，远程开机成功。

### 2.4 远程打开 LuCI

```sh
tailscale serve --tcp=8080 80
```

手机浏览器访问路由器后台连接，手机上就能点 WoL 按钮。

---

## 三、笔记本侧：电源策略与唤醒

机器是 Modern Standby（S0ix），没有传统 S3。`powercfg /deviceenablewake` 会报「无权限」，这是机型限制，不是配置错误。

### 3.1 插电 / 电池分开策略

| 项目 | 交流（插电） | 电池 |
| --- | --- | --- |
| 合盖动作 `LIDACTION` | `0` 不睡眠 | `1` 睡眠 |
| 待机 `STANDBYIDLE` | `0` 永不 | `900` 秒 |
| 休眠 `HIBERNATEIDLE` | `0` 永不 | `10800` 秒 |
| 无人值守睡眠 `UNATTENDSLEEP` | `0` 永不 | `120` 秒 |
| 关屏 | `1200` 秒 | `900` 秒 |

> **重要修改**
> - 插电时永不睡眠，保证任何时刻都能被串流唤醒。
> - 电池时恢复省电行为，不沿用「永不睡眠」，续航不受影响。
> - 关闭快速启动：`HiberbootEnabled = 0`。
> - 电池保护链未动：低电量 6% 通知、3% 休眠、4% 保留。

### 3.2 网卡侧

Realtek PCIe GbE，关键项全部调整：

```
*EEE / AdvancedEEE / EnableGreenEthernet / PowerSavingMode = Disabled
WolShutdownLinkSpeed = Not Speed Down
S5WakeOnLan = Enabled
*ModernStandbyWoLMagicPacket = Enabled
*WakeOnPattern = Disabled
```

> **提示**：Modern Standby 机型不支持手动 arm 唤醒，`*ModernStandbyWoLMagicPacket` 才是实际生效的那一项；关掉 `*WakeOnPattern` 可以避免广播包误唤醒。

### 3.3 合盖唤醒慢的原因推测

开机在登陆界面, 可能是没开启tailscale, 进桌面可以发现后台除了sunshine其他才慢慢打开, 开启tailscale的 无人值守 + 关闭快速启动 + 网卡省电关闭 启动速度稍微快了一点, 差不多一分钟可以进入桌面

---

## 四、合盖串流卡顿：原因

### 4.1 现象

合盖开机后远程能连，但操作明显卡顿；一开盖立刻流畅。

### 4.2 证据链

22:01:30 那次冷启动的 Sunshine 日志：

```
22:01:43  Warning: 无法枚举到任何显示设备
22:02:04  Encoder [nvenc] failed
22:02:12  Encoder [quicksync] failed
22:02:17  Encoder [amdvce] failed
22:02:22  Encoder [software] failed
          Fatal: Please check that a display is connected and powered on.
22:02:41  创建虚拟显示器 Zako（VDD）成功
22:03:06  串流会话开始
```

合盖/开盖对比采样：

```
开盖：ZAK2333（Zako 虚拟屏） + AUO683D（内屏） 都 Active
合盖：只剩 ZAK2333（内屏从系统里消失）
```

### 4.3 根因

合盖后内屏从 Windows 显示拓扑里消失。如果此时虚拟屏还没创建，系统就是**零显示器**：

1. Sunshine 的 `allow_encoder_probing()` 在无活动显示器时直接拒绝探测，报 `E_NO_DISPLAY_FOR_PROBE`；
2. 所有编码器探测失败，落入降级路径；
3. 等客户端连上来、虚拟屏创建完成，才开始正常编码。

所以「又慢又卡」不是网络问题，是**显示管线在开机时没有画面源**。

### 4.4 修复方案（最后回滚原始方案）

该 fork（AlkaidLab foundation-sunshine）提供 Zako VDD 相关配置。写入 `sunshine.conf`：

```ini
capture = vdd                  # 强制 Zako Direct 直取虚拟屏
vdd_keep_enabled = true        # 串流结束后保留虚拟屏
vdd_headless_create = true     # 启动/串流结束检测到无显示器时自动创建
vdd_reuse = true               # 复用同一块虚拟屏，避免反复重建
```

关键源码事实：

- `capture == "vdd"` 时走 Zako Direct，直接借用 GPU 帧，减少一次拷贝；
- 编码器探测阶段会临时回退 `ddx`（`capture_override_for_encoder_probe`），所以探测不会被 `capture=vdd` 卡住；
- `session_t::init()` 在编码器探测之前执行，因此「无头自动建屏」会先于探测发生——这正是合盖冷启动需要的顺序。

生效后的日志：

```
[vdd_capture] sealed frame-channel caps: version=1 flags=0x00000007 max_slots=3
[vdd_capture] opened sealed monitor 0 1920x1080 ... channel=sealed ... access=duplicated_handles
[vdd] backend ready: ... borrowed_texture=automatic
```

也就是**零拷贝的 sealed frame channel 直取**，不再依赖 DDX 桌面复制，合盖不再掐断画面源。

> **副作用**：`vdd_keep_enabled=true` 会让虚拟屏常驻，开盖且不串流时桌面可能变成双屏（内屏 + Zako），需要 `Win+P` 手动切换。
>
> 更保守的替代方案：只开 `vdd_headless_create`，让虚拟屏仅在「无物理屏」时保留——开盖自动收掉，但可靠性略低。

### 4.5 最终状态：已回滚

最终没有立竿见影的效果, 但是还带来了副作用:  **不串流时桌面可能是双屏（内屏 + Zako）**

- 从备份 `sunshine.conf.bak-20261207-222827` 还原配置；
- 移除 `capture` / `vdd_keep_enabled` / `vdd_headless_create` / `vdd_reuse`；
- 重启 `SunshineService`，启动时自动清理残留虚拟屏：

```
检测到异常残留的 VDD（无 persistent_data），清理 VDD
销毁虚拟显示器完成 (IOCTL)
Found H.264 encoder: h264_qsv [quicksync]
Found HEVC encoder: hevc_qsv [quicksync]
```

- 显示设备只剩内屏 `AUO683D`，双屏副作用消失；服务与端口（47984/47989/48010）正常。

---

## 五、问题清单

| 坑 | 现象 | 解决 |
| --- | --- | --- |
| `kmod-tun` 缺失 | 官方 tailscale 包装不上 | userspace 模式，`apk extract` 只取 `tailscaled` |
| 路由器无 `sftp-server` | `pscp` 上传失败 | 必须加 `-scp` |
| 配置文件权限 | 非管理员写 `sunshine.conf` 报 Access Denied | `Start-Process -Verb RunAs` 提权执行 |
| **PowerShell 5 写 UTF-8 带 BOM** | Sunshine 日志里键名变成 `?display_device_prep`，设置被忽略 | 用 `[System.IO.File]::WriteAllText` + `UTF8Encoding($false)` 重写 |
| 旧版 Sunshine 残留 | `D:\Sunshine` 只剩卸载器 | 确认实际运行 `D:\Sunshine Foundation`，无冲突 |
| 无独显 | nvenc/amdvce 全失败 | 只有 Intel Iris Xe，用 `h264_qsv` / `hevc_qsv` |
| Modern Standby 唤醒项 | `deviceenablewake` 无权限 | 用 `*ModernStandbyWoLMagicPacket` |
| 广播误唤醒 | 网卡被无关包唤醒 | `*WakeOnPattern = Disabled` |

其中 **BOM 这一条最隐蔽**：文件内容看起来完全正确，但配置就是不生效，只会在日志的 `Modified config settings` 里露出一个带 `?` 的键名。

---

## 六、当前状态与后续建议

已确认可用：

- 路由器 Tailscale 在线、开机自启；
- 手机/平板通过 LuCI 远程 WoL 开机成功；
- 外网直连串流（非 DERP），登录界面可串流；
- 插电合盖不睡眠，电池侧省电策略独立。
