import { useState } from 'react'
import { Minus, Plus, Trash2, X } from 'lucide-react'
import menu from './data/menu.json'
import settings from './data/settings.json'
import type { Category, Lang, Line } from './types'
const items = (menu as Category[]).flatMap(c => c.items)
export default function Cart({ lines, lang, setQty, close }: { lines: Line[]; lang: Lang; setQty: (key: string, qty: number) => void; close: () => void }) {
  const [name, setName] = useState('')
  const t = (a: string, e: string) => lang === 'ar' ? a : e
  const rows = lines.flatMap(l => {
    const item = items.find(i => i.id === l.id)
    if (!item) return []
    const o = item.options[l.option]
    return [{ ...l, label: item[lang] + (o ? ` (${o[lang]})` : ''), sum: (item.price + (o?.price ?? 0)) * l.qty }]
  })
  const total = rows.reduce((s, r) => s + r.sum, 0)
  const cur = t('ج.م', 'LE')
  const number = settings.whatsapp.replace(/\D/g, '')
  const send = () => {
    const text = [t('طلب جديد', 'New order'), `${t('الاسم', 'Name')}: ${name.trim()}`, '',
      ...rows.map(r => `• ${r.label} × ${r.qty} = ${r.sum} ${cur}`), '', `${t('الإجمالي', 'Total')}: ${total} ${cur}`].join('\n')
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }
  return <div className="fixed inset-0 z-30 bg-black/50 flex justify-end" onClick={close} onKeyDown={e => e.key === 'Escape' && close()}>
    <aside role="dialog" aria-modal="true" aria-label={t('السلة', 'Cart')} onClick={e => e.stopPropagation()} className="w-full max-w-sm h-full bg-paper p-4 flex flex-col gap-3">
      <div className="flex justify-between items-center"><h2 className="text-2xl font-extrabold">{t('السلة', 'Cart')}</h2>
        <button autoFocus className="icon" aria-label={t('إغلاق', 'Close')} onClick={close}><X /></button></div>
      <div className="flex-1 overflow-y-auto space-y-2">
        {!rows.length && <p className="text-center py-10">{t('السلة فاضية. أضف من القائمة.', 'Your cart is empty. Add something from the menu.')}</p>}
        {rows.map(r => <div key={r.key} className="bg-card rounded-xl p-3">
          <div className="flex justify-between"><b>{r.label}</b><span>{r.sum} {cur}</span></div>
          <div className="flex items-center gap-2 mt-2">
            <button className="icon" aria-label={t('أقل', 'Decrease')} onClick={() => setQty(r.key, r.qty - 1)}><Minus size={16} /></button>
            <span>{r.qty}</span>
            <button className="icon" aria-label={t('أكثر', 'Increase')} onClick={() => setQty(r.key, r.qty + 1)}><Plus size={16} /></button>
            <button className="icon ms-auto" aria-label={t('حذف', 'Remove')} onClick={() => setQty(r.key, 0)}><Trash2 size={16} /></button>
          </div></div>)}
      </div>
      <div className="flex justify-between text-xl font-extrabold border-t border-ink/30 pt-3"><span>{t('الإجمالي', 'Total')}</span><span>{total} {cur}</span></div>
      <input value={name} onChange={e => setName(e.target.value)} placeholder={t('اسمك', 'Your name')} aria-label={t('اسمك', 'Your name')} className="bg-card rounded-xl border border-ink/30 p-3" />
      {!number && <p className="text-sm">{t('رقم واتساب المطعم غير مضاف بعد.', 'The restaurant WhatsApp number is not set yet.')}</p>}
      <button className="btn" disabled={!rows.length || !name.trim() || !number} onClick={send}>{t('اطلب عبر واتساب', 'Order on WhatsApp')}</button>
    </aside></div>
}
