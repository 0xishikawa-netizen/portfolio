import { formatMonth, formatMonthInText } from '../lib/period'
import {
  CERTIFICATION_DATES,
  EXPERIENCE_YEARS,
  FACTS,
  projectMonths,
  VUE_PROJECT_MONTHS,
} from './facts'
import { TECHNOLOGIES } from './technologies'
import type { SiteContent } from './types'

const SQL_IMPROVEMENT = `数分 → 約${FACTS.sqlAfterSeconds}`
const CAREER_START = formatMonthInText('ja', FACTS.careerStart)
const AI_START_TEXT = formatMonthInText('ja', FACTS.aiDrivenStart)
const RESERVATION_START = formatMonthInText('ja', FACTS.reservationStart)
const AI_START = formatMonth('ja', FACTS.aiDrivenStart)

/**
 * 日本語コンテンツ。
 * 公開前チェック: 顧客名・組織名・システム名・社名・内部情報・未計測の数値を含めないこと。
 * docs/CONTENT_GUIDE.md を参照。
 */
const ja: SiteContent = {
  resume: {
    title: '職務経歴書',
    summaryTitle: '概要',
    skillsTitle: '実務で使った技術',
    careerTitle: '職務経歴',
    personalTitle: '個人開発',
    download: '職務経歴書（PDF）をダウンロード',
  },
  meta: {
    title: '石川 達哉 | ソフトウェアエンジニア / フルスタックエンジニア',
    description:
      '福岡のソフトウェアエンジニア / フルスタックエンジニア、石川 達哉のポートフォリオ。画面・API・DB を横断した業務Webシステム開発、SQLの性能改善、AI 駆動開発の標準化、生成AI・RAG・MCP の個人開発を紹介します。',
    ogImageAlt: '石川 達哉 — ソフトウェアエンジニア / フルスタックエンジニア',
  },

  ui: {
    skipToContent: '本文へスキップ',
    primaryNav: 'メインナビゲーション',
    breadcrumbs: '現在地',
    switchToLanguage: 'English',
    themeToLight: 'ライトモードに切り替え',
    themeToDark: 'ダークモードに切り替え',
    openMenu: 'メニューを開く',
    closeMenu: 'メニューを閉じる',
    backToTop: 'ページの先頭へ',
    nextCaseStudy: '次の事例',
    details: '詳しく見る',
    technologies: '使用技術',
    print: 'このページを印刷・PDF保存',
    repository: 'ソースコード（GitHub）',
    sectionLabels: {
      overview: '概要',
      challenge: '背景と課題',
      role: '担当範囲',
      approach: '解決の方針',
      implementation: '実装と技術的な判断',
      results: '成果',
      learnings: '学び',
    },
    catHero: '猫。クリックすると AI に質問できます',
    catFooter: '眠っている猫（クリックで起こす）',
    motionStop: 'アニメーションを停止',
    motionPlay: 'アニメーションを再生',
  },

  nav: [
    { href: '/', label: 'ホーム' },
    { href: '/career', label: '職務経歴' },
    { href: '/achievements', label: '開発実績' },
    { href: '/skills', label: '技術スキル' },
    { href: '/projects', label: '個人開発' },
    { href: '/profile', label: 'プロフィール' },
    { href: '/assistant', label: 'AIに質問する' },
  ],

  home: {
    name: '石川 達哉',
    nameAlt: 'Tatsuya Ishikawa',
    role: 'ソフトウェアエンジニア / フルスタックエンジニア',
    lead: 'フルスタック開発とAI駆動開発で、業務課題を解決する。',
    intro:
      'フロントエンドからバックエンド、データベースまで横断した業務Webアプリケーションの開発を経験し、詳細設計・実装・テストまで一貫して対応しています。SQLの性能改善やAI駆動開発の標準化にも取り組み、個人開発では生成AI・RAG・MCPを活用したアプリケーションを構築しています。',
    facts: [
      { label: '勤務地', value: '福岡' },
      { label: 'ITエンジニア歴', value: `${CAREER_START}〜（約${EXPERIENCE_YEARS}年）` },
      { label: '経験分野', value: '保険・電力・公共' },
      { label: '担当', value: '画面・API・DBの横断開発（詳細設計〜テスト）' },
    ],
    strengthsTitle: '強み',
    strengths: [
      {
        href: '/career',
        title: 'フルスタック開発（画面・API・DB）',
        body: '画面、Web API、業務ロジック、SQL、単体テストまでを通して実装します。詳細設計書の修正から、実装・テストまでが担当範囲です。',
        tech: 'TypeScript / Vue.js・Java / Spring Boot・MyBatis・PostgreSQL',
      },
      {
        href: '/achievements/sql-performance',
        title: '技術的な課題解決・性能改善',
        body: `実行計画を分析し、数分かかっていたSQLを約${FACTS.sqlAfterSeconds}秒まで短縮しました。不具合の原因分析や、設計の不整合の指摘にも取り組んでいます。`,
        tech: 'EXPLAIN ANALYZE・SQLチューニング・PL/pgSQL FUNCTION / VIEW',
      },
      {
        href: '/achievements/ai-development-standard',
        title: 'AI駆動開発と開発プロセス改善',
        body: 'AIが安定して作業できるよう、CLAUDE.md・Rules・Skills で前提・規約・手順を整え、実装範囲の制御から差分確認までの進め方を整備しました。',
        tech: 'Claude Code・コンテキスト設計・禁止事項の明文化・差分確認',
      },
      {
        href: '/projects/portfolio',
        title: '生成AIアプリケーション開発',
        body: '公開情報だけを根拠に答える RAG のAIアシスタントを、ストリーミング回答・入力検証・個人情報のマスク・利用回数の制御つきで実装しました。',
        tech: 'Gemini API・Embedding・ベクトル検索・RAG（個人開発）',
      },
      {
        href: '/projects/aether',
        title: 'AIツール連携と安全なデータ操作',
        body: 'AIクライアントから食事を記録できる Remote MCP サーバーを実装しました。dry run、冪等性キー、確認IDによる2段階削除で、誤操作や二重登録を防ぎます。',
        tech: 'MCP・冪等性・dry run・Vitest（個人開発）',
      },
    ],
    catHint: '猫をクリックすると AI に質問できます',
    cards: [
      {
        href: '/achievements',
        title: '開発実績',
        body: '性能改善、不具合対応、開発ルール整備などの取り組み。',
      },
      { href: '/career', title: '職務経歴', body: 'これまでの案件と、担当した業務・工程。' },
      {
        href: '/skills',
        title: '技術スキル',
        body: '実務・個人開発で使った技術と、学習中の分野。',
      },
      {
        href: '/projects',
        title: '個人開発',
        body: 'Aether、このサイト、予約・顧客管理システム。',
      },
      {
        href: '/profile',
        title: 'プロフィール',
        body: '開発で大切にしていることと、今後の方向性。',
      },
      { href: '/assistant', title: 'AIに質問する', body: '経歴や開発実績について質問できます。' },
    ],
  },

  profile: {
    title: 'プロフィール',
    lead: '開発で大切にしていることと、これからの方向性です。',
    principlesTitle: '開発で大切にしていること',
    principles: [
      {
        title: '実装前に仕様を確認する',
        body: '設計書・仕様・既存のコードを照らし合わせ、気になる点は影響範囲を整理して関係者に確認する。',
      },
      {
        title: '原因を切り分ける',
        body: '画面・API・SQLを順に確認し、どこで想定と違う動きになっているかを調べる。',
      },
      {
        title: '計測して改善する',
        body: '性能は実行計画と処理時間を見て直し、取得結果が変わらないことも確認する。',
      },
      {
        title: '知識をチームで共有する',
        body: '得た知見は、共通処理や手順書、開発ルールにしてチームで使えるようにする。',
      },
    ],
    backgroundTitle: 'エンジニアになるまで',
    background: `鍼灸師として施術の現場で働いた後、${CAREER_START}にITエンジニアになりました。`,
    nextTitle: '今後の方向性',
    next: 'フロントエンドからデータベースまで経験してきた強みを生かし、Webアプリケーションの設計と開発にさらに深く携わりたいと考えています。クラウドを活用した開発や、生成AIを組み込んだプロダクトの開発にも取り組みます。',
  },

  achievements: {
    title: '開発実績',
    lead: '守秘義務があるため、顧客名・システム名・業務コードは載せていません。課題・進め方・結果を一般化してまとめています。',
    metricsTitle: '数値で見る実績',
    metrics: [
      {
        value: `${FACTS.screens}`,
        unit: '画面',
        label: '新規画面の開発',
        detail: '画面・Web API・SQL の実装から単体テストまで',
      },
      {
        value: SQL_IMPROVEMENT,
        unit: '秒',
        label: 'SQLの処理時間',
        detail: '一覧表示・集計処理を改善',
      },
      {
        value: `${FACTS.dbFunctions}`,
        unit: '件',
        label: 'FUNCTION（PL/pgSQL）',
        detail: '設計書に基づき実装',
      },
      { value: `${FACTS.dbViews}`, unit: '件', label: 'VIEW', detail: '集計画面等で利用' },
    ],
    footnote:
      '※ 改善前の処理時間は正確な計測記録が残っていないため「数分」と表記し、改善率は算出していません。',
  },

  projects: {
    title: '個人開発',
    lead: '業務とは別に、自分で設計・実装しているものです。いずれも商用サービスではありません。',
  },

  assistant: {
    title: 'AIに質問する',
    lead: 'このサイトの公開情報だけをもとに、石川の経歴や開発実績について答える個人開発の技術デモです。',
  },

  caseStudies: [
    {
      slug: 'business-web-app',
      kind: 'work',
      category: '大規模業務アプリ開発',
      title: '大規模業務Webアプリケーション開発',
      summary: `公共分野の新しい業務Webアプリケーションで、新規${FACTS.screens}画面の開発（画面・API・SQL の実装と単体テスト）を担当しました。権限制御や排他制御の実装、設計の矛盾の指摘にも取り組みました。`,
      highlights: [
        { value: `${FACTS.screens}`, unit: '画面', label: '新規開発' },
        { value: `約${FACTS.apisPerScreen}`, unit: '本', label: '1画面あたりの API' },
        { value: `${FACTS.sharedFunctions}件以上`, label: '作成した共通関数・処理（概算）' },
      ],
      overview:
        '公共分野の大規模な新規業務Webアプリケーション開発に、開発メンバーとして参画しています。詳細設計書をもとに、画面・Web API・業務ロジック・SQL・単体テストまでを一貫して担当しています。',
      challenge: [
        '数多くの画面と業務ルールを、品質をそろえて実装する必要がありました。',
        '権限制御や排他制御のように、どの画面でも同じ挙動が求められる要件がありました。',
        '詳細設計書・仕様・既存コードが食い違うことがあり、実装前に気づく必要がありました。',
      ],
      role: [
        '開発メンバーとして、設計書修正・実装・単体テストを担当',
        `新規${FACTS.screens}画面の開発（画面・Web API・SQL・テスト）`,
        '共通機能の改善と、プロジェクト共通機能の不具合調査・修正',
        '設計担当者への改善提案と仕様の調整',
      ],
      approach: [
        '実装前に設計書・仕様・既存コードを突き合わせ、矛盾があれば影響範囲を整理して設計担当者に改善を提案。',
        'あいまいな仕様は実装前に関係者とすり合わせ、手戻りを防ぐ。',
        '複数の画面で繰り返す処理は共通化し、品質と開発スピードを両立。',
      ],
      implementation: [
        '一覧・検索・登録／編集・モーダル・階層表示・ファイルアップロード・入力チェックなどの画面を Thymeleaf / Alpine.js / Tabulator.js で実装',
        'Controller / Service / Mapper 構成で Web API・DTO・業務ロジックを実装し、MyBatis で SQL を記述',
        '楽観ロックによる排他制御と、所属・役割に応じた権限制御を実装',
        'Java / JavaScript の共通関数・共通処理を作成し、チームで利用',
        '単体テストとテストデータ作成、不具合の調査・修正',
      ],
      results: [
        `新規${FACTS.screens}画面について、画面・API・SQLの実装から単体テストまでを一貫して担当`,
        '設計の不備や仕様の矛盾を実装段階で指摘し、修正を提案した',
        'プロジェクト共通機能の障害調査・修正を個別に任された',
        '新規参画者向けの実装手順資料を作成・説明し、オンボーディングを支援',
      ],
      learnings: [
        '画面からDBまで理解していると、不具合の原因を早く絞り込める。',
        '設計の矛盾は、早く指摘するほど修正が少なくて済む。',
        '共通化は、使い方のドキュメントがあって初めてチームの役に立つ。',
      ],
      technologies: [
        'Java',
        'Spring Boot',
        'MyBatis',
        'JavaScript',
        'Thymeleaf',
        'Alpine.js',
        'Tabulator.js',
        'PostgreSQL',
      ],
      notes: [
        '守秘義務のため、顧客名・システム名・実際の画面・ソースコードは掲載していません。',
        'システム全体の設計やプロジェクトの統括ではなく、開発メンバーとしての担当範囲です。',
      ],
      visual: 'web-app',
    },
    {
      slug: 'sql-performance',
      kind: 'work',
      category: 'SQL性能改善',
      title: 'SQLパフォーマンス改善とDBオブジェクト実装',
      summary: `数分かかっていた一覧表示・集計処理のSQLを、実行計画を分析して約${FACTS.sqlAfterSeconds}秒まで短縮しました。FUNCTION ${FACTS.dbFunctions}件・VIEW ${FACTS.dbViews}件も実装しました。`,
      highlights: [
        { value: SQL_IMPROVEMENT, unit: '秒', label: '一覧・集計処理' },
        { value: `${FACTS.dbFunctions}`, unit: '件', label: 'FUNCTION' },
        { value: `${FACTS.dbViews}`, unit: '件', label: 'VIEW' },
      ],
      overview:
        '業務Webアプリケーションの一覧表示・集計処理で、応答に数分かかっていたSQLを改善しました。あわせて、集計画面などで使う PostgreSQL の FUNCTION（PL/pgSQL）と VIEW を設計書に基づいて実装しています。',
      challenge: [
        'データ量が多いうえに結合や集計が重なり、一覧表示・集計処理の応答に数分かかっていました。',
        'クエリが複雑で、推測だけではボトルネックを特定できませんでした。',
        '速くするだけでなく、取得結果が変わらないことも保証する必要がありました。',
      ],
      role: [
        '担当機能における SQL の実装と性能改善',
        `FUNCTION（PL/pgSQL）${FACTS.dbFunctions}件・VIEW ${FACTS.dbViews}件の実装`,
        '性能上の問題が生じる箇所の処理方法の見直し',
      ],
      approach: [
        'EXPLAIN ANALYZE で実行計画を取得し、コストと実行時間の大きいノードを特定。',
        '「仮説 → 修正 → 実行計画の再確認」を繰り返して、効果を検証。',
        '改善前後で取得結果を照合し、性能と正しさの両方を確認。',
      ],
      implementation: [
        '抽出条件をまとめ、早い段階で対象データを絞り込む形に変更',
        '一時テーブルを使い、途中結果の再計算を削減',
        'そのほかの性能改善では、絞り込み・重複取得の見直しや、CTE の MATERIALIZED 指定などにも対応',
        '集計用の FUNCTION・VIEW を設計書に基づいて実装し、性能上の問題がある箇所は実装段階で処理方法を見直し',
      ],
      results: [
        `数分かかっていた一覧表示・集計処理を約${FACTS.sqlAfterSeconds}秒まで短縮`,
        `FUNCTION（PL/pgSQL）${FACTS.dbFunctions}件・VIEW ${FACTS.dbViews}件を実装`,
      ],
      learnings: [
        '性能改善は、推測ではなく実行計画と計測結果で判断する。',
        '速さと同じくらい、結果が変わらないことの検証が重要。',
        'DBとアプリケーションの役割を意識して、処理の置き場所を決める。',
      ],
      technologies: ['PostgreSQL', 'SQL', 'PL/pgSQL', 'EXPLAIN ANALYZE'],
      notes: [
        '実際のSQL・テーブル定義・業務データ・内部システム構成は公開していません。',
        '改善前の正確な処理時間は記録が残っていないため「数分」と表記しています。この処理の改善率は算出していません。',
        '掲載しているSQLは、考え方を説明するための独立したサンプルであり、業務コードではありません。',
      ],
      visual: 'performance',
    },
    {
      slug: 'ai-development-standard',
      kind: 'work',
      category: 'AI駆動開発',
      title: 'Claude Code によるAI駆動開発の標準化',
      summary:
        'チームがAI駆動開発に移行する際、CLAUDE.md、プロジェクト固有の Rules、開発手順の Skills の整備を担当しました。AIへの情報の渡し方と生成コードの品質管理を、チーム共通の進め方にしています。',
      highlights: [
        { value: 'CLAUDE.md', label: 'Rules / Skills を整備' },
        { value: `${AI_START}〜`, label: '業務で Claude Code を利用' },
      ],
      overview: `開発チームが${AI_START_TEXT}に Claude Code を使ったAI駆動開発へ移行する際、AIに渡す情報とルールの整備を担当し、チーム共通の開発プロセスとして共有しました。`,
      challenge: [
        'AIはプロジェクト固有の規約や設計書、既存の書き方を知らないため、そのままでは既存コードに合わないコードを生成するおそれがありました。',
        '依頼の仕方によっては、意図しない箇所まで変更されるリスクがありました。',
        'AIの使い方や確認の仕方が、人によってばらつく心配がありました。',
      ],
      role: [
        'プロジェクト固有のルール整備と、コーディング規約の明文化',
        '禁止事項の整理と、DB関連ルールの整備',
        'AIへのコンテキスト提供方法の改善',
        '生成コードの品質管理と、チームへのナレッジ共有',
      ],
      approach: [
        'AIに渡す情報を、「常に参照する前提（CLAUDE.md）」「分野ごとの規約（Rules）」「作業手順（Skills）」の3つに分けて設計。',
        'やってよいことと同じくらい、やってはいけないこと（禁止事項）を明文化。',
        '生成されたコードは必ず人がレビューし、差分とテストで確認する流れを徹底。',
      ],
      implementation: [
        'CLAUDE.md：設計書・DB設計書・既存ソースコードの参照手順を定義',
        'Rules：コーディング規約、既存の実装パターン、共通部品の利用方針、DB関連ルール、禁止事項を明文化',
        'Skills：調査 → 影響範囲の確認 → 実装 → テスト → 差分確認の手順を定義',
        '変更してよい範囲を指定し、差分を確認することで、意図しない変更を防止',
        'ルールと使い方をチームに共有し、運用しながら改善',
        'AIエージェントが安定して作業できる環境づくり（コンテキスト設計・実装範囲の制御・禁止事項・差分確認）に取り組みました。Harness Engineering に通じる考え方です',
      ],
      results: [
        'CLAUDE.md・Rules・Skills をチーム共通の開発プロセスとして展開',
        '設計書・既存コードの参照手順、実装範囲の制御、差分確認を標準化',
      ],
      learnings: [
        'AIには、参照する設計書や規約を具体的に示すと、既存の実装に合わせやすい。',
        'AIが書いたコードも、人が差分とテストで確認する。',
        'ルールは書いて終わりにせず、使いながら直していく。',
      ],
      technologies: ['Claude Code', 'AWS Bedrock', 'CLAUDE.md', 'Rules', 'Skills'],
      notes: [
        '業務上の実ファイル・内部ルールは公開していません。図は一般化した概念図です。',
        'AWS Bedrock は Claude Code の利用基盤として使用しており、AWSインフラの設計・構築経験を示すものではありません。',
        'Harness Engineering の全領域（評価基盤、自動修復、実行環境の隔離など）を実践しているわけではありません。ここで述べているのは、上記の範囲の取り組みです。',
      ],
      visual: 'ai-workflow',
    },
    {
      slug: 'aether',
      kind: 'personal',
      category: '個人開発',
      status: '日常的に利用・改善中',
      title: 'Aether（個人用ダッシュボード）',
      summary:
        '食事や体重の記録、学習メモをまとめて管理する、自分用のWebアプリです。日常的に使いながら改善しています。AIクライアントから食事を記録できる Remote MCP サーバーも実装しました。',
      highlights: [
        { value: 'MCP', label: 'AIクライアントと連携' },
        { value: '2026.04〜', label: '開発期間' },
      ],
      overview:
        'Next.js と Supabase で作っている個人用のダッシュボードです。ブラウザの画面に加えて、AIクライアントから MCP 経由で食事の記録を操作できます。ソースコードは非公開です。',
      challenge: [
        'AIから書き込めるようにすると、同じ内容の二重登録や、意図しない削除が起こりうる。',
        '人の操作とAIの操作を、同じデータに矛盾なく反映する必要がある。',
      ],
      role: ['設計・実装を個人で担当（AIを活用して開発）'],
      approach: [
        '書き込み前に内容を試算（dry run）して確認できるようにする。',
        '削除は、期限付きの確認IDを使う2段階の操作にする。',
        '冪等性キーで二重登録を防ぎ、登録はDB関数で1つのトランザクションにまとめる。',
        '確認IDには署名を付け、認証ユーザーと対象の食事に結びつけて、10分で期限切れにする。',
        '同じキーの再送は新しい行を作らず「再送」として返し、同じキーで内容が違う場合は409で拒否する。',
        'DBへの操作はサーバー側だけで行い、ブラウザやAIクライアントから直接アクセスさせない。',
      ],
      implementation: [
        '食事・体重の記録とレポート、クイズ、暗記シート、学習メモ、筋トレ記録、通知（Web Push）',
        'Remote MCP サーバー：食事の確認・登録・取得・更新・削除の9ツール',
        '認証を通った利用者だけが使える構成。MCP のリクエストごとに、トークンの検証と、利用者・クライアントごとの権限を確認',
        'エラー処理：権限不足と確認IDの不正を別のエラーとして返し、AIクライアントが次の操作を判断できるようにする',
        'Vitest によるテスト',
      ],
      results: [
        '日々使って気づいた点を反映しながら、開発を続けています。一般向けのサービスではありません。',
      ],
      learnings: [
        'AIに書き込ませる機能は、実行前の試算と、取り消しにくい操作の2段階化で、誤操作の影響を小さくできる。',
        '二重登録の防止は、クライアント側の注意ではなく、サーバー側の冪等性の仕組みで担保する。',
      ],
      visual: 'aether',
      technologies: ['Next.js', 'React', 'TypeScript', 'Supabase', 'MCP', 'Vitest'],
      notes: ['本番URL、ソースコード、実データの画面は公開していません。'],
    },
    {
      slug: 'portfolio',
      kind: 'personal',
      category: '個人開発',
      title: 'このポートフォリオサイトとAIアシスタント',
      summary:
        '日本語と英語に対応した、このサイトと組み込みのAIアシスタントです。公開情報だけを検索する RAG と Gemini API のストリーミング回答を、無料利用枠を活用した低コストの構成で実装しました。',
      highlights: [
        { value: 'RAG', label: 'Embedding × ベクトル検索' },
        { value: '逐次表示', label: '回答のストリーミング' },
      ],
      overview:
        'Next.js で作った日英2言語のサイトです。ページは静的に生成し、経歴の図表は共通のデータから組み立てます。組み込みのアシスタントは、掲載している公開情報だけを根拠に、経歴・スキル・開発実績についての質問に答えます。',
      challenge: [
        'プロフィール全文をプロンプトに入れるのではなく、質問に関連する情報だけを検索して根拠として渡す。',
        '実務経験・個人開発・学習中の技術を混同せず、確認できない経験を作らせない。',
        '無料利用枠の範囲で動かすため、サーバーレス環境でも利用回数の上限を守る。',
        '公開しない情報（職務経歴書の原本・業務情報・個人情報）が外部APIに送られない構成にする。',
      ],
      role: [
        '設計・実装・テスト・ドキュメント作成を一人で担当（AIを活用し、設計判断とレビューは自分で実施）',
      ],
      approach: [
        'サイト本体と同じコンテンツデータからナレッジを生成し、掲載内容と検索対象を一元管理。',
        'ベクトルは事前生成して JSON で管理し、ベクトルDBを使わない構成を採用。',
        'レート制限は Upstash Redis（無料プラン）で永続化し、IP単位とサイト全体の上限を設定。',
        '回答は NDJSON でストリーミングし、参照情報をケーススタディへのリンクとして表示。',
      ],
      implementation: [
        'Next.js App Router の Route Handler（POST /api/ask）と React のチャットUI',
        'gemini-embedding-001（768次元）でチャンクと質問を埋め込み、コサイン類似度で上位5件を検索',
        'Google Gen AI SDK で Gemini（無料枠）を呼び出し、generateContentStream で回答をストリーミング',
        'Zod による入力検証、Origin チェック、個人情報のマスク、プロンプトインジェクション対策',
        'IP単位・全体の利用上限、429受信時の自動停止、初回質問のキャッシュ',
        'コンテンツ変更時にベクトルの再生成漏れを検出するチェックスクリプト',
      ],
      results: [
        '猫のアニメーション（ライトは白猫、ダークは黒猫）は状態機械と SVG で実装し、停止ボタンと「動きを減らす」設定に対応しています。',
        '開発環境で実装済み。検証結果は技術詳細ページに記載しています。',
      ],
      learnings: [
        'RAGの品質は、モデルよりもチャンクの切り方とメタデータ（実務・個人開発・学習中の区分）に大きく左右される。',
        '無料枠で公開するには、機能そのものより「止め方」（上限・停止・案内）の設計が重要になる。',
      ],
      technologies: [
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Route Handlers',
        'Gemini API',
        'Google Gen AI SDK',
        'Embedding',
        'RAG',
        'Zod',
        'Upstash Redis',
        'Vercel',
      ],
      notes: [
        '個人開発のプロジェクトです。商用のRAG構築経験を示すものではありません。',
        '「AIに質問する」ページで試せます。',
      ],
      visual: 'rag',
    },
    {
      slug: 'reservation',
      kind: 'personal',
      category: '個人開発',
      title: '予約・顧客管理システム（個人開発）',
      status: '開発中',
      summary:
        '予約・顧客管理Webアプリケーションを個人で開発中です。予約台帳・顧客管理・レポートなどを開発環境で実装し、二重予約を防ぐ仕組みと自動テストを整えながら開発を続けています。',
      highlights: [
        { value: 'Laravel × Vue 3', label: 'Inertia.js で接続' },
        { value: '整合性', label: '二重予約を防ぐ設計' },
        { value: '開発中', label: `${RESERVATION_START}〜` },
      ],
      overview: `業務経験とは別に、予約・顧客管理Webアプリケーションを個人で開発しています（${RESERVATION_START}〜、開発中）。AIを活用しながら、技術選定・DB設計・画面設計・実装・テストまでを一人で進めています。`,
      challenge: [
        '実務とは違う技術（PHP / Laravel）で、設計から実装・テストまでを一人で進める。',
        '同じ枠への同時予約のように、データの矛盾が起きやすい処理を安全に扱う。',
        '決済のように、外部サービスと状態がずれやすい処理を扱う。',
      ],
      role: ['技術選定・DB設計・画面設計・実装・テストを一人で担当'],
      approach: [
        'Laravel と Vue.js 3 を Inertia.js で接続し、API層を別に設けないモジュラーモノリス構成を採用。',
        '二重予約は、データベースの一意制約・行ロック・楽観ロックを役割分担して防ぐ。',
        '設計ドキュメントとテストを整備し、AIを活用しつつ設計判断とレビューは自分で行う。',
      ],
      implementation: [
        '実装済み（開発環境）：予約の登録・変更・延長・キャンセル、予約台帳、顧客管理と顧客統計',
        '実装済み（開発環境）：スタッフ・シフト・メニューの管理、回数券・会員プラン、会計入力、レポート',
        '実装済み（開発環境）：予約枠の一意制約、行ロック、バージョン番号による楽観ロックで二重予約を防止',
        '実装済み（開発環境）：4つのロールによる権限制御と、業務担当者の二要素認証',
        '実装済み（開発環境）：オンライン予約のリアルタイム通知（Laravel Reverb。届かない場合は定期取得）',
        '開発中：カード決済。与信と確定の分離、Webhook の署名検証と重複排除、冪等キーを実装し、模擬の決済処理でテスト。Stripe との結合確認はこれから',
        '設計段階：外部の予約サービスとの連携（土台と模擬実装のみ）',
        'テスト：PHPUnit と Vitest の自動テスト。GitHub Actions で PHP 側のテストとビルドを実行',
      ],
      results: ['予約まわりの主要な処理を開発環境で実装し、同時予約を想定したテストを用意'],
      learnings: [
        '実務と違うフレームワークの考え方に触れ、設計の引き出しが増えている。',
        'データの正しさが重要な処理ほど、先にテストで仕様を固めておくと安心して変更できる。',
      ],
      technologies: [
        'PHP',
        'Laravel',
        'Vue.js 3',
        'TypeScript',
        'Inertia.js',
        'Vuetify',
        'MySQL',
        'Laravel Reverb',
        'PHPUnit',
        'Vitest',
        'Docker',
        'GitHub Actions',
      ],
      notes: [
        '開発中のプロジェクトです。一般公開・商用運用はしていません。',
        '掲載している図は一般化した構成図であり、実際の画面ではありません。',
      ],
      visual: 'concept',
    },
  ],

  visuals: {
    webApp: {
      title: '担当範囲の全体像',
      caption: '一般化した構成図。実際のシステム構成ではありません。',
      layers: [
        {
          name: '画面',
          items: ['Thymeleaf', 'Alpine.js', 'Tabulator.js', '一覧・検索・登録・モーダル'],
        },
        { name: 'Web API', items: ['Controller', 'Service', 'DTO', '業務ロジック'] },
        { name: 'データ', items: ['MyBatis Mapper', 'SQL', 'FUNCTION / VIEW', 'PostgreSQL'] },
      ],
      crossCuttingLabel: '横断的な関心事',
      crossCutting: [
        '権限制御',
        '排他制御（楽観ロック）',
        '入力チェック',
        '共通処理',
        '単体テスト',
      ],
    },
    aether: {
      title: 'Aether の操作経路と書き込みの確認',
      caption: '掲載している機能をまとめた図。実際の画面やデータは含みません。',
      routes: [
        { from: '人（ブラウザ）', via: 'ダッシュボードの画面' },
        { from: 'AIクライアント', via: 'Remote MCP（認証あり・9ツール）' },
      ],
      store: '同じ食事の記録（Supabase）',
      flows: [
        {
          title: 'AIから登録するとき',
          steps: [
            '登録前に内容を試算して確認できる（dry run）',
            '冪等性キーで二重登録を防ぐ',
            'DB関数の1つのトランザクションで登録する',
          ],
        },
        {
          isOrdered: true,
          title: 'AIから削除するとき',
          steps: ['期限付きの確認IDを受け取る', '確認IDを指定して削除する'],
        },
      ],
    },
    performance: {
      title: 'SQLの改善前後の処理時間（一覧表示・集計）',
      beforeLabel: '改善前',
      beforeValue: '数分',
      beforeNote: '正確な計測値は記録なし',
      afterLabel: '改善後',
      afterValue: `約${FACTS.sqlAfterSeconds}秒`,
      afterNote: '実行計画に基づく改善後',
      axisNote: '改善前の秒数の記録が無いため、棒グラフにせず値を並べています。',
      levers: [
        { title: '実行計画の分析', body: 'EXPLAIN ANALYZE でボトルネックを特定' },
        { title: '抽出条件の集約', body: '早い段階で対象データを絞り込む' },
        { title: '一時テーブルの活用', body: '中間結果の再計算を抑える' },
        { title: 'そのほかの改善', body: '別の処理で、重複取得の見直しや CTE の調整' },
      ],
      sampleTitle: '考え方のサンプル',
      sampleDisclaimer:
        '説明用に作成した独立したサンプルです。業務コード・実際のテーブル定義ではありません。',
    },
    aiWorkflow: {
      title: 'AI駆動開発のワークフロー',
      caption: '一般化した概念図。実際の設定ファイルや内部ルールではありません。',
      steps: [
        { key: 'instruct', title: '指示', body: '目的・範囲・完了条件を明確にして依頼' },
        { key: 'context', title: '前提の共有', body: 'CLAUDE.md・Rules・Skills で前提を共有' },
        { key: 'generate', title: '生成', body: 'Claude Code が調査・実装を実行' },
        { key: 'review', title: '人によるレビュー', body: '差分を確認し、仕様との整合性を検証' },
        { key: 'test', title: 'テスト', body: 'テストで振る舞いを確認' },
        { key: 'improve', title: '改善', body: '気づきをルール・手順へ反映' },
      ],
      contextLayers: [
        { name: 'CLAUDE.md', body: 'プロジェクトの前提と参照手順' },
        { name: 'Rules', body: '規約・実装パターン・禁止事項' },
        { name: 'Skills', body: '調査から差分確認までの作業手順' },
      ],
      loopLabel: '気づきをルールに反映し、次の「前提の共有」に戻す',
      platformNote: 'Claude Code（AWS Bedrock 経由で利用）',
    },
    rag: {
      title: 'AIアシスタントの RAG パイプライン',
      caption:
        '実装している処理の流れ。ベクトルはビルド前に生成し、実行時は質問だけを埋め込みます。',
      buildLabel: '事前生成（npm run ask:embed）',
      runtimeLabel: '質問ごと（POST /api/ask）',
      build: [
        { title: 'コンテンツ', body: 'サイト本体の公開コンテンツ（ja / en）' },
        { title: '分割', body: 'プロフィール・実績・ケーススタディ・スキル・経歴に分割' },
        { title: 'ベクトル化', body: 'gemini-embedding-001 で768次元に' },
        { title: '保存', body: 'ハッシュ付きでリポジトリに保存' },
      ],
      runtime: [
        { title: '入力の確認', body: '検証・マスク・レート制限' },
        { title: '質問の変換', body: '質問をベクトルに変換' },
        { title: '検索', body: 'コサイン類似度で上位5件' },
        { title: '回答の生成', body: '参照情報つきで Gemini が回答' },
        { title: '逐次表示', body: 'NDJSON で逐次表示・参照リンク' },
      ],
    },
    concept: {
      title: 'システム構成と機能の状態',
      caption:
        '一般化した構成図で、実際の画面ではありません。開発環境で実装済みの機能以外は破線です。',
      badge: '開発中',
      modules: [
        {
          name: '予約台帳',
          body: '予約の登録・変更・キャンセル（実装済み）',
          state: 'implemented',
        },
        { name: '顧客管理', body: '顧客情報・来店履歴・統計（実装済み）', state: 'implemented' },
        {
          name: 'マスタ・シフト',
          body: 'スタッフ・シフト・メニュー（実装済み）',
          state: 'implemented',
        },
        { name: '回数券・会員プラン', body: '購入と利用の管理（実装済み）', state: 'implemented' },
        {
          name: '認証・権限',
          body: 'ロール別の権限と二要素認証（実装済み）',
          state: 'implemented',
        },
        {
          name: 'レポート・通知',
          body: '集計とリアルタイム通知（実装済み）',
          state: 'implemented',
        },
        { name: '決済', body: '実装とテストを進めている（開発中）', state: 'in-progress' },
        { name: '外部予約サービス連携', body: '土台と模擬実装のみ（設計段階）', state: 'planned' },
      ],
      layers: [
        { name: 'フロントエンド', items: ['Vue.js 3', 'TypeScript', 'Vuetify'] },
        { name: '画面とサーバーの接続', items: ['Inertia.js'] },
        { name: 'バックエンド', items: ['PHP', 'Laravel'] },
        { name: 'データベース', items: ['MySQL'] },
      ],
    },
  },

  skills: {
    title: '技術スキル',
    lead: '実務・個人開発・学習中を分けて掲載しています。',
    moreLabel: 'ほか',
    participation: {
      title: 'Vue.js・TypeScript を使う案件への参画',
      body: `生命保険の保守開発（Vue.js 2、${projectMonths('life')}カ月）と電力分野の開発（Vue.js 3、${projectMonths('energy')}カ月）で、計${VUE_PROJECT_MONTHS}カ月です。`,
      note: '案件への参画期間の合計で、技術を使い続けた期間ではありません。',
    },
    matrix: {
      title: '案件ごとの技術環境',
      caption:
        '● や版の表示は、案件の技術環境に記載がある技術です。— は記載がなく、使っていないという意味ではありません。列の月数は案件の参画期間です。',
      header: '技術',
      open: '案件別の表を表示',
      yesLabel: '記載あり',
      noLabel: '記載なし',
    },
    tiers: [
      {
        id: 'professional',
        title: '実務経験',
        description: '業務で使った技術',
        groups: [
          {
            title: 'フロントエンド',
            items: TECHNOLOGIES.frontend.main,
            more: TECHNOLOGIES.frontend.more,
          },
          {
            title: 'バックエンド',
            items: TECHNOLOGIES.backend.main,
            more: TECHNOLOGIES.backend.more,
          },
          {
            title: 'データベース',
            items: TECHNOLOGIES.database.main,
            more: TECHNOLOGIES.database.more,
          },
          {
            title: 'テスト・開発ツール',
            items: TECHNOLOGIES.tools.main,
            more: TECHNOLOGIES.tools.more,
          },
          {
            title: 'AI駆動開発',
            items: ['Claude Code', 'CLAUDE.md・Rules・Skills の整備', '差分確認・品質管理'],
          },
          {
            title: '基盤・運用',
            items: TECHNOLOGIES.platform.main,
            more: [...TECHNOLOGIES.platform.more, '移行準備資料の作成'],
          },
        ],
      },
      {
        id: 'personal',
        title: '個人開発',
        description: '個人開発で使っている技術',
        groups: [
          {
            title: 'AI アプリの実装',
            items: ['Gemini API', 'RAG（Embedding・ベクトル検索）', 'MCP サーバー実装'],
          },
          { title: 'AI を使った開発', items: ['Claude Code', 'Codex（レビューと作業分担）'] },
          {
            title: 'Aether',
            items: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Vitest'],
          },
          {
            title: 'このサイト',
            items: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Upstash Redis'],
          },
          {
            title: '予約・顧客管理',
            items: ['PHP', 'Laravel', 'Vue.js', 'TypeScript', 'Inertia.js', 'MySQL', 'Docker'],
          },
          { title: '共通', items: ['GitHub', 'Vercel'] },
        ],
      },
      {
        id: 'learning',
        title: '学習中・今後の関心',
        description: '学習中、または今後取り組みたい分野です（実務経験ではありません）。',
        groups: [
          {
            title: '分野',
            items: [
              'Node.js',
              'Python',
              'Go',
              'AWS',
              'Google Cloud',
              'Kubernetes',
              'Terraform',
              'AI Agent',
            ],
          },
        ],
      },
    ],
  },

  career: {
    title: '職務経歴',
    lead: '所属企業名や顧客名は載せず、業界と担当領域で紹介します。',
    charts: {
      periodTitle: '参画期間',
      gapNote:
        '棒の長さは参画した月数です。2024年12月に所属が変わり、2025年1月から電力分野の案件に参画しました。',
      trainingLabel: '社内研修',
      ratioTitle: '案件別の担当割合',
      ratioCaption:
        '各案件で担当した作業のうち、フロントエンドとバックエンドのおおよその割合（概算）です。',
      ratioApprox: '（概算）',
      frontendLabel: 'フロントエンド',
      backendLabel: 'バックエンド',
      phaseTitle: '担当工程',
      phaseCaption: '— は、職務経歴書に担当の記載がない工程です。',
      phaseHeader: '工程',
      phases: {
        survey: '調査・要件',
        design: '設計',
        implementation: '実装',
        test: 'テスト',
        migration: '移行・運用',
      },
      yesLabel: '担当',
      noLabel: '記載なし',
      detailsTitle: '案件詳細',
      overviewLabel: '案件の内容',
      roleLabel: '担当したこと',
      environmentLabel: '案件全体の技術環境',
      asOfLabel: '情報の基準月',
    },
    entries: [
      {
        id: 'public',
        short: '公共',
        caseStudySlugs: ['business-web-app', 'sql-performance', 'ai-development-standard'],
        title: '公共分野向け 大規模業務システム開発',
        domain: 'Public Sector',
        overview: `大規模な業務Webシステムの新規開発。${AI_START_TEXT}にアジャイル・AI駆動開発へ移行。`,
        phases: {
          survey: '障害調査',
          design: '設計書修正',
          implementation: '新規開発',
          test: '単体',
        },
        points: [
          `新規${FACTS.screens}画面の開発（画面・Web API・SQL の実装と単体テスト、詳細設計書の修正）`,
          'SQLの性能改善と、データベースの FUNCTION・VIEW の実装',
          '共通部品の実装、不具合の調査・修正',
          `${AI_START_TEXT}から、Claude Code を使う開発ルールの整備を担当`,
        ],
      },
      {
        id: 'energy',
        short: '電力',
        title: '電力業界向け システム開発',
        domain: 'Energy',
        overview: 'ホスト系システムをサーバー環境へ移行するプロジェクト。',
        phases: {
          survey: '障害調査',
          design: '修正設計',
          implementation: '修正',
          test: 'テスト',
          migration: '運用テスト支援・移行準備',
        },
        points: [
          'システムテスト以降の工程から参画',
          'Vue.js 3 / TypeScript と Spring Boot の障害調査、修正設計、実装',
          '仕様変更に伴う設計書・ソースの修正',
          '運用テストの支援と移行準備',
        ],
      },
      {
        id: 'life',
        short: '生保',
        title: '生命保険向け システム保守・OS移行',
        domain: 'Insurance',
        overview: '代理店向けシステムの保守・機能改善と、OSの移行。',
        phases: {
          survey: '要件確認・障害調査',
          design: '詳細設計',
          implementation: '改修',
          test: '単体・結合',
          migration: 'OS移行',
        },
        points: [
          '要件確認、障害の原因・影響調査、詳細設計',
          'Vue.js 2 / TypeScript を中心とした画面改修と、Java の改修',
          '単体・結合テストの計画と実施、OS移行に伴う Shell の修正',
        ],
      },
      {
        id: 'nonLife',
        short: '損保',
        title: '損害保険向け システム保守',
        domain: 'Insurance',
        overview: '自動車保険の保険金システムの保守開発。',
        phases: {
          survey: '影響調査',
          design: '詳細設計',
          implementation: '保守開発',
          test: '単体・結合',
        },
        points: [
          '障害の影響調査、詳細設計、Java の実装',
          '単体・結合テストと、改善提案・再発防止策の整理',
        ],
      },
    ],
    certificationsTitle: '資格',
    certifications: [
      {
        name: 'Python 3 エンジニア認定基礎試験',
        issuer: '一般社団法人Pythonエンジニア育成推進協会',
        date: formatMonth('ja', CERTIFICATION_DATES.python),
      },
      {
        name: 'JDLA Deep Learning for GENERAL（G検定）',
        issuer: '一般社団法人日本ディープラーニング協会',
        date: formatMonth('ja', CERTIFICATION_DATES.gKentei),
      },
    ],
  },

  footer: {
    note: '守秘義務に配慮し、内容は一般化して掲載しています。',
  },
}

export default ja
