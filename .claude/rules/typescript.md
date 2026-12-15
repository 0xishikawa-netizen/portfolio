---
paths:
  - '**/*.{ts,tsx,mjs}'
---

# Rule: TypeScript と命名

## 型

- `strict` と `noUncheckedIndexedAccess`。`any`、安易な `as`、`!` を使わない。避けられない場合は理由をコメントする
- 型だけの import は `import type`
- 外部入力（API リクエスト、JSON、環境変数）は実行時に検証する
- 同じ意味の型を二重に定義しない。型から分かる情報を JSDoc に繰り返さない

## 命名

| 対象               | 形式                                                                          | 例                              |
| ------------------ | ----------------------------------------------------------------------------- | ------------------------------- |
| 変数・関数         | camelCase。関数は動詞で始める                                                 | `careerEntries`, `formatPeriod` |
| 定数               | UPPER_SNAKE_CASE（モジュール定数）                                            | `MAX_QUESTION_LENGTH`           |
| 型・コンポーネント | PascalCase                                                                    | `CaseStudy`, `PageHeader`       |
| 真偽値             | `is` / `has` / `can` / `should`                                               | `isPublished`                   |
| イベント           | 受け取る側 `onX`、処理 `handleX`                                              | `onClose`                       |
| フック             | `useX`                                                                        | `useAskChat`                    |
| ファイル           | コンポーネントは PascalCase、他は camelCase、ルートと CSS クラスは kebab-case | `PageHeader.tsx`                |
| テスト             | `tests/<対象>.test.mjs`                                                       | `tests/i18n.test.mjs`           |

`data`、`obj`、`flg`、`tmp` のような意味のない名前は使わない。
