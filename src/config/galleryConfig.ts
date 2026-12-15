import type { GalleryConfig } from "@/types/config";

// 相册配置
export const galleryConfig: GalleryConfig = {
	// 相册列表
	albums: [
		// 支持jpg/png/webp/avif/gif格式
		// id: 相册唯一标识符（用于目录命名和URL路径），比如设置：id: "firefly-2026", 对应 public/gallery/firefly-2026/目录
		// cover: 手动指定封面图（可选，不填会把cover.*文件作为封面图，如果没有cover.*文件，则使用第一张图片作为封面图）
		// name: 相册名称
		// description: 相册描述
		// location: 相册拍摄地点
		// date: 相册日期，格式为 YYYY-MM-DD，用于排序和显示
		// tags: 相册标签，用于分类和过滤
		// 每添加一个数组项就相当于添加了一个相册，记得在 public/gallery/ 目录下创建对应的子目录并放入图片
		{
			id: "firefly-2026",
			name: "可爱流萤",
			description: "飞萤之火自无梦的长夜亮起，绽放在终竟的明天。",
			location: "崩坏：星穹铁道",
			date: "2026-01-01",
			tags: ["崩坏星穹铁道", "流萤"],
		},
		{
			id: "genshin",
			name: "原神",
			description: "踏入充满冒险的神秘世界。",
			location: "原神",
			date: "2026-10-04",
			tags: ["原神"],
		},
		{
			id: "Minecraft",
			name: "我的世界",
			description: "在这里创造无限。",
			location: "我的世界",
			date: "2026-07-03",
			tags: ["我的世界"],
		},
		{
			id: "Others",
			name: "其他",
			description: "未分类",
			location: "其他",
			date: "2026-12-15",
			tags: ["其他"],
		},
		{
			id: "Camera",
			name: "摄影集",
			description: "瞎拍, 乱拍, 拍着玩, 好玩, 真好玩",
			location: "中国",
			date: "2026-12-15",
			tags: ["摄影集"],
		},
	],

	// 瀑布流最小列宽(px)，浏览器根据容器宽度自动计算列数，默认 240
	// 值越小列数越多，值越大列数越少
	columnWidth: 240,
};
