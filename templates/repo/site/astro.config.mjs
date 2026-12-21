// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
// サイトの部品（クイズ・コードの差分・ZIP など）と、sections/ をページにする処理。
// 設定の一覧は https://github.com/seekseep/handson-kit
import handsonKit from 'handson-kit';

// GitHub リポジトリ URL。リポジトリを変えたらここだけ直す。
const repoUrl = '__REPO_URL__';

export default defineConfig({
  site: 'https://__GH_USER__.github.io',
  base: '/__REPO_NAME__',
  trailingSlash: 'always',
  integrations: [
    starlight({
      plugins: [
        handsonKit({
          repo: repoUrl,
          // 配布 ZIP を展開してできるフォルダ名（example/index.html を持つ節）。題材に合わせて変える
          zipRoot: 'game',
          // Office マクロ系では、ヘッダーに環境の切り替えを出す
          // switches: ['platform', 'os'],
        }),
      ],
      title: '__SITE_TITLE__',
      description: '__SITE_DESC__',
      locales: {
        root: { label: '日本語', lang: 'ja' },
      },
      sidebar: [
        { label: 'はじめに', link: '/' },
        {
          // セットアップ用ページ（sections/*.md）。使わないスタックのページ（例:
          // Cloudflare 系なら DOCKER.md / HOST.md）を消したら、ここのリンクも削る。
          label: 'セットアップ',
          items: [
            { label: 'Docker コンテナ', link: '/docker/' },
            { label: 'ホストマシン', link: '/host/' },
            { label: '開発ツール', link: '/tools/' },
          ],
        },
        // レクチャーのセクションを追加したらここに足す。
        // Starlight v0.39+ では autogenerate を items 配列に入れる（label と autogenerate を同階層に書けない）。
        { label: '01. はじめの一歩', items: [{ autogenerate: { directory: '01-basics' } }] },
      ],
    }),
  ],
});
