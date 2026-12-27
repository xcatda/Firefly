/* 随手记一条：pnpm note "想写的话"（同一天自动归入 ## YYYY-MM-DD 分组） */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);

if (args.length === 0) {
	console.error(`Usage: pnpm note "想写的话"`);
	process.exit(1);
}

const content = args.join(" ").trim().replace(/\s+/g, " ");
if (!content) {
	console.error("Error: 内容不能为空");
	process.exit(1);
}

const now = new Date();
const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

const targetDir = "./src/content/notes";
const fullPath = path.join(targetDir, "notes.md");

if (!fs.existsSync(targetDir)) {
	fs.mkdirSync(targetDir, { recursive: true });
}

let raw = fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf-8") : "";
if (!raw) {
	raw = "<!-- 随心记：一行一条，按 ## YYYY-MM-DD 分组，也可以用 pnpm note \"想写的话\" 自动追加 -->\n\n";
}

const lines = raw.replace(/\r\n/g, "\n").split("\n");

// 找最后一个 ## YYYY-MM-DD 分组
let lastHeaderIndex = -1;
let lastHeaderDate = "";
lines.forEach((line, index) => {
	const match = line.trim().match(/^##\s+(\d{4}-\d{2}-\d{2})\s*$/);
	if (match) {
		lastHeaderIndex = index;
		lastHeaderDate = match[1];
	}
});

if (lastHeaderDate === date) {
	// 同一天：直接追加到当天分组末尾，不重复写日期
	let insertAt = lines.length;
	while (insertAt > lastHeaderIndex + 1 && lines[insertAt - 1].trim() === "") {
		insertAt--;
	}
	lines.splice(insertAt, 0, `- ${content}`);
	const result = lines.join("\n").replace(/\n+$/, "") + "\n";
	fs.writeFileSync(fullPath, result, "utf-8");
} else {
	// 新的一天：在文件末尾新建日期分组
	const result = lines.join("\n").replace(/\n+$/, "") + `\n\n## ${date}\n- ${content}\n`;
	fs.writeFileSync(fullPath, result, "utf-8");
}

console.log(`已记下：${date} ${content}`);
