export const THEME_STORAGE_KEY = 'ti-color-mode'
export const MOTION_STORAGE_KEY = 'ti-motion'

/**
 * 最初の描画の前に、インラインで実行する:
 * - `js` クラスを追加する（JS が動くときだけ、スクロールで現れる演出を有効にする）
 * - 保存したテーマを <html> の `.dark` / `.light` に適用する（訪問者がダークを選んでいなければライト）
 * - 保存した「動き」の設定を `.motion-off` に適用する（猫と装飾の動きが止まる）
 * 固定の文字列で利用者の入力を含まないため、インラインにしても安全。
 */
export const themeInitScript = `(function(){var c=document.documentElement.classList;c.add('js');function g(k){try{return localStorage.getItem(k)}catch(e){return null}}var d=g('${THEME_STORAGE_KEY}')==='dark';c.toggle('dark',d);c.toggle('light',!d);var m=g('${MOTION_STORAGE_KEY}');var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;c.toggle('motion-off',m?m==='off':r)})()`
