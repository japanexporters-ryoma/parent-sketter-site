import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: 本番ドメイン取得後にこのURLを差し替えること(サイトマップ・canonical・OGPに使われます)
// SITE_URL 環境変数があればそちらを優先(GitHub Pages確認用デプロイで使用)
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://parentsketter.example.com',
  integrations: [sitemap()],
  trailingSlash: 'never',
});
