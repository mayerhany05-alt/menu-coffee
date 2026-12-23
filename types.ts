export type Lang = 'ar' | 'en'
export type Item = { id: string; ar: string; en: string; price: number; options: { ar: string; en: string; price: number }[] }
export type Category = { id: string; ar: string; en: string; image: string; items: Item[] }
export type Line = { key: string; id: string; option: number; qty: number }
