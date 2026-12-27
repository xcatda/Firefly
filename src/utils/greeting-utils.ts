import { greetingConfig } from "@/config/greetingConfig";

export interface HomeGreeting {
	title: string;
	subtitles: string[];
	/** 命中的节日名，非节日时为 null */
	festival: string | null;
}

/** 本地日期 -> YYYY-MM-DD */
export function formatGreetingDate(date: Date): string {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, "0");
	const d = String(date.getDate()).padStart(2, "0");
	return `${y}-${m}-${d}`;
}

/** 按概率把柚子社台词混入副标题池，避免每次刷新都出现 */
function withMaybeGalgameQuote(subtitles: string[]): string[] {
	const pool = greetingConfig.galgameQuotes;
	const chance = greetingConfig.galgameChance ?? 0;
	if (!pool?.length || chance <= 0 || Math.random() >= chance) {
		return subtitles;
	}

	const result = [...subtitles];
	const candidates = [...pool];
	const count = Math.min(
		Math.max(1, greetingConfig.galgameQuoteCount ?? 1),
		candidates.length,
	);

	for (let i = 0; i < count; i++) {
		const pick = Math.floor(Math.random() * candidates.length);
		const quote = candidates.splice(pick, 1)[0];
		const insertAt = Math.floor(Math.random() * (result.length + 1));
		result.splice(insertAt, 0, quote);
	}
	return result;
}

/**
 * 根据访问者本地时间返回主页问候语
 * 节日优先于时段；周末会额外混入周末文案；按概率混入柚子社台词
 */
export function getHomeGreeting(date: Date = new Date()): HomeGreeting {
	const fullDate = formatGreetingDate(date);
	const monthDay = fullDate.slice(5);
	const hour = date.getHours();
	const weekday = date.getDay();
	const formatTitle = (title: string): string => {
		const name = greetingConfig.name.trim();
		return name
			? title.replaceAll("{name}", name)
			: title.replaceAll("，{name}", "").replaceAll("{name}", "");
	};

	for (const festival of greetingConfig.festivals) {
		if (festival.dates.includes(fullDate) || festival.dates.includes(monthDay)) {
			return {
				title: formatTitle(festival.title),
				subtitles: withMaybeGalgameQuote(festival.subtitles),
				festival: festival.name,
			};
		}
	}

	const slot =
		greetingConfig.timeSlots.find(
			(s) => hour >= s.startHour && hour < s.endHour,
		) ?? greetingConfig.timeSlots[0];

	const subtitles = [...slot.subtitles];
	if (weekday === 0 || weekday === 6) {
		subtitles.push(...greetingConfig.weekendSubtitles);
	}

	return {
		title: formatTitle(slot.title),
		subtitles: withMaybeGalgameQuote(subtitles),
		festival: null,
	};
}
