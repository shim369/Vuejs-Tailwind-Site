import { reactive } from 'vue'

// 暖簾の演出とナビの見た目をつなぐ共有の状態
export const navState = reactive({
  inside: false, // 店内に入った（ナビの文字を明るくする）
  shade: false, // 画面上部に暗いグラデーションを出す
})
