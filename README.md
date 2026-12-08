# 喫茶 which — archive site

「ホットケーキ？パンケーキ？」を問うアーカイブサイト。進級研究用。

## ファイル
- `index.html` … 画面の骨組み
- `style.css` … 見た目（色は先頭の `:root` で変更）
- `app.js` … ゲームと記録の動き
- `config.js` … Supabase の URL と publishable キー
- `images/` … 他店様の写真（自分で撮ったものだけ置く）
- `supabase-setup.sql` … Supabase の表を作るSQL（実行済み）

## 公開（GitHub Pages）
1. このフォルダの中身をリポジトリに置く
2. Settings → Pages → Branch を `main` / `(root)` にして Save
3. 出たURLが公開ページ

## 注意
- `config.js` に書いていいのは `sb_publishable_` のキーだけ。`secret` / `service_role` は絶対に書かない
- 理由の文章は公開される
