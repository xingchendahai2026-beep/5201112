import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const vault = "D:/AppData/notebook/all_note";
const source = path.join(vault, "Mubu/AI学习资料/AutoGen入门与进阶");
const target = "src/content/learning/autogen";
const imageDir = "public/images/learning/autogen";

fs.mkdirSync(target, { recursive: true });
fs.mkdirSync(imageDir, { recursive: true });

const files = fs.readdirSync(source)
  .filter(name => /^day0[1-6].*\.md$/i.test(name))
  .sort();

for (const name of files) {
  const slug = name.match(/^day\d+/i)[0].toLowerCase();
  const sourceFile = path.join(source, name);
  let content = fs.readFileSync(sourceFile, "utf8");

  content = content.replace(
    /!\[([^\]]*)\]\(([^)\r\n]+)\)/g,
    (original, alt, raw) => {
      let ref = raw.trim().replace(/^<|>$/g, "");

      if (/^(https?:|data:|\/)/i.test(ref)) return original;

      try {
        ref = decodeURIComponent(ref);
      } catch {}

      const file = path.resolve(path.dirname(sourceFile), ref);

      if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
        console.warn("未找到图片:", ref);
        return original;
      }

      const ext = path.extname(file);
      const hash = crypto.createHash("sha256")
        .update(fs.readFileSync(file))
        .digest("hex").slice(0, 16);

      const filename = hash + ext;
      fs.copyFileSync(file, path.join(imageDir, filename));

      return `![${alt}](/images/learning/autogen/${filename})`;
    }
  );

  fs.writeFileSync(path.join(target, slug + ".md"), content, "utf8");
  console.log("已复制:", name, "=>", slug + ".md");
}

console.log("处理完成，共", files.length, "篇笔记");
