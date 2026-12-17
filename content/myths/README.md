# 迷思专栏文章

每篇文章保存为一个 Markdown 文件，例如 `quiet-evening.md`。新增文章时：

1. 在本目录新建 Markdown 文件并写入正文。
2. 在 `app/lib/myths.ts` 顶部导入它：

   ```ts
   import quietEvening from "@/content/myths/quiet-evening.md";
   ```

3. 将文章登记到同一文件里的 `mythEntries` 数组：

   ```ts
   {
     slug: "quiet-evening",
     title: "安静的傍晚",
     category: "日常观察",
     date: "2026.12.18",
     markdown: quietEvening,
   },
   ```

`slug` 使用英文小写和连字符，文章正文使用标准 Markdown。列表页与文章详情页会从这份清单读取内容。保存后重启开发服务器或重新构建，文章就会出现在 `/myths`。
