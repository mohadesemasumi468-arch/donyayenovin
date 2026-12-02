import { useEffect, useState, type ChangeEvent, type PointerEvent } from "react"

export const practiceProjects = [
  { name: "کافهٔ ریشه", type: "کافه", brief: "کافه‌ای محلی برای قهوهٔ تخصصی و شیرینی روزانه که می‌خواهد حس آرام و صمیمیِ خانهٔ دوم را منتقل کند.", audience: "دانشجویان و دورکارهای ۲۰ تا ۳۵ سالهٔ محله که فضای آرام و کیفیت پایدار می‌خواهند.", traits: "صمیمی، آرام، دست‌ساز و مسئولانه", deliverables: "لوگو و نسخهٔ تک‌رنگ، پالت و تایپ، منوی یک‌صفحه‌ای، لیوان بیرون‌بر، تابلو و قالب شبکهٔ اجتماعی" },
  { name: "پوشاک روزمرهٔ رَستا", type: "فروشگاه پوشاک", brief: "فروشگاه آنلاین پوشاک ساده و بادوام با تولید محدود و شفافیت دربارهٔ مواد اولیه و فرایند تولید.", audience: "افراد ۱۸ تا ۳۲ ساله که لباس کاربردی، کیفیت و خرید آگاهانه را به ترند زودگذر ترجیح می‌دهند.", traits: "ساده، امروزی، صادق و پایدار", deliverables: "لوگو، سیستم برچسب لباس، بسته‌بندی پستی، راهنمای سایزبندی، قالب فروشگاه و شبکهٔ اجتماعی" },
  { name: "مِهرا", type: "محصولات آرایشی", brief: "محصولات مراقبت پوست با ترکیبات روشن و بسته‌بندی قابل‌بازیافت؛ باید علمی و قابل‌اعتماد باشد، بدون وعده‌های اغراق‌آمیز.", audience: "مخاطبان ۲۲ تا ۴۰ ساله با پوست حساس که ترکیبات و شفافیت محصول برایشان مهم است.", traits: "آرام، پاکیزه، دقیق و مهربان", deliverables: "لوگو و لیبل، کدگذاری رنگی محصول، جعبه، کارت راهنمای مصرف و قالب محتوای آموزشی" },
  { name: "دیگ‌دون", type: "رستوران", brief: "رستوران غذای خانگی منطقه‌ای برای سفارش بیرون‌بر که می‌خواهد اصالت و تازگی را در تجربهٔ سریع شهری حفظ کند.", audience: "خانواده‌ها و کارمندانی که غذای مطمئن، خوش‌طعم و قابل‌سفارش آسان می‌خواهند.", traits: "گرم، مهمان‌نواز، اصیل و پرانرژی", deliverables: "لوگو، منو، بسته‌بندی غذا، مهر و برچسب، لباس کارکنان و قالب سفارش آنلاین" },
  { name: "هَماوا", type: "برند فناوری", brief: "ابزار نرم‌افزاری مدیریت کارهای تیمی کوچک که پیچیدگی را کم می‌کند و همکاری روشن و قابل‌پیگیری می‌سازد.", audience: "تیم‌های ۳ تا ۲۰ نفره، کسب‌وکارهای نوپا و مدیرانی که ابزار ساده و فارسی می‌خواهند.", traits: "شفاف، هوشمند، دوستانه و قابل‌اعتماد", deliverables: "لوگو و آیکون اپ، پالت دسترس‌پذیر، تایپوگرافی رابط، تصویرسازی محصول و قالب ارائه" },
]

type Board = { title: string; note: string; colors: string[]; images: string[]; imagePositions: { x: number; y: number }[]; colorPositions: { x: number; y: number }[] }
const boardKey = "fad-visual-identity-moodboard-v1"
const ideaKey = "fad-visual-identity-logo-ideas-v1"
const defaultBoard: Board = { title: "Moodboard پروژهٔ من", note: "حس، مخاطب و دلیل انتخاب این مسیر بصری را بنویس…", colors: ["#36594A", "#D6AD58"], images: [], imagePositions: [], colorPositions: [{ x: 4, y: 75 }, { x: 22, y: 75 }] }

function toRgb(hex: string) {
  const safe = hex.replace("#", "")
  const value = Number.parseInt(safe.length === 3 ? safe.split("").map((part) => part + part).join("") : safe, 16)
  return `rgb(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255})`
}
function harmony(hex: string) {
  const value = Number.parseInt(hex.replace("#", ""), 16)
  const r = value >> 16, g = (value >> 8) & 255, b = value & 255
  const max = Math.max(r, g, b) / 255, min = Math.min(r, g, b) / 255
  const delta = max - min
  let h = 0
  if (delta) h = max === r / 255 ? 60 * (((g - b) / 255 / delta) % 6) : max === g / 255 ? 60 * ((b - r) / 255 / delta + 2) : 60 * ((r - g) / 255 / delta + 4)
  if (h < 0) h += 360
  const l = (max + min) / 2, s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1))
  return [0, 30, -30, 180, 120, 240].map((shift) => {
    const hue = ((h + shift + 360) % 360) / 360
    const channel = (n: number) => {
      const k = (n + hue * 12) % 12
      const a = s * Math.min(l, 1 - l)
      return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))))
    }
    return `#${[channel(0), channel(8), channel(4)].map((c) => c.toString(16).padStart(2, "0")).join("").toUpperCase()}`
  })
}
async function makeThumbnail(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("فقط فایل تصویری را انتخاب کن.")
  const data = await new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = () => reject(new Error("خواندن تصویر ناموفق بود.")); reader.readAsDataURL(file) })
  return new Promise((resolve, reject) => {
    const image = new Image(); image.onload = () => { const scale = Math.min(1, 1000 / image.width, 800 / image.height); const canvas = document.createElement("canvas"); canvas.width = Math.round(image.width * scale); canvas.height = Math.round(image.height * scale); canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height); resolve(canvas.toDataURL("image/jpeg", .78)) }; image.onerror = () => reject(new Error("تصویر قابل‌خواندن نیست.")); image.src = data
  })
}

export default function BrandTools() {
  const [tool, setTool] = useState<"palette" | "moodboard" | "logo">("palette")
  const [base, setBase] = useState("#36594A")
  const [message, setMessage] = useState("")
  const [board, setBoard] = useState<Board>(defaultBoard)
  const [project, setProject] = useState(0)
  const [ideas, setIdeas] = useState<string[]>(practiceProjects.map(() => ""))
  const colors = harmony(base)

  useEffect(() => {
    try { const raw = localStorage.getItem(boardKey); if (raw) { const saved = JSON.parse(raw) as Partial<Board>; setBoard({ ...defaultBoard, ...saved, imagePositions: saved.imagePositions ?? (saved.images ?? []).map((_, index) => ({ x: 4 + index % 3 * 31, y: 5 + Math.floor(index / 3) * 28 })), colorPositions: saved.colorPositions ?? (saved.colors ?? defaultBoard.colors).map((_, index) => ({ x: 4 + index * 18, y: 75 })) }) } } catch { /* Keep the editable defaults when storage is unavailable. */ }
    try { const raw = JSON.parse(localStorage.getItem(ideaKey) || "[]") as unknown; if (Array.isArray(raw)) setIdeas(practiceProjects.map((_, index) => typeof raw[index] === "string" ? raw[index] as string : "")) } catch { /* Keep empty idea notes. */ }
  }, [])

  async function copy(value: string) {
    try { await navigator.clipboard.writeText(value); setMessage(`کد ${value} کپی شد.`) }
    catch { const input = document.createElement("textarea"); input.value = value; document.body.append(input); input.select(); const copied = document.execCommand("copy"); input.remove(); setMessage(copied ? `کد ${value} کپی شد.` : "کپی خودکار در این مرورگر در دسترس نیست؛ کد را انتخاب و کپی کن.") }
  }
  async function addImages(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files || []).slice(0, Math.max(0, 8 - board.images.length))
    try { const images = await Promise.all(selected.map(makeThumbnail)); setBoard((old) => ({ ...old, images: [...old.images, ...images], imagePositions: [...old.imagePositions, ...images.map((_, offset) => { const index = old.images.length + offset; return { x: 4 + index % 3 * 31, y: 5 + Math.floor(index / 3) * 28 } })] })); setMessage(`${images.length} تصویر به مودبورد اضافه شد؛ برای چیدمان، هر عنصر را بکش.`) }
    catch (error) { setMessage(error instanceof Error ? error.message : "افزودن تصویر ناموفق بود.") }
    event.target.value = ""
  }
  function saveBoard() {
    try { localStorage.setItem(boardKey, JSON.stringify(board)); setMessage("مودبورد در همین مرورگر ذخیره شد.") }
    catch { setMessage("حافظهٔ مرورگر پر شده؛ چند تصویر را حذف و دوباره ذخیره کن.") }
  }
  function moveImage(index: number, direction: -1 | 1) {
    const destination = index + direction
    if (destination < 0 || destination >= board.images.length) return
    const images = [...board.images]; [images[index], images[destination]] = [images[destination], images[index]]
    const imagePositions = [...board.imagePositions]; [imagePositions[index], imagePositions[destination]] = [imagePositions[destination], imagePositions[index]]
    setBoard((old) => ({ ...old, images, imagePositions }))
  }
  function placeBoardItem(event: PointerEvent<HTMLElement>, group: "imagePositions" | "colorPositions", index: number) {
    if (event.target instanceof HTMLElement && event.target.closest("figcaption")) return
    const canvas = event.currentTarget.parentElement?.getBoundingClientRect()
    if (!canvas) return
    const item = event.currentTarget.getBoundingClientRect()
    const maxX = 100 - (item.width / canvas.width) * 100
    const maxY = 100 - (item.height / canvas.height) * 100
    const x = Math.max(0, Math.min(maxX, ((event.clientX - canvas.left - item.width / 2) / canvas.width) * 100))
    const y = Math.max(0, Math.min(maxY, ((event.clientY - canvas.top - item.height / 2) / canvas.height) * 100))
    setBoard((old) => {
      const positions = [...old[group]]
      positions[index] = { x, y }
      return { ...old, [group]: positions }
    })
  }
  function saveIdea() {
    try { localStorage.setItem(ideaKey, JSON.stringify(ideas)); setMessage("ایدهٔ طراحی لوگو ذخیره شد.") }
    catch { setMessage("ذخیرهٔ ایده در مرورگر ممکن نشد.") }
  }

  return <section className="brand-tools-section"><div className="brand-path-heading"><div><span>کارگاه تعاملی</span><h2>ابزارها را همین‌جا امتحان کن</h2></div><small>پالت، مودبورد و ایده‌ها در مرورگر خودت ذخیره می‌شوند.</small></div><div className="brand-tool-tabs" role="tablist" aria-label="ابزارهای طراحی هویت بصری">
    <button role="tab" aria-selected={tool === "palette"} className={tool === "palette" ? "active" : ""} onClick={() => setTool("palette")}>ساخت پالت رنگ</button><button role="tab" aria-selected={tool === "moodboard"} className={tool === "moodboard" ? "active" : ""} onClick={() => setTool("moodboard")}>ساخت Moodboard</button><button role="tab" aria-selected={tool === "logo"} className={tool === "logo" ? "active" : ""} onClick={() => setTool("logo")}>تمرین ایدهٔ لوگو</button>
  </div>
  {tool === "palette" && <div className="brand-tool-panel"><div className="brand-tool-copy"><span>۱ · رنگ پایه را انتخاب کن</span><h3>پالت هماهنگ برندت را بساز</h3><p>رنگ اصلی را انتخاب کن؛ ابزار، رنگ‌های مشابه، مکمل و سه‌گانه را بر اساس چرخهٔ رنگ پیشنهاد می‌دهد. هر کد HEX یا RGB را با یک کلیک کپی کن.</p><label className="brand-color-input">رنگ اصلی <input type="color" value={base} onChange={(event) => setBase(event.target.value.toUpperCase())}/><code>{base}</code></label></div><div className="brand-palette-grid">{colors.map((color, index) => <article key={`${base}-${index}`} className="brand-color-card"><div style={{ background: color }}><span>{["اصلی", "مشابه", "مشابه", "مکمل", "سه‌گانه", "سه‌گانه"][index]}</span></div><b>{color}</b><small>{toRgb(color)}</small><button onClick={() => copy(color)}>کپی HEX</button><button onClick={() => copy(toRgb(color))}>کپی RGB</button></article>)}</div></div>}
  {tool === "moodboard" && <div className="brand-tool-panel moodboard-panel"><div className="moodboard-controls"><label>نام مودبورد<input value={board.title} onChange={(event) => setBoard((old) => ({ ...old, title: event.target.value }))}/></label><label>توضیحات و جهت بصری<textarea rows={4} value={board.note} onChange={(event) => setBoard((old) => ({ ...old, note: event.target.value }))}/></label><div className="moodboard-color-control"><span>رنگ‌های این مسیر</span>{board.colors.map((color, index) => <span key={`${index}-${color}`} className="moodboard-color-chip"><input type="color" value={color} aria-label={`رنگ مودبورد ${index + 1}`} onChange={(event) => setBoard((old) => ({ ...old, colors: old.colors.map((item, itemIndex) => itemIndex === index ? event.target.value : item) }))}/><button aria-label="حذف رنگ" onClick={() => setBoard((old) => ({ ...old, colors: old.colors.filter((_, itemIndex) => itemIndex !== index), colorPositions: old.colorPositions.filter((_, itemIndex) => itemIndex !== index) }))}>×</button></span>)}<button className="moodboard-add-color" onClick={() => setBoard((old) => ({ ...old, colors: [...old.colors, "#B6C7B2"], colorPositions: [...old.colorPositions, { x: 4 + old.colors.length % 5 * 18, y: 75 + Math.floor(old.colors.length / 5) * 12 }] }))} disabled={board.colors.length >= 8}>+ رنگ</button></div><label className="moodboard-upload">افزودن تصویر <input type="file" accept="image/*" multiple onChange={addImages} disabled={board.images.length >= 8}/><small>تا ۸ تصویر؛ تصویرها برای ذخیره کم‌حجم می‌شوند.</small></label><button className="brand-tool-primary" onClick={saveBoard}>ذخیرهٔ مودبورد</button><small>برای چیدمان آزاد، هر تصویر یا نمونه‌رنگ را با ماوس یا لمس بکش و سپس ذخیره کن.</small></div><div className="moodboard-canvas"><header><b>{board.title || "مودبورد جدید"}</b><span>مسیر بصری · ۰۱</span></header><div className="moodboard-layout">{board.images.map((image, index) => <figure key={`${image.slice(-24)}-${index}`} style={{ left: `${board.imagePositions[index]?.x ?? 4 + index % 3 * 31}%`, top: `${board.imagePositions[index]?.y ?? 5 + Math.floor(index / 3) * 28}%` }} onPointerDown={(event) => { if (!(event.target instanceof HTMLElement) || !event.target.closest("figcaption")) event.currentTarget.setPointerCapture(event.pointerId) }} onPointerMove={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) placeBoardItem(event, "imagePositions", index) }} onPointerUp={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId) }}><img src={image} alt={`تصویر ${index + 1} مودبورد`}/><figcaption><button onClick={() => moveImage(index, -1)} disabled={index === 0}>←</button><button onClick={() => moveImage(index, 1)} disabled={index === board.images.length - 1}>→</button><button onClick={() => setBoard((old) => ({ ...old, images: old.images.filter((_, imageIndex) => imageIndex !== index), imagePositions: old.imagePositions.filter((_, imageIndex) => imageIndex !== index) }))}>حذف</button></figcaption></figure>)}{board.colors.map((color, index) => <div className="moodboard-swatch" key={`swatch-${index}`} style={{ background: color, left: `${board.colorPositions[index]?.x ?? 4 + index * 18}%`, top: `${board.colorPositions[index]?.y ?? 75}%` }} onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)} onPointerMove={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) placeBoardItem(event, "colorPositions", index) }} onPointerUp={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId) }}><span>{color.toUpperCase()}</span></div>)}{board.images.length === 0 && <div className="moodboard-empty">تصویر اضافه کن یا پالت رنگ را تنظیم کن؛ عناصر این صفحه را می‌توانی آزادانه جابه‌جا کنی.</div>}</div><p>{board.note}</p></div></div>}
  {tool === "logo" && <div className="brand-tool-panel logo-practice-panel"><div className="logo-scenario"><span>سناریوی تمرین</span><select value={project} onChange={(event) => setProject(Number(event.target.value))}>{practiceProjects.map((item, index) => <option key={item.name} value={index}>{item.name} · {item.type}</option>)}</select><h3>{practiceProjects[project].name}</h3><p>{practiceProjects[project].brief}</p><dl><dt>مخاطب هدف</dt><dd>{practiceProjects[project].audience}</dd><dt>ویژگی‌های برند</dt><dd>{practiceProjects[project].traits}</dd></dl></div><div className="logo-idea"><label>ایده و توضیحات طراحی<textarea rows={8} value={ideas[project]} onChange={(event) => setIdeas((old) => old.map((idea, index) => index === project ? event.target.value : idea))} placeholder="ایدهٔ نشانه، استعاره، فرم، دلیل انتخاب و نسخه‌های کاربردی را بنویس…"/></label><div className="logo-sketch-preview"><div className="brand-symbol"><i/><b>{practiceProjects[project].name.slice(0, 1)}</b></div><span>پیش‌نمایش نوشتاری ایدهٔ لوگو<br/><small>برای تست نسبت نشانه و نام؛ جایگزین فایل طراحی نهایی نیست.</small></span></div><button className="brand-tool-primary" onClick={saveIdea}>ذخیرهٔ ایده</button></div></div>}
  {message && <p className="brand-tool-message" role="status">{message}</p>}
  </section>
}
