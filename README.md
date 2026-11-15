# Yuki Umezane Works — 公開準備

## 構成
- `public/`：静的サイトとして配信するファイル一式（将来のRender Static Siteの対象）
- `public/index.html`：ポートフォリオのトップページ
- `public/works/`：完成済みの佐藤医院紹介ページ2部と予約業務API連携紹介ページ

## ローカル起動
作業フォルダのルートで次を実行し、表示されたローカルURLをブラウザーで開いてください。

```powershell
py -m http.server 8000 --directory public
```

Pythonランチャーが使えない場合は、Python 3の `python -m http.server 8000 --directory public` を利用してください。

## 公開前の確認
- 画面幅360px・768px・1366px程度で日本語、ナビゲーション、画像、横はみ出しを確認する
- 各セクションへの移動、WORK 01/02、佐藤医院第1部・第2部の相互リンクを確認する
- WORK 03が「制作中」でリンクなしになっていることを確認する
- `mailto:umezaneyuki@gmail.com` の宛先を確認する（メール送信はしない）
- 佐藤医院の既存デモURL、公開情報・画像の権利、本文をレビューする
- `public/`に秘密情報や`.git`が含まれていないことを確認する

GitHubへのPush、Renderへの公開、課金、クラウド設定変更は行っていません。