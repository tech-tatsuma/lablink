export const yen = (value) => `￥${(Number(value) || 0).toLocaleString("ja-JP")}`;
