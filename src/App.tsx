import { useState, type ReactNode } from "react"
import Foundations from "./Foundations"
import SoftwareCourses from "./SoftwareCourses"
import BrandAcademy from "./BrandAcademy"
import AdvertisingAcademy from "./AdvertisingAcademy"
import AIDesignAcademy from "./AIDesignAcademy"

type Page = "landing" | "dashboard" | "academies" | "academy" | "foundations" | "software" | "identity" | "advertising" | "course" | "lesson" | "ai" | "ai-academy" | "portfolio" | "pricing" | "auth" | "profile" | "system"

type IconName = "home" | "grid" | "route" | "spark" | "briefcase" | "award" | "play" | "arrow" | "check" | "clock" | "book" | "user" | "search" | "bell" | "logout" | "lock" | "upload" | "send" | "crown" | "menu" | "close" | "chevron" | "heart" | "calendar" | "download"

const icons: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="19" r="3" />
      <circle cx="18" cy="5" r="3" />
      <path d="M6 16V8a3 3 0 0 1 3-3h6" />
      <path d="m15 16 3 3 3-3" />
    </>
  ),
  spark: (
    <>
      <path d="m12 3-1.2 4.1a5.4 5.4 0 0 1-3.7 3.7L3 12l4.1 1.2a5.4 5.4 0 0 1 3.7 3.7L12 21l1.2-4.1a5.4 5.4 0 0 1 3.7-3.7L21 12l-4.1-1.2a5.4 5.4 0 0 1-3.7-3.7Z" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="3" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18" />
      <path d="M10 12v2h4v-2" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="8" r="5" />
      <path d="m8.5 12-1 9 4.5-2 4.5 2-1-9" />
    </>
  ),
  play: <path d="m9 7 8 5-8 5Z" />,
  arrow: (
    <>
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </>
  ),
  check: <path d="m20 6-11 11-5-5" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  book: (
    <>
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5Z" />
      <path d="M4 4.5v17" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  logout: (
    <>
      <path d="M10 17l5-5-5-5" />
      <path d="M15 12H3" />
      <path d="M15 4h5v16h-5" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="3" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  upload: (
    <>
      <path d="M12 16V3" />
      <path d="m7 8 5-5 5 5" />
      <path d="M5 14H3v7h18v-7h-2" />
    </>
  ),
  send: (
    <>
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </>
  ),
  crown: (
    <>
      <path d="m3 6 4 4 5-7 5 7 4-4-2 13H5Z" />
      <path d="M5 22h14" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12M18 6 6 18" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8Z" />
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v13" />
      <path d="m7 11 5 5 5-5" />
      <path d="M5 21h14" />
    </>
  ),
}

function Icon({ name, size = 20 }: { name: IconName size?: number }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  )
}

const academies = [
  {
    id: "01",
    title: "مبانی طراحی گرافیک",
    desc: "از ترکیب‌بندی و رنگ تا تایپوگرافی",
    courses: 8,
    hours: 14,
    color: "violet",
    icon: "✦",
  },
  {
    id: "02",
    title: "نرم‌افزارهای طراحی",
    desc: "فتوشاپ و ایلاستریتور از پایه",
    courses: 12,
    hours: 26,
    color: "blue",
    icon: "⌘",
  },
  {
    id: "03",
    title: "هویت بصری",
    desc: "طراحی لوگو و سیستم برند حرفه‌ای",
    courses: 7,
    hours: 18,
    color: "orange",
    icon: "◈",
  },
  {
    id: "04",
    title: "طراحی تبلیغاتی",
    desc: "کمپین و محتوای شبکه‌های اجتماعی",
    courses: 9,
    hours: 20,
    color: "pink",
    icon: "◎",
  },
  {
    id: "05",
    title: "هوش مصنوعی در طراحی",
    desc: "ایده‌پردازی و ساخت تصویر با AI",
    courses: 6,
    hours: 11,
    color: "teal",
    icon: "✣",
  },
  {
    id: "06",
    title: "ورود به بازار کار",
    desc: "ساخت پورتفولیو، قیمت‌گذاری و درآمد",
    courses: 5,
    hours: 9,
    color: "yellow",
    icon: "↗",
  },
]

const courseItems = [
  {
    title: "مبانی ترکیب‌بندی در طراحی",
    meta: "۱۲ درس · ۲ ساعت و ۴۰ دقیقه",
    progress: 68,
    color: "violet",
    art: "composition",
  },
  {
    title: "جادوی رنگ‌ها",
    meta: "۹ درس · ۱ ساعت و ۵۰ دقیقه",
    progress: 34,
    color: "orange",
    art: "color",
  },
  {
    title: "تایپوگرافی برای طراحان",
    meta: "۱۴ درس · ۳ ساعت و ۱۰ دقیقه",
    progress: 0,
    color: "blue",
    art: "type",
  },
]

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`logo ${dark ? "logo-dark" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <span className="logo-mark">
        <i />
        <i />
        <i />
      </span>
      <span className="logo-copy">
        <strong>FAD</strong>
        <small>آموزش طراحی</small>
      </span>
    </div>
  )
}

function Button({
  children,
  variant = "primary",
  icon,
  onClick,
  wide = false,
  type = "button",
}: {
  children: ReactNode
  variant?: "primary" | "secondary" | "ghost" | "dark"
  icon?: IconName
  onClick?: () => void
  wide?: boolean
  type?: "button" | "submit"
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${wide ? "btn-wide" : ""}`}
      onClick={onClick}
    >
      {children}
      {icon && <Icon name={icon} size={18} />}
    </button>
  )
}

function Progress({ value, label }: { value: number label?: boolean }) {
  return (
    <div className="progress-wrap">
      {label && (
        <div className="progress-label">
          <span>پیشرفت دوره</span>
          <b>{value}٪</b>
        </div>
      )}
      <div className="progress">
        <span style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

function Level({
  children = "مقدماتی",
  tone = "green",
}: {
  children?: ReactNode
  tone?: string
}) {
  return <span className={`level level-${tone}`}>{children}</span>
}

function MarketingHeader({ go }: { go: (page: Page) => void }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="marketing-header">
      <Logo />
      <nav className={open ? "open" : ""}>
        <button
          onClick={() => {
            go("landing")
            setOpen(false)
          }}
        >
          خانه
        </button>
        <button
          onClick={() => {
            go("academies")
            setOpen(false)
          }}
        >
          آکادمی‌ها
        </button>
        <button
          onClick={() => {
            go("pricing")
            setOpen(false)
          }}
        >
          اشتراک‌ها
        </button>
        <button
          onClick={() => {
            go("portfolio")
            setOpen(false)
          }}
        >
          نمونه‌کار هنرجوها
        </button>
        <button onClick={() => { go("software"); setOpen(false) }}>نرم‌افزارها</button>
        <button
          onClick={() => {
            go("ai")
            setOpen(false)
          }}
        >
          دستیار هوشمند <span className="new-pill">جدید</span>
        </button>
      </nav>
      <div className="header-actions">
        <button className="login-link" onClick={() => go("auth")}>
          ورود
        </button>
        <Button onClick={() => go("auth")}>شروع رایگان</Button>
      </div>
      <button
        className="menu-button"
        aria-label="منو"
        onClick={() => setOpen(!open)}
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
    </header>
  )
}

function Landing({ go }: { go: (page: Page) => void }) {
  return (
    <div className="landing">
      <MarketingHeader go={go} />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">
              <i /> یادگیری طراحی، متفاوت از همیشه
            </span>
            <h1>
              از ایده تا <em>طراحی،</em>
              <br />
              ساده و هوشمندانه!
            </h1>
            <p>
              با مسیرهای کوتاه و پروژه‌محور، مهارت طراحی را یاد بگیر، نمونه‌کار
              بساز و با کمک هوش مصنوعی وارد بازار کار شو.
            </p>
            <div className="hero-actions">
              <Button onClick={() => go("auth")} icon="arrow">
                رایگان شروع کن
              </Button>
              <button className="watch-button" onClick={() => go("course")}>
                <span>
                  <Icon name="play" size={17} />
                </span>{" "}
                معرفی FAD در ۹۰ ثانیه
              </button>
            </div>
            <div className="social-proof">
              <div className="avatars">
                <span>آ</span>
                <span>م</span>
                <span>س</span>
                <span>ن</span>
              </div>
              <div>
                <b>+۸,۴۰۰ هنرجوی خلاق</b>
                <small>میانگین رضایت ۴.۹ از ۵</small>
              </div>
            </div>
          </div>
          <div className="hero-art" aria-label="پیش‌نمایش محیط آموزش">
            <div className="hero-blob" />
            <div className="mini-card floating-card">
              <span className="mini-icon">
                <Icon name="spark" />
              </span>
              <div>
                <small>دستیار FAD</small>
                <b>ایده‌ات را حرفه‌ای کن!</b>
              </div>
            </div>
            <div className="app-preview">
              <div className="preview-top">
                <span />
                <span />
                <span />
                <b>FAD Studio</b>
              </div>
              <div className="preview-body">
                <div className="preview-side">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="canvas">
                  <div className="canvas-toolbar">
                    <span>پروژه اول من</span>
                    <b>ذخیره شد</b>
                  </div>
                  <div className="poster">
                    <span className="poster-star">✦</span>
                    <strong>
                      CREATE
                      <br />
                      YOUR
                      <br />
                      <i>MAGIC</i>
                    </strong>
                    <small>Graphic design starts here</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="mini-card progress-float">
              <div className="ring">
                <b>۷۸٪</b>
              </div>
              <div>
                <small>پیشرفت این هفته</small>
                <b>عالی پیش می‌ری آوا!</b>
              </div>
            </div>
            <div className="scribble">↝</div>
          </div>
        </section>

        <section className="trust-row">
          <span>یادگیری با ابزارهای روز دنیا</span>
          <b>Photoshop</b>
          <b>Illustrator</b>
          <b>Figma</b>
          <b>midjourney</b>
          <b>Canva</b>
        </section>

        <div className="software-entry"><span>Photoshop و Illustrator را از پایه تا اجرای پروژه یاد بگیر.</span><Button variant="secondary" onClick={() => go("software")} icon="arrow">ورود به دوره‌های نرم‌افزاری</Button></div>

        <section className="section academies-preview">
          <div className="section-heading">
            <div>
              <span className="eyebrow">مسیر مناسب تو</span>
              <h2>
                هر مهارتی، یک <em>آکادمی</em>
              </h2>
            </div>
            <p>
              از اولین خط تا اولین درآمد؛ آکادمی‌های FAD قدم‌به‌قدم کنار تو هستند.
            </p>
          </div>
          <div className="academy-grid">
            {academies.map((a) => (
              <button
                className={`academy-card academy-${a.color}`}
                key={a.id}
                onClick={() => go(a.id === "01" ? "foundations" : a.id === "02" ? "software" : a.id === "03" ? "identity" : a.id === "04" ? "advertising" : a.id === "05" ? "ai-academy" : "academy")}
              >
                <span className="academy-number">{a.id}</span>
                <span className="academy-icon">{a.icon}</span>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
                <span className="academy-meta">
                  {a.courses} دوره · {a.hours} ساعت آموزش{" "}
                  <Icon name="arrow" size={17} />
                </span>
              </button>
            ))}
          </div>
          <Button
            variant="secondary"
            onClick={() => go("academies")}
            icon="arrow"
          >
            مشاهده همه آکادمی‌ها
          </Button>
        </section>

        <section className="method section">
          <div className="method-copy">
            <span className="eyebrow light">متد اختصاصی FAD</span>
            <h2>
              فقط تماشا نکن؛
              <br />
              <em>طراحی کن!</em>
            </h2>
            <p>
              هر درس کوتاه، یک تمرین واقعی و بازخورد دقیق دارد. این‌جا مهارت را
              با انجام دادن می‌سازی.
            </p>
            <div className="method-steps">
              <div>
                <span>۱</span>
                <b>یاد بگیر</b>
                <small>ویدئوهای کوتاه و کاربردی</small>
              </div>
              <div>
                <span>۲</span>
                <b>بساز</b>
                <small>تمرین با سناریوی واقعی</small>
              </div>
              <div>
                <span>۳</span>
                <b>بازخورد بگیر</b>
                <small>از مربی و دستیار هوشمند</small>
              </div>
            </div>
          </div>
          <div className="project-showcase">
            <div className="project-note">
              پروژه هنرجو <span>♥ ۲۴۸</span>
            </div>
            <div className="project-art">
              <span>bold.</span>
              <b>
                BE
                <br />
                BRAVE
              </b>
              <i />
            </div>
            <div className="project-author">
              <span className="avatar">ر</span>
              <div>
                <b>ریحانه نادری</b>
                <small>آکادمی هویت بصری</small>
              </div>
              <Level>پروژه برتر</Level>
            </div>
          </div>
        </section>

        <section className="cta-band">
          <span className="cta-shape one" />
          <span className="cta-shape two" />
          <div>
            <span className="eyebrow light">اولین قدم، همین امروز</span>
            <h2>
              آماده‌ای ایده‌هات رو
              <br />
              به تصویر بکشی؟
            </h2>
            <p>ثبت‌نام رایگان است؛ اولین دوره را همین حالا شروع کن.</p>
          </div>
          <Button variant="dark" onClick={() => go("auth")} icon="arrow">
            ساخت حساب رایگان
          </Button>
        </section>
      </main>
      <footer>
        <Logo dark />
        <p>بخشی از دنیای نوین · آموزش مهارت برای دنیای فردا</p>
        <button onClick={() => go("system")}>Design System</button>
        <span>© ۱۴۰۳ DonyayeNovin.com</span>
      </footer>
    </div>
  )
}

const sideItems: { page: Page icon: IconName label: string }[] = [
  { page: "dashboard", icon: "home", label: "خانه من" },
  { page: "academies", icon: "grid", label: "آکادمی‌ها" },
  { page: "academy", icon: "route", label: "مسیر یادگیری" },
  { page: "ai", icon: "spark", label: "دستیار هوشمند" },
  { page: "portfolio", icon: "briefcase", label: "پورتفولیو" },
  { page: "pricing", icon: "crown", label: "اشتراک من" },
]

function Sidebar({ page, go }: { page: Page go: (p: Page) => void }) {
  return (
    <aside className="sidebar">
      <Logo dark />
      <nav>
        <span className="nav-caption">فضای یادگیری</span>
        {sideItems.map((item) => (
          <button
            key={item.page}
            className={page === item.page ? "active" : ""}
            onClick={() => go(item.page)}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
            {item.page === "ai" && <i className="nav-badge">AI</i>}
          </button>
        ))}
        <button className={page === "software" ? "active" : ""} onClick={() => go("software")}><Icon name="grid" /><span>نرم‌افزارها</span></button>
      </nav>
      <div className="sidebar-upgrade">
        <span>
          <Icon name="crown" />
        </span>
        <b>
          با FAD Plus
          <br />
          سریع‌تر پیشرفت کن
        </b>
        <button onClick={() => go("pricing")}>مشاهده امکانات</button>
      </div>
      <div className="side-profile" onClick={() => go("profile")}>
        <span className="avatar avatar-photo">آ</span>
        <div>
          <b>آوا کریمی</b>
          <small>هنرجوی سطح ۴</small>
        </div>
        <Icon name="chevron" size={17} />
      </div>
    </aside>
  )
}

function AppHeader({ title, go }: { title: string go: (p: Page) => void }) {
  return (
    <header className="app-header">
      <div>
        <small>سلام آوا، روزت خلاق!</small>
        <h1>{title}</h1>
      </div>
      <div className="app-actions">
        <button className="search">
          <Icon name="search" />
          <span>جست‌وجو در دوره‌ها...</span>
          <kbd>⌘ K</kbd>
        </button>
        <button className="circle-button">
          <Icon name="bell" />
          <i />
        </button>
        <button className="header-avatar" onClick={() => go("profile")}>
          آ
        </button>
      </div>
    </header>
  )
}

function Shell({
  page,
  title,
  go,
  children,
}: {
  page: Page
  title: string
  go: (p: Page) => void
  children: ReactNode
}) {
  return (
    <div className="app-shell">
      <Sidebar page={page} go={go} />
      <div className="app-main">
        <AppHeader title={title} go={go} />
        <main className="app-content">{children}</main>
      </div>
      <nav className="mobile-nav">
        {sideItems.slice(0, 5).map((item) => (
          <button
            key={item.page}
            onClick={() => go(item.page)}
            className={page === item.page ? "active" : ""}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </button>
        ))}
        <button onClick={() => go("software")} className={page === "software" ? "active" : ""}><Icon name="grid" /><span>نرم‌افزارها</span></button>
      </nav>
    </div>
  )
}

function CourseCard({
  item,
  go,
}: {
  item: typeof courseItems[number]
  go: (p: Page) => void
}) {
  return (
    <button className="course-card" onClick={() => go("course")}>
      <div className={`course-art course-art-${item.art}`}>
        <span className="play">
          <Icon name="play" />
        </span>
        {item.art === "type" ? <b>Aa</b> : <i />}
      </div>
      <div className="course-info">
        <div>
          <Level tone={item.progress ? "green" : "gray"}>
            {item.progress ? "در حال یادگیری" : "شروع نشده"}
          </Level>
          <span className="more">•••</span>
        </div>
        <h3>{item.title}</h3>
        <p>{item.meta}</p>
        <Progress value={item.progress} />
        <small>
          {item.progress ? `${item.progress}٪ تکمیل شده` : "آماده شروع"}
        </small>
      </div>
    </button>
  )
}

function Dashboard({ go }: { go: (p: Page) => void }) {
  return (
    <Shell page="dashboard" title="خانه من" go={go}>
      <section className="welcome-card">
        <div>
          <span className="eyebrow light">ادامه مسیرت</span>
          <h2>
            هر طراحی، یک قدم
            <br />
            به رویاهات نزدیک‌تر!
          </h2>
          <p>
            این هفته ۳ درس تموم کردی. فقط ۲ درس تا نشان «پرتلاش» فاصله داری.
          </p>
          <Button variant="dark" onClick={() => go("lesson")} icon="play">
            ادامه یادگیری
          </Button>
        </div>
        <div className="welcome-visual">
          <div className="visual-card">
            <small>درس بعدی</small>
            <b>قانون یک‌سوم در ترکیب‌بندی</b>
            <span>۸ دقیقه</span>
          </div>
          <span className="big-type">Aa</span>
          <i className="orb orb-one" />
          <i className="orb orb-two" />
        </div>
      </section>
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon violet">
            <Icon name="clock" />
          </span>
          <div>
            <b>۱۲.۵ ساعت</b>
            <small>زمان یادگیری</small>
          </div>
          <em>+۱۸٪ این هفته</em>
        </div>
        <div className="stat-card">
          <span className="stat-icon orange">
            <Icon name="book" />
          </span>
          <div>
            <b>۲۴ درس</b>
            <small>درس تکمیل‌شده</small>
          </div>
          <em>۳ درس جدید</em>
        </div>
        <div className="stat-card">
          <span className="stat-icon teal">
            <Icon name="briefcase" />
          </span>
          <div>
            <b>۶ پروژه</b>
            <small>نمونه‌کار ساخته‌شده</small>
          </div>
          <em>۲ پروژه برتر</em>
        </div>
        <div className="stat-card">
          <span className="stat-icon yellow">
            <Icon name="award" />
          </span>
          <div>
            <b>۳ نشان</b>
            <small>دستاوردهای من</small>
          </div>
          <button onClick={() => go("profile")}>مشاهده</button>
        </div>
      </div>
      <section className="content-section">
        <div className="content-title">
          <div>
            <h2>دوره‌های فعال من</h2>
            <p>از همان‌جایی که بودی ادامه بده.</p>
          </div>
          <button onClick={() => go("academies")}>
            مشاهده همه <Icon name="arrow" size={16} />
          </button>
        </div>
        <div className="course-grid">
          {courseItems.map((item) => (
            <CourseCard key={item.title} item={item} go={go} />
          ))}
        </div>
      </section>
      <div className="dashboard-bottom">
        <section className="path-card">
          <div className="content-title">
            <div>
              <h2>مسیر این هفته</h2>
              <p>هدف هفتگی: ۵ درس</p>
            </div>
            <b className="streak">۴ روز پیوسته</b>
          </div>
          <div className="week-row">
            {["ش", "ی", "د", "س", "چ", "پ", "ج"].map((d, i) => (
              <div key={d} className={i < 4 ? "done" : i === 4 ? "today" : ""}>
                <span>{d}</span>
                <b>{i < 4 ? <Icon name="check" size={15} /> : i + 12}</b>
              </div>
            ))}
          </div>
        </section>
        <section className="certificate-card">
          <span className="stat-icon blue">
            <Icon name="award" />
          </span>
          <div>
            <small>نزدیک‌ترین گواهی</small>
            <h3>مبانی طراحی گرافیک</h3>
            <Progress value={76} />
          </div>
          <button onClick={() => go("academy")}>
            <Icon name="arrow" />
          </button>
        </section>
      </div>
    </Shell>
  )
}

function Academies({ go }: { go: (p: Page) => void }) {
  return (
    <Shell page="academies" title="آکادمی‌ها" go={go}>
      <section className="page-intro">
        <div>
          <span className="eyebrow">مسیرهای یادگیری FAD</span>
          <h2>مهارتی که می‌خواهی را انتخاب کن</h2>
          <p>
            هر آکادمی یک مسیر کامل و پروژه‌محور از پایه تا ورود به بازار کار است.
          </p>
        </div>
        <div className="intro-count">
          <b>۴۷</b>
          <span>دوره کاربردی</span>
        </div>
      </section>
      <div className="filters">
        <button className="active">همه آکادمی‌ها</button>
        <button>مناسب شروع</button>
        <button>محبوب‌ترین</button>
        <button>جدیدترین</button>
      </div>
      <div className="academy-list">
        {academies.map((a, i) => (
          <button
            className={`academy-wide academy-${a.color}`}
            key={a.id}
            onClick={() => go(a.id === "01" ? "foundations" : a.id === "02" ? "software" : a.id === "03" ? "identity" : a.id === "04" ? "advertising" : a.id === "05" ? "ai-academy" : "academy")}
          >
            <span className="academy-icon">{a.icon}</span>
            <div>
              <span className="academy-number">آکادمی {a.id}</span>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
              <div className="tag-row">
                <Level>{i < 2 ? "مناسب شروع" : "متوسط"}</Level>
                <span>
                  <Icon name="book" size={15} />
                  {a.courses} دوره
                </span>
                <span>
                  <Icon name="clock" size={15} />
                  {a.hours} ساعت
                </span>
              </div>
            </div>
            <span className="go-circle">
              <Icon name="arrow" />
            </span>
          </button>
        ))}
      </div>
    </Shell>
  )
}

const modules = [
  {
    n: "۰۱",
    title: "چشم طراح",
    desc: "دیدن، تحلیل و پیدا کردن ایده",
    lessons: "۴ درس · ۳۵ دقیقه",
    done: true,
  },
  {
    n: "۰۲",
    title: "اصول ترکیب‌بندی",
    desc: "تعادل، ریتم، کنتراست و فضای منفی",
    lessons: "۱۲ درس · ۲:۴۰ ساعت",
    active: true,
  },
  {
    n: "۰۳",
    title: "دنیای رنگ‌ها",
    desc: "چرخه رنگ، هارمونی و روانشناسی",
    lessons: "۹ درس · ۱:۵۰ ساعت",
  },
  {
    n: "۰۴",
    title: "تایپوگرافی کاربردی",
    desc: "انتخاب و ترکیب فونت در پروژه واقعی",
    lessons: "۱۴ درس · ۳:۱۰ ساعت",
  },
  {
    n: "۰۵",
    title: "پروژه نهایی",
    desc: "طراحی پوستر یک رویداد فرهنگی",
    lessons: "پروژه · گواهی پایان",
    locked: true,
  },
]

function Academy({ go }: { go: (p: Page) => void }) {
  return (
    <Shell page="academy" title="مسیر یادگیری" go={go}>
      <section className="academy-hero">
        <div className="academy-hero-copy">
          <button className="back-link" onClick={() => go("academies")}>
            <Icon name="arrow" size={16} /> همه آکادمی‌ها
          </button>
          <span className="eyebrow light">آکادمی ۰۱</span>
          <h2>مبانی طراحی گرافیک</h2>
          <p>
            یاد بگیر مثل یک طراح ببینی، فکر کنی و ایده‌هایت را با اصول درست به
            تصویر بکشی.
          </p>
          <div className="hero-tags">
            <span>
              <Icon name="book" />۸ دوره
            </span>
            <span>
              <Icon name="clock" />
              ۱۴ ساعت
            </span>
            <span>
              <Icon name="briefcase" />۵ پروژه
            </span>
          </div>
        </div>
        <div className="academy-progress">
          <div className="ring large">
            <b>۳۸٪</b>
            <small>پیشرفت کل</small>
          </div>
          <p>۱۰ از ۲۶ درس تکمیل شده</p>
          <Progress value={38} />
        </div>
      </section>
      <div className="learning-layout">
        <section className="module-list">
          <div className="content-title">
            <div>
              <h2>نقشه راه تو</h2>
              <p>گام‌به‌گام جلو برو و پروژه بساز.</p>
            </div>
            <Level tone="violet">سطح مقدماتی</Level>
          </div>
          {modules.map((m) => (
            <button
              className={`module ${m.active ? "active" : ""} ${
                m.locked ? "locked" : ""
              }`}
              key={m.n}
              onClick={() => !m.locked && go("course")}
            >
              <span className="module-number">
                {m.done ? (
                  <Icon name="check" />
                ) : m.locked ? (
                  <Icon name="lock" />
                ) : (
                  m.n
                )}
              </span>
              <div>
                <small>مرحله {m.n}</small>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
                <span>{m.lessons}</span>
              </div>
              {m.active && (
                <div className="module-progress">
                  <b>۶۸٪</b>
                  <Progress value={68} />
                </div>
              )}
              <span className="go-circle">
                <Icon name={m.locked ? "lock" : "chevron"} />
              </span>
            </button>
          ))}
        </section>
        <aside className="mentor-card">
          <div className="mentor-photo">
            <span>س.م</span>
          </div>
          <small>مربی این مسیر</small>
          <h3>سارا میرزایی</h3>
          <p>طراح هویت بصری و مدرس طراحی با ۹ سال تجربه</p>
          <div>
            <span>۴.۹ امتیاز</span>
            <span>۲,۱۲۰ هنرجو</span>
          </div>
          <Button variant="secondary" wide>
            معرفی مربی
          </Button>
        </aside>
      </div>
    </Shell>
  )
}

function Course({ go }: { go: (p: Page) => void }) {
  return (
    <Shell page="academy" title="دوره من" go={go}>
      <div className="course-layout">
        <section className="course-main">
          <button className="back-link" onClick={() => go("academy")}>
            <Icon name="arrow" size={16} /> مبانی طراحی گرافیک
          </button>
          <div className="video-box" onClick={() => go("lesson")}>
            <div className="video-art">
              <span>COMPOSITION</span>
              <b>
                قانون
                <br />
                <i>یک سوم</i>
              </b>
              <div className="grid-lines" />
            </div>
            <span className="main-play">
              <Icon name="play" size={28} />
            </span>
            <span className="video-duration">۰۸:۲۴</span>
          </div>
          <div className="lesson-head">
            <div>
              <Level>فصل دوم · درس ۴</Level>
              <h2>قانون یک‌سوم در ترکیب‌بندی</h2>
              <p>
                چطور با یک شبکه ساده، نقطه تمرکز قوی‌تر و ترکیب جذاب‌تری بسازیم؟
              </p>
            </div>
            <button className="circle-button">
              <Icon name="heart" />
            </button>
          </div>
          <div className="tabs">
            <button className="active">درباره درس</button>
            <button>فایل‌های تمرین</button>
            <button>گفت‌وگو (۲۴)</button>
          </div>
          <div className="lesson-description">
            <h3>در این درس یاد می‌گیری:</h3>
            <div>
              <span>
                <Icon name="check" />
                ساخت شبکه ۳×۳ در فتوشاپ
              </span>
              <span>
                <Icon name="check" />
                پیدا کردن نقاط طلایی تصویر
              </span>
              <span>
                <Icon name="check" />
                شکستن آگاهانه قانون
              </span>
            </div>
          </div>
          <div className="next-action">
            <div>
              <span className="stat-icon orange">
                <Icon name="briefcase" />
              </span>
              <div>
                <small>تمرین این درس</small>
                <b>بازطراحی پوستر با قانون یک‌سوم</b>
              </div>
            </div>
            <Button onClick={() => go("lesson")} icon="arrow">
              شروع تمرین
            </Button>
          </div>
        </section>
        <aside className="course-syllabus">
          <div>
            <h3>سرفصل‌های دوره</h3>
            <span>۶۸٪ تکمیل</span>
          </div>
          <Progress value={68} />
          <div className="chapter">
            <b>فصل ۱ · شروع طراحی</b>
            <span>۴/۴</span>
          </div>
          {[
            "چطور مثل طراحها ببینیم؟",
            "عناصر پایه تصویر",
            "تمرین: شکار جزئیات",
          ].map((l, i) => (
            <button className="lesson-row done" key={l}>
              <span>
                <Icon name="check" />
              </span>
              <div>
                <b>{l}</b>
                <small>{6 + i * 2} دقیقه</small>
              </div>
            </button>
          ))}
          <div className="chapter">
            <b>فصل ۲ · ترکیب‌بندی</b>
            <span>۲/۵</span>
          </div>
          {[
            "تعادل بصری",
            "ریتم و تکرار",
            "قانون یک‌سوم",
            "فضای منفی",
            "تمرین پایان فصل",
          ].map((l, i) => (
            <button
              onClick={() => go("lesson")}
              className={`lesson-row ${
                i === 2 ? "active" : i < 2 ? "done" : ""
              }`}
              key={l}
            >
              <span>
                {i < 2 ? (
                  <Icon name="check" />
                ) : i === 2 ? (
                  <Icon name="play" />
                ) : (
                  <Icon name="lock" />
                )}
              </span>
              <div>
                <b>{l}</b>
                <small>{8 + i * 2} دقیقه</small>
              </div>
            </button>
          ))}
        </aside>
      </div>
    </Shell>
  )
}

function Lesson({ go }: { go: (p: Page) => void }) {
  const [uploaded, setUploaded] = useState(false)
  const [answer, setAnswer] = useState<number | null>(null)
  return (
    <Shell page="academy" title="تمرین عملی" go={go}>
      <div className="exercise-head">
        <button className="back-link" onClick={() => go("course")}>
          <Icon name="arrow" size={16} /> بازگشت به درس
        </button>
        <span>مرحله ۳ از ۴</span>
      </div>
      <div className="exercise-layout">
        <section className="exercise-card">
          <div className="exercise-title">
            <span className="stat-icon violet">
              <Icon name="briefcase" />
            </span>
            <div>
              <Level tone="violet">تمرین عملی · ۳۰ امتیاز</Level>
              <h2>پوستر را با قانون یک‌سوم بازطراحی کن</h2>
            </div>
          </div>
          <div className="brief-box">
            <h3>سناریوی پروژه</h3>
            <p>
              یک کافه محلی برای معرفی منوی تابستانی خود به یک پوستر اینستاگرامی
              نیاز دارد. با استفاده از تصاویر و متن‌های فایل تمرین، یک ترکیب‌بندی
              ۱۰۸۰×۱۳۵۰ طراحی کن.
            </p>
            <div>
              <span>
                <Icon name="check" />
                نقطه تمرکز واضح
              </span>
              <span>
                <Icon name="check" />
                تعادل میان متن و تصویر
              </span>
              <span>
                <Icon name="check" />
                استفاده از شبکه ۳×۳
              </span>
            </div>
          </div>
          <button
            className={`upload-zone ${uploaded ? "uploaded" : ""}`}
            onClick={() => setUploaded(true)}
          >
            <span>
              <Icon name={uploaded ? "check" : "upload"} size={28} />
            </span>
            <b>
              {uploaded
                ? "poster-ava-final.jpg"
                : "فایل طراحی‌ات را اینجا رها کن"}
            </b>
            <small>
              {uploaded
                ? "۲.۴ مگابایت · آماده ارسال"
                : "JPG، PNG یا PDF · حداکثر ۲۰ مگابایت"}
            </small>
          </button>
          <div className="quiz">
            <h3>یک سؤال کوتاه</h3>
            <p>بهترین محل برای عنصر اصلی در قانون یک‌سوم کجاست؟</p>
            {[
              "دقیقاً در مرکز کادر",
              "روی یکی از چهار نقطه تقاطع",
              "گوشه پایین سمت راست",
            ].map((a, i) => (
              <button
                className={answer === i ? "selected" : ""}
                onClick={() => setAnswer(i)}
                key={a}
              >
                <span>{answer === i ? "●" : "○"}</span>
                {a}
                {answer === i && i === 1 && <b>درست!</b>}
              </button>
            ))}
          </div>
          <div className="submit-row">
            <Button variant="secondary" onClick={() => go("course")}>
              ذخیره پیش‌نویس
            </Button>
            <Button onClick={() => setUploaded(true)} icon="send">
              ارسال برای بازخورد
            </Button>
          </div>
        </section>
        <aside className="feedback-preview">
          <span className="ai-orb">
            <Icon name="spark" size={28} />
          </span>
          <h3>بازخورد هوشمند FAD</h3>
          <p>
            بعد از ارسال، دستیار هوشمند طراحی‌ات را بر اساس ترکیب‌بندی، سلسله‌مراتب
            و خوانایی بررسی می‌کند.
          </p>
          <div className="score-preview">
            <span />
            <span />
            <span />
          </div>
          <Level tone="violet">ویژه اعضای Plus</Level>
          <button onClick={() => go("pricing")}>
            فعال‌سازی بازخورد پیشرفته <Icon name="arrow" />
          </button>
        </aside>
      </div>
    </Shell>
  )
}

function AiAssistant({ go }: { go: (p: Page) => void }) {
  const [messages, setMessages] = useState([
    "برای پوستر یک کافه مینیمال، چه ترکیب رنگی پیشنهاد می‌کنی؟",
  ])
  const [input, setInput] = useState("")
  const send = () => {
    if (input.trim()) {
      setMessages([...messages, input])
      setInput("")
    }
  }
  return (
    <Shell page="ai" title="دستیار هوشمند" go={go}>
      <div className="ai-layout">
        <aside className="chat-history">
          <Button wide icon="spark">
            گفت‌وگوی جدید
          </Button>
          <span className="nav-caption">گفت‌وگوهای اخیر</span>
          {[
            "ایده برای پوستر کافه",
            "انتخاب فونت فارسی",
            "بررسی لوگوی NAVA",
            "پرامپت تصویرسازی",
          ].map((x, i) => (
            <button className={i === 0 ? "active" : ""} key={x}>
              <Icon name="spark" />
              <span>
                {x}
                <small>{i ? "هفته قبل" : "امروز"}</small>
              </span>
            </button>
          ))}
        </aside>
        <section className="chat-window">
          <div className="chat-top">
            <div>
              <span className="ai-avatar">
                <Icon name="spark" />
              </span>
              <div>
                <b>FAD AI</b>
                <small>
                  <i /> آنلاین · متخصص طراحی
                </small>
              </div>
            </div>
            <Level tone="violet">مدل پیشرفته Plus</Level>
          </div>
          <div className="chat-body">
            <div className="ai-welcome">
              <span className="ai-orb">
                <Icon name="spark" size={30} />
              </span>
              <h2>سلام آوا! چی می‌سازیم؟</h2>
              <p>ایده بده، سؤال بپرس یا طرحت را برای بازخورد بفرست.</p>
            </div>
            <div className="prompt-chips">
              <button onClick={() => setInput("برای پروژه‌ام ایده بده")}>
                ✦ ایده برای پروژه
              </button>
              <button onClick={() => setInput("ترکیب رنگ مناسب پیشنهاد بده")}>
                ◉ ترکیب رنگ
              </button>
              <button onClick={() => setInput("طرح من را بررسی کن")}>
                ⌁ بررسی طراحی
              </button>
            </div>
            {messages.map((m, i) => (
              <div key={`${m}-${i}`} className="conversation">
                <div className="user-message">{m}</div>
                <div className="ai-message">
                  <span className="ai-avatar">
                    <Icon name="spark" />
                  </span>
                  <div>
                    <p>
                      برای یک حس مینیمال و گرم، این پالت را پیشنهاد می‌کنم. رنگ
                      کرم پس‌زمینه را آرام نگه می‌دارد و نارنجی سوخته نقطه تمرکز
                      می‌سازد:
                    </p>
                    <div className="palette">
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                    <small>
                      نکته: رنگ تیره را فقط برای متن اصلی استفاده کن تا کنتراست
                      حفظ شود.
                    </small>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="chat-input">
            <button>
              <Icon name="upload" />
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="هر چیزی درباره طراحی بپرس..."
            />
            <button className="send-button" onClick={send}>
              <Icon name="send" />
            </button>
            <small>
              FAD AI ممکن است اشتباه کند؛ پیشنهادها را با نگاه طراحانه بررسی کن.
            </small>
          </div>
        </section>
      </div>
    </Shell>
  )
}

const projects = [
  {
    title: "هویت بصری کافه نو",
    category: "برندینگ",
    color: "project-lilac",
    mark: "NŌ",
  },
  {
    title: "پوستر جشنواره موسیقی",
    category: "پوستر",
    color: "project-red",
    mark: "صدا",
  },
  {
    title: "کمپین آگاهی محیط‌زیست",
    category: "سوشال مدیا",
    color: "project-green",
    mark: "زمین",
  },
  {
    title: "بسته‌بندی چای مهر",
    category: "بسته‌بندی",
    color: "project-yellow",
    mark: "مِهر",
  },
]

function Portfolio({ go }: { go: (p: Page) => void }) {
  return (
    <Shell page="portfolio" title="پورتفولیوی من" go={go}>
      <section className="portfolio-head">
        <div>
          <span className="eyebrow">ویترین مهارت‌های تو</span>
          <h2>کارهایی که بهشان افتخار می‌کنی</h2>
          <p>پروژه‌هایت را مرتب کن و با یک لینک حرفه‌ای برای دیگران بفرست.</p>
        </div>
        <div>
          <Button variant="secondary" icon="arrow">
            مشاهده صفحه عمومی
          </Button>
          <Button icon="upload">افزودن پروژه</Button>
        </div>
      </section>
      <section className="portfolio-profile">
        <span className="avatar portfolio-avatar">آ</span>
        <div>
          <h3>آوا کریمی</h3>
          <p>طراح گرافیک جونیور · عاشق برندینگ و تصویرسازی</p>
          <span>donyayenovin.com/@ava.design</span>
        </div>
        <div className="portfolio-stats">
          <span>
            <b>۶</b> پروژه
          </span>
          <span>
            <b>۱.۲K</b> بازدید
          </span>
          <span>
            <b>۱۲۸</b> پسند
          </span>
        </div>
        <button className="circle-button">
          <Icon name="arrow" />
        </button>
      </section>
      <div className="portfolio-toolbar">
        <div className="filters">
          <button className="active">همه پروژه‌ها</button>
          <button>برندینگ</button>
          <button>پوستر</button>
          <button>سوشال مدیا</button>
        </div>
        <span>مرتب‌سازی: جدیدترین</span>
      </div>
      <div className="project-grid">
        {projects.map((p, i) => (
          <button className="portfolio-card" key={p.title}>
            <div className={`portfolio-art ${p.color}`}>
              <span>{p.mark}</span>
              {i === 0 && (
                <i>
                  BRAND
                  <br />
                  IDENTITY
                </i>
              )}
            </div>
            <div>
              <Level tone="gray">{p.category}</Level>
              <h3>{p.title}</h3>
              <p>
                <span>
                  <Icon name="heart" size={15} /> {34 + i * 18}
                </span>
                <span>● {120 + i * 97} بازدید</span>
              </p>
            </div>
          </button>
        ))}
        <button className="add-project">
          <span>
            <Icon name="upload" />
          </span>
          <b>پروژه تازه اضافه کن</b>
          <small>بهترین کارهایت را به نمایش بگذار</small>
        </button>
      </div>
    </Shell>
  )
}

const plans = [
  {
    name: "نرمال",
    price: "۴۹۰",
    desc: "برای شروع جدی و ساخت مهارت",
    features: [
      "دسترسی به تمام دوره‌ها",
      "تمرین و آزمون هر درس",
      "گواهی پایان دوره",
      "۱۰ پیام روزانه به دستیار AI",
    ],
    tone: "normal",
  },
  {
    name: "پلاس",
    price: "۷۹۰",
    desc: "برای رشد سریع و حرفه‌ای شدن",
    features: [
      "همه امکانات نرمال",
      "دستیار AI نامحدود و پیشرفته",
      "بازخورد هوشمند روی پروژه‌ها",
      "جلسه گروهی ماهانه با مربی",
      "قالب پورتفولیوی حرفه‌ای",
    ],
    tone: "plus",
  },
]

function Pricing({ go }: { go: (p: Page) => void }) {
  const [annual, setAnnual] = useState(true)
  return (
    <div className="pricing-page">
      <MarketingHeader go={go} />
      <main className="pricing-main">
        <div className="pricing-heading">
          <span className="eyebrow">سرمایه‌گذاری روی خودت</span>
          <h1>
            پلنی که با هدفت <em>هماهنگه</em>
          </h1>
          <p>هر زمان خواستی پلنت را تغییر بده یا لغو کن. بدون هزینه پنهان.</p>
          <div className="billing-toggle">
            <button
              className={!annual ? "active" : ""}
              onClick={() => setAnnual(false)}
            >
              ماهانه
            </button>
            <button
              className={annual ? "active" : ""}
              onClick={() => setAnnual(true)}
            >
              سالانه <span>۲ ماه هدیه</span>
            </button>
          </div>
        </div>
        <div className="price-grid">
          <article className="price-card free">
            <span className="plan-icon">
              <Icon name="spark" />
            </span>
            <h2>رایگان</h2>
            <p>برای آشنایی با دنیای FAD</p>
            <div className="price">
              <b>۰</b>
              <span>
                تومان
                <br />
                برای همیشه
              </span>
            </div>
            <Button variant="secondary" wide onClick={() => go("auth")}>
              شروع رایگان
            </Button>
            <ul>
              <li>
                <Icon name="check" />
                دسترسی به ۶ درس منتخب
              </li>
              <li>
                <Icon name="check" />۲ پروژه تمرینی
              </li>
              <li>
                <Icon name="check" />۳ پیام روزانه به دستیار AI
              </li>
            </ul>
          </article>
          {plans.map((p) => (
            <article className={`price-card ${p.tone}`} key={p.name}>
              {p.tone === "plus" && (
                <span className="popular">محبوب‌ترین انتخاب</span>
              )}
              <span className="plan-icon">
                <Icon name={p.tone === "plus" ? "crown" : "award"} />
              </span>
              <h2>{p.name}</h2>
              <p>{p.desc}</p>
              <div className="price">
                <b>
                  {annual ? Math.round((Number(p.price) * 10) / 12) : p.price}
                </b>
                <span>
                  هزار تومان
                  <br />
                  در ماه
                </span>
              </div>
              {annual && (
                <small className="annual-note">پرداخت سالانه · ۱۰ ماه</small>
              )}
              <Button
                variant={p.tone === "plus" ? "primary" : "secondary"}
                wide
                onClick={() => go("auth")}
              >
                انتخاب {p.name}
              </Button>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" />
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <section className="single-course">
          <div>
            <span className="stat-icon orange">
              <Icon name="book" />
            </span>
            <div>
              <h3>فقط یک دوره لازم داری؟</h3>
              <p>هر دوره را مستقل بخر و دسترسی همیشگی داشته باش.</p>
            </div>
          </div>
          <div>
            <b>از ۳۹۰ هزار تومان</b>
            <Button
              variant="secondary"
              onClick={() => go("academies")}
              icon="arrow"
            >
              مشاهده دوره‌ها
            </Button>
          </div>
        </section>
        <section className="comparison">
          <h2>مقایسه کامل امکانات</h2>
          <div className="compare-row head">
            <span>امکانات</span>
            <b>رایگان</b>
            <b>نرمال</b>
            <b>پلاس</b>
          </div>
          {[
            ["تمام دوره‌ها", "—", "✓", "✓"],
            ["بازخورد هوشمند", "—", "—", "✓"],
            ["گواهی معتبر", "—", "✓", "✓"],
            ["جلسات با مربی", "—", "—", "✓"],
          ].map((r) => (
            <div className="compare-row" key={r[0]}>
              {r.map((c, i) => (
                <span key={i}>{c}</span>
              ))}
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}

function Auth({ go }: { go: (p: Page) => void }) {
  const [signup, setSignup] = useState(true)
  return (
    <div className="auth-page">
      <div className="auth-visual">
        <Logo dark />
        <div className="auth-quote">
          <span>“</span>
          <h2>
            طراحی کردن یعنی
            <br />
            ایده‌هایت را <em>دیدنی</em> کنی.
          </h2>
          <p>به جمع بیش از ۸,۴۰۰ هنرجوی خلاق FAD بپیوند.</p>
          <div className="avatars">
            <span>آ</span>
            <span>م</span>
            <span>س</span>
            <span>ن</span>
          </div>
        </div>
        <div className="auth-poster">
          <b>
            MAKE
            <br />
            <i>IT</i>
            <br />
            VISIBLE
          </b>
          <span>✦</span>
        </div>
      </div>
      <main className="auth-form-wrap">
        <button className="auth-close" onClick={() => go("landing")}>
          <Icon name="close" />
        </button>
        <form
          className="auth-form"
          onSubmit={(e) => {
            e.preventDefault()
            go("dashboard")
          }}
        >
          <div className="mobile-logo">
            <Logo />
          </div>
          <span className="eyebrow">
            {signup ? "شروع یک مسیر تازه" : "خوش برگشتی"}
          </span>
          <h1>{signup ? "حساب کاربری بساز" : "وارد حساب شو"}</h1>
          <p>
            {signup
              ? "کمتر از یک دقیقه تا شروع اولین درس فاصله داری."
              : "ادامه مسیر طراحی‌ات منتظر توست."}
          </p>
          <button type="button" className="google-button">
            <b>G</b> ادامه با حساب Google
          </button>
          <div className="divider">
            <span>یا با شماره موبایل</span>
          </div>
          {signup && (
            <label>
              <span>نام و نام خانوادگی</span>
              <input required placeholder="مثلاً آوا کریمی" />
            </label>
          )}
          <label>
            <span>شماره موبایل</span>
            <div className="phone-input">
              <input required inputMode="tel" placeholder="۰۹۱۲ ۱۲۳ ۴۵۶۷" />
              <b>+۹۸</b>
            </div>
          </label>
          <label>
            <span>رمز عبور</span>
            <input required type="password" placeholder="حداقل ۸ کاراکتر" />
          </label>
          <Button type="submit" wide icon="arrow">
            {signup ? "ساخت حساب رایگان" : "ورود به FAD"}
          </Button>
          <small className="terms">
            با ادامه، <u>قوانین استفاده</u> و <u>حریم خصوصی</u> را می‌پذیرم.
          </small>
          <p className="switch-auth">
            {signup ? "قبلاً حساب ساخته‌ای؟" : "هنوز عضو FAD نیستی؟"}{" "}
            <button type="button" onClick={() => setSignup(!signup)}>
              {signup ? "وارد شو" : "رایگان ثبت‌نام کن"}
            </button>
          </p>
        </form>
      </main>
    </div>
  )
}

function Profile({ go }: { go: (p: Page) => void }) {
  return (
    <Shell page="profile" title="پروفایل من" go={go}>
      <section className="profile-banner">
        <div className="profile-main">
          <span className="avatar profile-photo">آ</span>
          <div>
            <Level tone="violet">هنرجوی سطح ۴</Level>
            <h2>آوا کریمی</h2>
            <p>عضو FAD از مهر ۱۴۰۳ · تهران</p>
          </div>
        </div>
        <Button variant="secondary">ویرایش پروفایل</Button>
      </section>
      <div className="profile-layout">
        <section className="profile-content">
          <div className="profile-stats">
            {[
              ["۱۲.۵", "ساعت یادگیری"],
              ["۲۴", "درس کامل"],
              ["۶", "پروژه"],
              ["۳", "گواهی"],
            ].map((x) => (
              <div key={x[1]}>
                <b>{x[0]}</b>
                <span>{x[1]}</span>
              </div>
            ))}
          </div>
          <div className="achievement-card">
            <div className="content-title">
              <div>
                <h2>دستاوردهای من</h2>
                <p>نشان‌هایی که با تلاش به دست آوردی.</p>
              </div>
            </div>
            <div className="badges">
              <div>
                <span>✦</span>
                <b>شروع خلاق</b>
                <small>اولین پروژه</small>
              </div>
              <div>
                <span>⚡</span>
                <b>پرتلاش</b>
                <small>۵ روز پیوسته</small>
              </div>
              <div>
                <span>◈</span>
                <b>چشم طراح</b>
                <small>پایان مرحله ۱</small>
              </div>
              <div className="locked">
                <span>
                  <Icon name="lock" />
                </span>
                <b>استاد رنگ</b>
                <small>۲ درس مانده</small>
              </div>
            </div>
          </div>
          <div className="certificate-list">
            <div className="content-title">
              <div>
                <h2>گواهی‌ها</h2>
                <p>مدارک قابل اشتراک تو</p>
              </div>
            </div>
            <div className="certificate">
              <span className="cert-mark">
                <Icon name="award" />
              </span>
              <div>
                <small>گواهی پایان مسیر</small>
                <h3>مبانی تفکر طراحی</h3>
                <p>صادرشده در ۲۲ آبان ۱۴۰۳</p>
              </div>
              <button>
                <Icon name="download" />
              </button>
            </div>
          </div>
        </section>
        <aside className="account-card">
          <h3>اطلاعات حساب</h3>
          <label>
            <span>ایمیل</span>
            <b>ava.karimi@email.com</b>
          </label>
          <label>
            <span>شماره موبایل</span>
            <b>۰۹۱۲ ۱۲۳ ۴۵۶۷</b>
          </label>
          <label>
            <span>نوع اشتراک</span>
            <b className="plus-text">Plus · تا ۲۸ اسفند</b>
          </label>
          <button onClick={() => go("pricing")}>
            مدیریت اشتراک <Icon name="chevron" />
          </button>
          <button onClick={() => go("landing")} className="logout">
            <Icon name="logout" /> خروج از حساب
          </button>
        </aside>
      </div>
    </Shell>
  )
}

function DesignSystem({ go }: { go: (p: Page) => void }) {
  return (
    <div className="system-page">
      <header>
        <Logo />
        <Button variant="secondary" onClick={() => go("landing")} icon="arrow">
          بازگشت به محصول
        </Button>
      </header>
      <section className="system-hero">
        <span>FAD Design System · v1.0</span>
        <h1>
          یک زبان بصری برای
          <br />
          <em>یادگیری خلاق</em>
        </h1>
        <p>توکن‌ها و کامپوننت‌های اصلی محصول FAD؛ ساده، سرزنده و دسترس‌پذیر.</p>
      </section>
      <main className="system-content">
        <section>
          <div className="system-title">
            <span>01</span>
            <div>
              <h2>رنگ‌ها</h2>
              <p>پالت اصلی، مکمل و معنایی</p>
            </div>
          </div>
          <div className="swatches">
            <div className="swatch s-ink">
              <b>Ink</b>
              <small>#17152A</small>
            </div>
            <div className="swatch s-violet">
              <b>FAD Violet</b>
              <small>#7456E8</small>
            </div>
            <div className="swatch s-lilac">
              <b>Soft Lilac</b>
              <small>#E9E3FF</small>
            </div>
            <div className="swatch s-orange">
              <b>Energy</b>
              <small>#FF7D4D</small>
            </div>
            <div className="swatch s-teal">
              <b>Growth</b>
              <small>#2BB6A8</small>
            </div>
            <div className="swatch s-sand">
              <b>Canvas</b>
              <small>#F7F6F2</small>
            </div>
          </div>
        </section>
        <section>
          <div className="system-title">
            <span>02</span>
            <div>
              <h2>تایپوگرافی</h2>
              <p>Vazirmatn · خوانا و گرم</p>
            </div>
          </div>
          <div className="type-spec">
            <div>
              <small>Display / Bold</small>
              <h1>از ایده تا طراحی</h1>
            </div>
            <div>
              <small>Heading / Bold</small>
              <h2>آموزش برای دنیای فردا</h2>
            </div>
            <div>
              <small>Body / Regular</small>
              <p>
                هر مهارتی با تمرین و بازخورد به یک توانایی واقعی تبدیل می‌شود.
              </p>
            </div>
          </div>
        </section>
        <section>
          <div className="system-title">
            <span>03</span>
            <div>
              <h2>کامپوننت‌ها</h2>
              <p>حالت‌ها و Variantهای اصلی</p>
            </div>
          </div>
          <div className="component-board">
            <div>
              <small>Buttons</small>
              <div className="component-row">
                <Button>دکمه اصلی</Button>
                <Button variant="secondary">دکمه ثانویه</Button>
                <Button variant="ghost">دکمه متنی</Button>
                <button className="btn btn-primary" disabled>
                  غیرفعال
                </button>
              </div>
            </div>
            <div>
              <small>Level tags</small>
              <div className="component-row">
                <Level>مقدماتی</Level>
                <Level tone="violet">متوسط</Level>
                <Level tone="orange">پیشرفته</Level>
                <Level tone="gray">شروع نشده</Level>
              </div>
            </div>
            <div>
              <small>Progress</small>
              <div className="progress-demo">
                <Progress value={68} label />
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="system-title">
            <span>04</span>
            <div>
              <h2>کارت‌ها</h2>
              <p>Course & Pricing card</p>
            </div>
          </div>
          <div className="system-cards">
            <CourseCard item={courseItems[0]} go={go} />
            <article className="price-card plus">
              <span className="popular">محبوب‌ترین انتخاب</span>
              <span className="plan-icon">
                <Icon name="crown" />
              </span>
              <h2>پلاس</h2>
              <p>برای رشد سریع و حرفه‌ای شدن</p>
              <div className="price">
                <b>۶۵۸</b>
                <span>
                  هزار تومان
                  <br />
                  در ماه
                </span>
              </div>
              <Button wide>انتخاب پلاس</Button>
            </article>
          </div>
        </section>
      </main>
    </div>
  )
}

export default function App() {
  const [page, setPage] = useState<Page>("landing")
  const go = (next: Page) => {
    setPage(next)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }
  const pages: Record<Page, ReactNode> = {
    landing: <Landing go={go} />,
    dashboard: <Dashboard go={go} />,
    academies: <Academies go={go} />,
    academy: <Academy go={go} />,
    foundations: <Foundations onBack={() => go("academies")} />,
    software: <SoftwareCourses />,
    identity: <BrandAcademy onBack={() => go("academies")} />,
    advertising: <AdvertisingAcademy onBack={() => go("academies")} />,
    "ai-academy": <AIDesignAcademy onBack={() => go("academies")} />,
    course: <Course go={go} />,
    lesson: <Lesson go={go} />,
    ai: <AiAssistant go={go} />,
    portfolio: <Portfolio go={go} />,
    pricing: <Pricing go={go} />,
    auth: <Auth go={go} />,
    profile: <Profile go={go} />,
    system: <DesignSystem go={go} />,
  }
  return pages[page]
}
