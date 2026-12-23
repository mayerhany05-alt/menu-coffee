import { useState } from 'react'
import { Plus } from 'lucide-react'
import type { Item, Lang } from './types'
export default function ItemCard({ item, image, lang, onAdd }: { item: Item; image: string; lang: Lang; onAdd: (id: string, option: number) => void }) {
  const [opt, setOpt] = useState(item.options.length ? 0 : -1)
  const price = item.price + (item.options[opt]?.price ?? 0)
  return <article className="group flex items-center gap-3 rounded-2xl bg-card border border-ink/15 p-3 transition hover:-translate-y-1 hover:shadow-lg">
    <img src={image} alt="" loading="lazy" className="size-20 object-contain transition group-hover:scale-110" />
    <div className="flex-1 min-w-0">
      <h3 className="font-semibold text-lg">{item[lang]}</h3>
      <p>{price} {lang === 'ar' ? 'ج.م' : 'LE'}</p>
      {item.options.length > 0 && <select value={opt} onChange={e => setOpt(+e.target.value)} className="bg-card border rounded">
        {item.options.map((o, i) => <option key={i} value={i}>{o[lang]}</option>)}</select>}
    </div>
    <button className="btn !p-2" aria-label={`${lang === 'ar' ? 'أضف' : 'Add'} ${item[lang]}`} onClick={() => onAdd(item.id, opt)}><Plus size={20} /></button>
  </article>
}
