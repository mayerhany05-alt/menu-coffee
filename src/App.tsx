import { useEffect, useState } from 'react'
import { Moon, Sun, Search, ShoppingBag } from 'lucide-react'
import menu from './data/menu.json'
import settings from './data/settings.json'
import ItemCard from './ItemCard'
import Cart from './Cart'
import { useStored } from './useStored'
import type { Category, Lang, Line } from './types'
const categories = menu as Category[]
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').trim()
export default function App() {
  const [lang, setLang] = useStored<Lang>('lang', 'ar')
  const [dark, setDark] = useStored('dark', false)
  const [lines, setLines] = useStored<Line[]>('cart', [])
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState('all')
  const [open, setOpen] = useState(false)
  const t = (a: string, e: string) => lang === 'ar' ? a : e
  useEffect(() => { const h = document.documentElement; h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr'; h.classList.toggle('dark', dark) }, [lang, dark])
  const q = norm(query)
  const shown = categories.filter(c => filter === 'all' || c.id === filter)
    .map(c => ({ ...c, items: c.items.filter(i => norm(i.ar).includes(q) || norm(i.en).includes(q)) })).filter(c => c.items.length)
  useEffect(() => {
    const spy = () => {
      let id = 'all'
      document.querySelectorAll<HTMLElement>('section[data-cat]').forEach(s => { if (s.getBoundingClientRect().top < 220) id = s.id })
      setActive(id)
    }
    spy(); addEventListener('scroll', spy, { passive: true })
    return () => removeEventListener('scroll', spy)
  }, [filter, query])
  const pick = (id: string) => { setFilter('all'); setQuery(''); setTimeout(() => id === 'all' ? scrollTo({ top: 0 }) : document.getElementById(id)?.scrollIntoView()) }
  const add = (id: string, option: number) => setLines(ls => {
    const key = `${id}:${option}`
    return ls.some(l => l.key === key) ? ls.map(l => l.key === key ? { ...l, qty: l.qty + 1 } : l) : [...ls, { key, id, option, qty: 1 }]
  })
  const setQty = (key: string, qty: number) => setLines(ls => qty < 1 ? ls.filter(l => l.key !== key) : ls.map(l => l.key === key ? { ...l, qty } : l))
  const count = lines.reduce((s, l) => s + l.qty, 0)
  const chip = (on: boolean) => `shrink-0 rounded-full border border-ink/30 px-4 py-1 cursor-pointer ${on ? 'bg-ink text-paper' : 'bg-card'}`
  const info = [[t('العنوان', 'Address'), settings.address[lang]], [t('مواعيد العمل', 'Opening hours'), settings.hours[lang]], [t('الهاتف', 'Phone'), settings.phone]].filter(x => x[1])
  return <>
    <header className="max-w-5xl mx-auto flex items-center gap-2 p-4">
      <span dir="ltr" className="font-script text-3xl me-auto">{settings.name}</span>
      <button className="icon" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{t('EN', 'ع')}</button>
      <button className="icon" aria-label={t('الوضع الليلي', 'Dark mode')} onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
    </header>
    <div className="max-w-5xl mx-auto px-4">
      <div dir="ltr" className="text-center py-6 border-y-2 border-double border-ink/50">
        <p className="font-script text-4xl">Coffee Shop</p><h1 className="text-7xl sm:text-9xl font-extrabold tracking-tight">MENU</h1>
        <div className="flex justify-center items-end">{categories.map(c => <img key={c.id} src={c.image} alt={c[lang]} className="w-1/3 max-w-60 h-36 object-contain" />)}</div>
      </div>
      <label className="flex items-center gap-2 mt-4 bg-card rounded-full border border-ink/30 px-4">
        <Search size={18} /><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={t('ابحث في القائمة', 'Search the menu')} className="flex-1 bg-transparent py-3 outline-none" />
      </label>
    </div>
    <nav className="sticky top-0 z-10 bg-paper py-2 mt-2">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto py-1">{[{ id: 'all', ar: 'الكل', en: 'All' }, ...categories].map(c => <button key={c.id} className={chip(active === c.id)} onClick={() => pick(c.id)}>{c[lang]}</button>)}</div>
        <div className="flex gap-2 items-center overflow-x-auto py-1 text-sm"><span>{t('اعرض فقط', 'Show only')}</span>
          {categories.map(c => <button key={c.id} aria-pressed={filter === c.id} className={chip(filter === c.id)} onClick={() => setFilter(filter === c.id ? 'all' : c.id)}>{c[lang]}</button>)}</div>
      </div>
    </nav>
    <main className="max-w-5xl mx-auto px-4 pb-28 min-h-[50vh]">
      {shown.map(c => <section key={c.id} id={c.id} data-cat className="scroll-mt-32 pt-8">
        <h2 className="text-3xl font-extrabold border-b-2 border-ink/60 pb-1 mb-4">{c[lang]}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{c.items.map(i => <ItemCard key={i.id} item={i} image={c.image} lang={lang} onAdd={add} />)}</div>
      </section>)}
      {!shown.length && <p className="text-center py-16">{t('لا توجد نتائج. جرّب اسمًا آخر.', 'No matches. Try another name.')}</p>}
      <p className="text-sm mt-6">{t('الصور توضيحية لكل قسم.', 'Photos illustrate the category, not each item.')}</p>
    </main>
    <footer className="border-t border-ink/30 p-6 pb-28 text-center">
      <h2 className="font-script text-3xl">{settings.name}</h2>
      {info.map(([k, v]) => <p key={k}>{k}: {v}</p>)}
    </footer>
    <button className="btn fixed bottom-4 end-4 z-20 flex gap-2 shadow-xl" onClick={() => setOpen(true)}><ShoppingBag /> {t('السلة', 'Cart')} ({count})</button>
    {open && <Cart lines={lines} lang={lang} setQty={setQty} close={() => setOpen(false)} />}
  </>
}
