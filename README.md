# IgxGrid で全ページの全行を選択する方法

ページングを有効にした IgxGrid で、全ページの全行を選択するサンプルです。
行セレクター列のヘッダーのチェックボックスをクリックするか、`selectAllRows()` メソッドを呼ぶと、全ページの全行を選択できます。
表示中のページの行だけを選択したいときは、`rowList` プロパティと `selectRows()` メソッドを組み合わせます。
このサンプルでは、この 2 つの方法を、それぞれボタンで試せます。

詳しい解説は、KB 記事「[IgxGrid で全ページの全行を選択する方法](https://kb.jp.infragistics.com/?p=7923)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `selectAll` で `selectAllRows()` を呼んで全ページの全行を選択します。`selectCurrentPage` では、`rowList` から行の `id` を集めて `selectRows()` に渡します。
- [src/app/home/home.html](src/app/home/home.html): `rowSelection="multiple"` と `igx-paginator` を指定した IgxGrid と、2 つのボタンを配置しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
