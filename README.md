This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 私藏电波

播放器在首页的 `/#radio`。管理页是 `/admin/radio`，可以添加、编辑、排序和发布歌单。

### 本地使用

把随机生成的长口令放进仓库根目录的 `.env.local`，变量名为 `RADIO_ADMIN_TOKEN`。建议使用至少 32 个字符的随机口令。这个文件不会随 Git 提交。用 `npm run dev` 启动后，在管理页输入口令。

粘贴网易云网页版单曲链接并点击「读取并添加」。后台会尝试从网易云的公开页面读取歌名、歌手和封面。如果某项没有读到，可以手填。确认后点击「发布歌单」。本地开发使用 `.radio-data/playlist.json` 保存歌单，这个文件也不会随 Git 提交。

### Cloudflare 部署

纯代码部署会显示内置曲目。要在生产环境通过管理页发布，请在现有 Worker 上绑定独立的 Workers KV 命名空间 `RADIO_LIBRARY`，同时设置 Worker Secret `RADIO_ADMIN_TOKEN`。不要和 Next.js 的增量缓存共用命名空间。

首次配置，可以在项目目录中执行以下命令。创建命名空间后保存 Wrangler 写入的绑定配置。设置 Secret 时会交互提示输入线上口令。

```powershell
npx wrangler kv namespace create RADIO_LIBRARY --binding RADIO_LIBRARY --update-config
npx wrangler secret put RADIO_ADMIN_TOKEN
npm run deploy:worker
```

开发环境的歌单独立于线上。发布之后，Workers KV 的更新可能需要一点时间传播到其他地区。

### 播放和小猫

网易云模式使用官方外链播放器，保留到单曲页的链接。外链是否可播由平台决定，网页无法可靠读取外链的播放事件。需要精确同步小猫动作时，可以为曲目选择「已获发布权限的站内音频」，接入可公开播放的 HTTPS 音频地址，或将获授权的音频文件放在 `public/audio/`。小猫在音频实际开始播放时起舞，暂停、缓冲和播放结束后恢复睡姿。
