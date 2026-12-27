/**
 * 侧边日历节日提醒文案（柚子社角色语气）
 *
 * key 与 greetingConfig.ts 中 festivals[].name 对应，日期表直接复用那份配置，
 * 新增节日只需在 greetingConfig.ts 加日期、在这里补一条角色台词即可。
 */

export interface FestivalReminder {
	character: string;
	work: string;
	message: string;
}

export const festivalReminders: Record<string, FestivalReminder> = {
	// ---------- 固定公历节日 ----------
	元旦: {
		character: "丛雨",
		work: "千恋*万花",
		message: "哼，新的一年才开始，本座就先祝你平安顺遂吧……才不是特意惦记着呢。",
	},
	情人节: {
		character: "芳乃",
		work: "千恋*万花",
		message: "……今天要不要一起吃点甜点？我、我才没有在期待什么哦。",
	},
	妇女节: {
		character: "芦花",
		work: "千恋*万花",
		message: "今天记得好好犒劳自己呀，别总是把大家放在前面哦。",
	},
	劳动节: {
		character: "茉子",
		work: "千恋*万花",
		message: "啊哈~ 假期到了！连忍者都得休息，你就别再硬撑啦。",
	},
	儿童节: {
		character: "丛雨",
		work: "千恋*万花",
		message: "就算长大啦，偶尔也可以任性一下嘛……本座批准哦。",
	},
	教师节: {
		character: "小春",
		work: "千恋*万花",
		message: "今天也别忘了给教过自己的人道声感谢呀，温柔的话语最暖了。",
	},
	国庆节: {
		character: "蕾娜",
		work: "千恋*万花",
		message: "今天可是大日子！一起精神饱满地过节吧，嗯！",
	},
	平安夜: {
		character: "栞那",
		work: "星光咖啡馆与死神之蝶",
		message: "尼嘻嘻~ 平安夜要是能喝杯热咖啡就再好不过啦～",
	},
	圣诞节: {
		character: "宁宁",
		work: "魔女的夜宴",
		message: "圣诞节到了哦！……今晚的蛋糕，可别私自全吃完呀。",
	},
	跨年夜: {
		character: "栞那",
		work: "星光咖啡馆与死神之蝶",
		message: "尼嘻嘻，这一年也辛苦你啦。来年，也一定要幸福哦。",
	},

	// ---------- 农历 / 节气节日 ----------
	除夕: {
		character: "芳乃",
		work: "千恋*万花",
		message: "除夕要团圆呢……今晚就好好吃顿热饭吧。",
	},
	春节: {
		character: "丛雨",
		work: "千恋*万花",
		message: "新春快乐！……哼，本座才没有因为有人陪着而高兴呢。",
	},
	元宵节: {
		character: "茉子",
		work: "千恋*万花",
		message: "啊哈~ 今晚的汤圆和花灯可别错过，我可是忍者，已经探好路啦。",
	},
	清明节: {
		character: "小春",
		work: "千恋*万花",
		message: "今天适合静静怀念故人，也别忘了珍惜眼前的人哦。",
	},
	端午节: {
		character: "芦花",
		work: "千恋*万花",
		message: "粽叶香起来了呢，记得吃粽子，也别太累着自己。",
	},
	七夕: {
		character: "栞那",
		work: "星光咖啡馆与死神之蝶",
		message: "尼嘻嘻~ 星河这么亮，许个愿吧，本死神会悄悄帮你看着的。",
	},
	中秋节: {
		character: "丛雨",
		work: "千恋*万花",
		message: "月亮啊……今天格外圆呢。记得抬头看一眼哦。",
	},
	重阳节: {
		character: "芦花",
		work: "千恋*万花",
		message: "秋高气爽，正好登高望远，慢慢走、别着急呀。",
	},
	冬至: {
		character: "宁宁",
		work: "魔女的夜宴",
		message: "冬至啦！热乎乎的汤圆或饺子，一份可不够哦～",
	},
	腊八节: {
		character: "小春",
		work: "千恋*万花",
		message: "过了腊八就是年，今晚熬一碗热粥，暖暖身子吧。",
	},
	小年: {
		character: "茉子",
		work: "千恋*万花",
		message: "啊哈~ 小年一到，年味就来了！打扫干净，等新春上门吧。",
	},
};
