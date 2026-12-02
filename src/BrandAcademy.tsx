import { useEffect, useMemo, useState, type CSSProperties } from "react"
import BrandTools, { practiceProjects } from "./BrandTools"

type Lesson = { title: string; focus: string }
type Chapter = {
  title: string
  level: "مبتدی" | "متوسط" | "پیشرفته"
  intro: string
  steps: string[]
  good: string
  bad: string
  tip: string
  exercise: string
  summary: string
  quiz: { question: string; choices: string[]; answer: number; why: string }
  lessons: Lesson[]
}

const chapters: Chapter[] = [
  {
    title: "شناخت برند", level: "مبتدی", intro: "پیش از طراحی نشانه و انتخاب رنگ، باید بدانیم برند چه وعده‌ای می‌دهد، برای چه کسی ارزش می‌سازد و می‌خواهد چگونه به یاد آورده شود.",
    steps: ["محصول، خدمت و مسئله‌ای را که برای مشتری حل می‌شود دقیق بنویس.", "مخاطب اصلی را با نیاز، موقعیت استفاده و انگیزه‌هایش توصیف کن.", "سه تا پنج ارزش واقعی برند را انتخاب و برای هرکدام شاهد رفتاری پیدا کن.", "جایگاه برند را در یک جملهٔ روشن در برابر گزینه‌های موجود بنویس."],
    good: "یک نانوایی محلی می‌گوید: «نان تازهٔ محله با مواد ساده و پخت روزانه»؛ مخاطب، وعده و تفاوت روشن‌اند.", bad: "«ما بهترین و خلاق‌ترین برند برای همه هستیم»؛ ادعای کلی است و به مخاطب یا دلیل باورپذیر اشاره نمی‌کند.", tip: "شخصیت برند را از رفتار و تجربهٔ واقعی استخراج کن؛ واژه‌های جذاب بدون پشتوانه به تصمیم طراحی کمک نمی‌کنند.",
    exercise: "برای یک کافهٔ فرضی در محله، مخاطب، مسئله، سه ارزش، سه صفت شخصیتی و جملهٔ جایگاه‌یابی را در یک صفحه بنویس.", summary: "شناخت برند، قطب‌نمای تصمیم‌های بصری است. هر انتخاب بعدی باید به مخاطب، ارزش و جایگاه برند پاسخ بدهد.",
    quiz: { question: "کدام عبارت جایگاه‌یابی کاربردی‌تری دارد؟", choices: ["برندی خاص و متفاوت برای همه", "قهوهٔ تخصصیِ قابل‌دسترس برای دانشجویان پرمشغلهٔ مرکز شهر", "ما لوگویی زیبا می‌خواهیم"], answer: 1, why: "جایگاه خوب، دستهٔ خدمت، مخاطب و تمایز قابل‌فهم را کنار هم می‌آورد." },
    lessons: [
      { title: "برند چیست؟", focus: "برند فقط نام یا نشان نیست؛ برداشت و انتظاری است که از تجربه‌های تکرارشوندهٔ یک کسب‌وکار در ذهن مخاطب شکل می‌گیرد. کیفیت محصول، پاسخ‌گویی و ظاهر ارتباطات همگی در این برداشت سهم دارند." },
      { title: "تفاوت برند، لوگو و هویت بصری", focus: "برند تصویر ذهنی و رابطه است؛ لوگو نشانه‌ای برای شناسایی؛ هویت بصری مجموعه‌ای از قواعد هماهنگ برای رنگ، تایپ، تصویر، فرم و کاربردهای دیداری است. لوگو تنها یک جزء از سیستم است." },
      { title: "شخصیت برند", focus: "برای شخصیت‌پردازی، سه صفت دقیق انتخاب کن؛ مثلاً آرام، صمیمی و قابل‌اعتماد. هر صفت را به رفتار و نشانهٔ بصری تبدیل کن: صمیمی می‌تواند به زبان ساده و فرم‌های نرم منجر شود، نه صرفاً رنگ گرم." },
      { title: "مخاطب هدف", focus: "مخاطب را با موقعیت و نیاز تعریف کن، نه فقط سن و جنسیت. بررسی کن چه کسی تصمیم می‌گیرد، چه مانعی دارد، کجا با برند روبه‌رو می‌شود و برای اعتماد به چه مدرکی نیاز دارد." },
      { title: "ارزش‌ها و اهداف برند", focus: "ارزش، معیار تصمیم‌گیری پایدار است؛ هدف، نتیجه‌ای است که برند می‌خواهد به آن برسد. ارزش‌هایی را نگه دار که بتوان در محصول، خدمت و ارتباطات مشاهده کرد و برایشان نمونهٔ رفتاری بنویس." },
      { title: "جایگاه‌یابی برند", focus: "جایگاه‌یابی توضیح می‌دهد برند برای کدام مخاطب، در چه دسته‌ای و با چه تفاوت معناداری انتخاب می‌شود. جمله را با شواهد بازار بسنج و از وعده‌ای که برند توان تحویلش را ندارد پرهیز کن." },
    ],
  },
  {
    title: "استراتژی هویت بصری", level: "مبتدی", intro: "استراتژی، مسیر را از شناخت به تصمیم طراحی وصل می‌کند. به‌جای شروع با سلیقه، مسئله را مستند کن و برای هر تصمیم دلیل داشته باش.",
    steps: ["نیازهای کسب‌وکار و محدودیت‌های اجرا را از سفارش‌دهنده بپرس.", "رقبای مستقیم و غیرمستقیم را با معیارهای یکسان بررسی کن.", "صفات برند را به لحن، فرم، رنگ و سبک تصویر ترجمه کن.", "Moodboard و Creative Brief را تأیید بگیر و سپس سراغ اتود برو."],
    good: "Moodboard کافه، نمونهٔ نور گرم، کاغذ بازیافتی و تایپوگرافی خوانا دارد و کنار هر نمونه دلیل انتخاب آمده است.", bad: "یک صفحه از تصاویر زیبا و نامرتبط از سبک‌های مختلف، بدون توضیح ارتباطشان با مخاطب یا برند.", tip: "رقیب را برای فهم کدهای رایج بررسی کن؛ هدف کپی‌کردن نشانه‌ها یا صرفاً متفاوت‌بودن به هر قیمت نیست.",
    exercise: "برای برند تمرین فصل قبل، سه رقیب را در جدول مقایسه کن و یک Creative Brief یک‌صفحه‌ای همراه با Moodboard متنی/تصویری بساز.", summary: "Brief دقیق، دامنهٔ پروژه، مخاطب، پیام، شخصیت، محدودیت‌ها و معیار موفقیت را روشن می‌کند و از اتلاف وقت در اتودهای بی‌هدف می‌کاهد.",
    quiz: { question: "Moodboard حرفه‌ای چه نقشی دارد؟", choices: ["جایگزین استراتژی و Brief می‌شود", "جهت بصری را با نمونه و دلیل هم‌راستا می‌کند", "فقط برای نمایش لوگوی نهایی است"], answer: 1, why: "Moodboard زبان مشترک بصری می‌سازد؛ اما باید بر پایهٔ مسئله و Brief باشد." },
    lessons: [
      { title: "شناخت نیازهای برند", focus: "جلسهٔ کشف را با پرسش دربارهٔ هدف تجاری، محصول، مخاطب، نقطهٔ تمایز، محل استفاده، زمان‌بندی و محدودیت تولید پیش ببر. خروجی را به مسئله‌ای قابل‌طراحی تبدیل کن و فرض‌ها را از واقعیت جدا بنویس." },
      { title: "تحلیل رقبا", focus: "رقبای مستقیم و جایگزین را در یک جدول با لحن، رنگ، نوع نشانه، تصویر و تجربه مقایسه کن. الگوهای تکراری بازار را پیدا کن تا بدانی کجا باید آشنا و کجا متمایز باشی." },
      { title: "تعیین لحن و شخصیت بصری", focus: "صفات کلامی را به رفتار تصویری ترجمه کن: رسمی یا دوستانه، پرانرژی یا آرام، هندسی یا ارگانیک. برای هر صفت چند نشانهٔ مجاز و چند نشانهٔ ناسازگار تعریف کن." },
      { title: "انتخاب سبک طراحی", focus: "سبک را از تناسب با مخاطب، رسانه و جایگاه انتخاب کن. نمونه‌های مینیمال، کلاسیک یا دست‌ساز را کنار هم بسنج و بررسی کن در اندازهٔ کوچک، چاپ و فضای دیجیتال چگونه عمل می‌کنند." },
      { title: "ساخت Moodboard", focus: "نمونه‌های رنگ، تایپ، تصویر، بافت و فرم را گردآوری کن؛ هر نمونه باید یک تصمیم را توضیح دهد. Moodboard را به دو یا سه مسیر متمایز محدود کن و مسیر نهایی را با هدف برند بسنج." },
      { title: "تدوین Creative Brief", focus: "Brief را با مسئله، مخاطب، وعده، شخصیت، پیام، خروجی‌ها، محدودیت‌ها و معیار ارزیابی کامل کن. تأیید مکتوب Brief پیش از طراحی، دامنهٔ بازنگری‌های سلیقه‌ای را کم می‌کند." },
    ],
  },
  {
    title: "طراحی لوگو", level: "متوسط", intro: "لوگو باید قابل‌شناسایی، متناسب با برند و قابل‌استفاده در موقعیت‌های واقعی باشد. روند خوب از مفهوم و اتود آغاز می‌شود و با آزمون کاربردی به فایل نهایی می‌رسد.",
    steps: ["از Brief، کلیدواژه‌ها و استعاره‌های مرتبط را استخراج کن.", "چندین اتود سیاه‌وسفید و متفاوت روی کاغذ بساز.", "فرم منتخب را با شبکهٔ منطقی و منحنی‌های تمیز بازطراحی کن.", "لوگو را در اندازهٔ کوچک، تک‌رنگ، معکوس و کنار نام برند آزمایش کن."],
    good: "نشانه در تک‌رنگ هم خواناست، در اندازهٔ آیکون قابل‌تشخیص می‌ماند و با شخصیت برند هم‌خوانی دارد.", bad: "جزئیات ریز، گرادیان وابسته به رنگ و حروف ناخوانا که در چاپ کوچک از بین می‌روند.", tip: "پیش از افزودن تزئین، سیلوئت را بررسی کن؛ لوگو باید بدون جلوه‌های نمایشی هم هویت داشته باشد.",
    exercise: "برای یک برند فرضی، سه مسیر نشانه طراحی کن؛ یکی را در نسخهٔ تک‌رنگ و اندازهٔ ۲۴ پیکسل، روی زمینهٔ روشن و تیره آزمایش کن.", summary: "لوگوی حرفه‌ای ساده، متمایز و منعطف است. فایل‌های تحویل باید نسخه‌های افقی، عمودی، تک‌رنگ و مناسب زمینه‌های مختلف را پوشش دهند.",
    quiz: { question: "کدام آزمون برای سنجش کاربردپذیری لوگو مهم است؟", choices: ["فقط نمایش بزرگ روی صفحهٔ سفید", "بررسی تک‌رنگ، اندازهٔ کوچک و زمینه‌های متفاوت", "افزودن جزئیات بیشتر تا لوگو پیچیده‌تر شود"], answer: 1, why: "لوگو در رسانه‌ها و اندازه‌های متنوع استفاده می‌شود و باید در آن شرایط خوانا بماند." },
    lessons: [
      { title: "انواع لوگو", focus: "لوگو می‌تواند نوشتاری، نمادین، ترکیبی یا مبتنی بر حروف باشد. نوع را با نام برند، میزان آشنایی مخاطب، نیاز به زبان‌های مختلف و فضای کاربرد انتخاب کن؛ هیچ نوعی به‌تنهایی برتر نیست." },
      { title: "لوگوتایپ", focus: "لوگوتایپ بر طراحی نام تکیه دارد. خوانایی، ریتم حروف، فاصله‌گذاری و قابلیت نوشتن در اندازه‌های مختلف را حفظ کن؛ دست‌کاری حروف فارسی باید با شناخت اتصال‌ها و شکل‌های وابسته انجام شود." },
      { title: "لوگومارک", focus: "لوگومارک نمادی است که می‌تواند مستقل از نام استفاده شود. برای برند تازه، نشانه را کنار نام معرفی کن تا ارتباط میان نماد و برند شکل بگیرد؛ از نمادهای کلیشه‌ای دستهٔ کاری دوری کن." },
      { title: "لوگوی ترکیبی", focus: "نشان و نام را طوری ترکیب کن که هر دو جزء در کنار هم و در نسخه‌های جداگانه کار کنند. نسبت‌ها، فاصله و هم‌ترازی را تعریف کن و برای موقعیت افقی و عمودی نسخه بساز." },
      { title: "اصول طراحی لوگو", focus: "تناسب با برند، تمایز، وضوح، سادگی و قابلیت بازتولید را معیار ارزیابی قرار بده. لوگو را در سیاه‌وسفید و بدون جلوه‌های نرم‌افزاری بررسی کن تا کیفیت خود فرم دیده شود." },
      { title: "سادگی و ماندگاری", focus: "سادگی یعنی حذف اجزای بی‌دلیل، نه ساده‌سازی سطحی. سیلوئت به‌یادماندنی و روابط فرمی مشخص بساز؛ از دنبال‌کردن ترندهای زودگذر به‌عنوان ایدهٔ اصلی بپرهیز." },
      { title: "طراحی لوگوی کاربردی", focus: "کاربرد در آواتار، تابلو، چاپ تک‌رنگ، مهر و صفحهٔ وب را شبیه‌سازی کن. حاشیهٔ امن، حداقل اندازه و نسخهٔ معکوس را تعیین و فایل برداری مرتب تحویل بده." },
      { title: "اشتباهات رایج در طراحی لوگو", focus: "کپی از نمونه‌ها، استفاده از فونت آماده بدون اصلاح، جزئیات زیاد، تکیه به گرادیان، انتخاب صرفاً سلیقه‌ای و بی‌توجهی به ثبت حقوقی از خطاهای رایج‌اند. هر تصمیم را با Brief و آزمون کاربردی بسنج." },
    ],
  },
  {
    title: "سیستم رنگ برند", level: "متوسط", intro: "رنگ باید هم به شخصیت و دسترس‌پذیری پاسخ دهد و هم در نمایشگر، چاپ و متریال واقعی قابل‌کنترل باشد. پالت خوب، نقش هر رنگ را هم مشخص می‌کند.",
    steps: ["صفات برند و زمینهٔ رقابتی را به‌عنوان معیار انتخاب ثبت کن.", "یک رنگ اصلی، رنگ‌های پشتیبان و رنگ‌های خنثی تعیین کن.", "کنتراست متن و زمینه را برای خوانایی بررسی کن.", "کدهای دیجیتال و چاپ را ثبت و نمونهٔ فیزیکی را با چاپخانه تطبیق بده."],
    good: "پالت سه‌رنگ دارد؛ رنگ اصلی برای شناسایی، خنثی برای متن و زمینه و رنگ تأکیدی برای اقدام محدود تعریف شده است.", bad: "همهٔ رنگ‌ها در همهٔ اجزا با وزن یکسان استفاده می‌شوند و متن روشن روی زمینهٔ روشن خوانایی ندارد.", tip: "HEX/RGB و CMYK تبدیل یک‌به‌یک ندارند؛ رنگ چاپ را با پروفایل و نمونهٔ چاپی نهایی تأیید کن.",
    exercise: "برای برند تمرینی، پالت ۵ رنگی با نام، کد HEX، نقش هر رنگ و نمونهٔ استفادهٔ متن/زمینه تهیه کن؛ یک نسخهٔ چاپی برای تطبیق بساز.", summary: "سیستم رنگ، پالت را از مجموعه‌ای تزئینی به قواعد کاربردی تبدیل می‌کند؛ نقش، نسبت و کنتراست از خود نام رنگ مهم‌ترند.",
    quiz: { question: "چرا باید پالت دیجیتال پیش از چاپ آزمایش شود؟", choices: ["چون HEX مستقیماً همان CMYK است", "چون نمایشگر و چاپ رفتار رنگ متفاوتی دارند", "چون چاپ فقط از رنگ‌های خنثی پشتیبانی می‌کند"], answer: 1, why: "گسترهٔ رنگ نمایشگر با جوهر و کاغذ فرق دارد؛ پروفایل و نمونهٔ چاپی لازم است." },
    lessons: [
      { title: "روان‌شناسی رنگ‌ها", focus: "معنای رنگ به فرهنگ، صنعت، ترکیب و تجربهٔ فردی وابسته است. رنگ را با فرض‌های کلی مثل «آبی همیشه اعتماد می‌آورد» انتخاب نکن؛ مخاطب و زمینهٔ برند را در نظر بگیر." },
      { title: "انتخاب رنگ اصلی و فرعی", focus: "رنگ اصلی باید برند را در موقعیت شناسایی همراهی کند؛ فرعی‌ها پشتیبان‌اند و رنگ تأکیدی برای نقاط محدود است. نقش هر رنگ را با نمونهٔ واقعی صفحه و بسته‌بندی تعریف کن." },
      { title: "ساخت پالت رنگی", focus: "پالت را با رنگ‌های اصلی، خنثی، سطح‌های روشن و تیره و رنگ‌های وضعیت بساز. نسبت استفاده را مشخص کن تا رنگ تأکیدی همهٔ صفحه را نگیرد و سلسله‌مراتب حفظ شود." },
      { title: "رنگ‌های مکمل", focus: "رنگ‌های مکمل در چرخهٔ رنگ روبه‌روی هم قرار دارند و تضاد بصری بالایی می‌سازند. یکی را غالب و دیگری را محدود به تأکید کن؛ سهم برابر ممکن است صفحه را پرتنش کند." },
      { title: "کدهای HEX، RGB و CMYK", focus: "HEX و RGB برای رسانهٔ نوری و دیجیتال مناسب‌اند؛ CMYK برای فرایند چاپ به‌کار می‌رود. کدها را همراه پروفایل و رسانه ثبت کن و تبدیل چاپی را با چاپخانه بازبینی کن." },
      { title: "قوانین استفاده از رنگ", focus: "نسبت استفاده، رنگ متن روی هر زمینه، نسخهٔ تک‌رنگ و کاربردهای ممنوع را در راهنمای برند مستند کن. برای انتقال معنا فقط به رنگ تکیه نکن و کنتراست خوانا را بررسی کن." },
    ],
  },
  {
    title: "تایپوگرافی برند", level: "متوسط", intro: "تایپوگرافی هم لحن برند را منتقل می‌کند و هم متن را خوانا می‌سازد. سیستم تایپ باید فارسی و انگلیسی، اندازه‌های مختلف و محیط‌های دیجیتال و چاپی را پوشش دهد.",
    steps: ["متن‌های برند و شرایط خواندن را شناسایی کن.", "فونت فارسی و لاتین را از نظر خوانایی، وزن و شخصیت بسنج.", "نقش تیتر، زیرتیتر، متن و داده را به وزن و اندازه تبدیل کن.", "فونت‌های مجاز، وزن‌ها، فاصلهٔ خطوط و جایگزین‌ها را ثبت کن."],
    good: "یک خانوادهٔ فارسی خوانا برای متن، یک فونت مکمل محدود برای تیتر و سلسله‌مراتب اندازهٔ روشن.", bad: "چند فونت ناسازگار، متن ریز و فاصلهٔ خطوط فشرده که خواندن فارسی را دشوار می‌کند.", tip: "مجوز فونت، پوشش نویسه‌های فارسی و کیفیت نمایش در موبایل را پیش از انتخاب نهایی بررسی کن.",
    exercise: "یک پست برند طراحی کن؛ تیتر، متن توضیحی و دعوت به اقدام را با سلسله‌مراتب مشخص در فارسی و انگلیسی بچین و در اندازهٔ موبایل بازبینی کن.", summary: "سیستم تایپوگرافی، انتخاب محدود و مستند فونت‌ها و قواعد اندازه، وزن، فاصله و ترکیب زبان‌هاست.",
    quiz: { question: "کدام معیار در انتخاب فونت فارسی برای متن طولانی اولویت دارد؟", choices: ["خوانایی و پشتیبانی درست از حروف فارسی", "تعداد زیاد تزئینات", "شباهت کامل به فونت لاتین برند"], answer: 0, why: "فونت باید اتصال حروف، اعراب و فاصله‌گذاری فارسی را درست نمایش دهد و در اندازهٔ متن خوانا باشد." },
    lessons: [
      { title: "انتخاب فونت مناسب", focus: "فونت را بر اساس کارکرد، خوانایی، شخصیت و مجوز استفاده انتخاب کن. تیتر نمایشی و متن طولانی نیاز یکسان ندارند؛ نمونهٔ واقعی در اندازهٔ واقعی را پیش از تصمیم ببین." },
      { title: "فونت فارسی و انگلیسی", focus: "در متن دوزبانه، تناسب ارتفاع حروف، وزن و لحن دو خط را بررسی کن. پشتیبانی کامل از حروف فارسی، اعداد، نیم‌فاصله و نشانه‌گذاری را در دستگاه‌های مختلف آزمایش کن." },
      { title: "ترکیب فونت‌ها", focus: "معمولاً یک خانوادهٔ اصلی و یک مکمل کافی است. تفاوت نقش باید آشکار باشد، اما تضاد بیش‌ازحد ریتم صفحه را می‌شکند؛ ترکیب را در تیتر، متن و عدد امتحان کن." },
      { title: "سلسله‌مراتب تایپوگرافی", focus: "سطح‌های تیتر، زیرتیتر، متن، کپشن و دکمه را با اندازه، وزن و فاصله تعریف کن. در یک نگاه باید معلوم باشد از کجا شروع به خواندن کنیم و کدام بخش مهم‌تر است." },
      { title: "طراحی تایپ اختصاصی", focus: "تایپ اختصاصی می‌تواند از اصلاح محدود لوگوتایپ تا ساخت حروف سفارشی باشد. ابتدا اسکلت و ریتم حروف را بررسی کن، خوانایی و اتصال‌ها را حفظ کن و نسخهٔ استفاده را از فونت متنی جدا نگه دار." },
      { title: "قوانین استفاده از فونت", focus: "نام خانواده، وزن مجاز، اندازه‌های پایه، فاصلهٔ خطوط، جهت متن، مجوز و فونت جایگزین را ثبت کن. فایل فونت را بدون حق توزیع بازنشر نکن و خروجی‌ها را با فونت جایگزین کنترل کن." },
    ],
  },
  {
    title: "عناصر گرافیکی برند", level: "متوسط", intro: "لوگو تنها نشانهٔ برند نیست. آیکون، الگو، فرم، بافت و تصویرسازی می‌توانند زبان بصری قابل‌تشخیصی بسازند؛ به شرط آن‌که از یک منطق مشترک پیروی کنند.",
    steps: ["از لوگو و شخصیت برند، قواعد شکل و حرکت استخراج کن.", "شبکه، ضخامت خطوط و نسبت‌ها را برای عناصر تعریف کن.", "یک مجموعهٔ کوچک از آیکون‌ها و الگوهای قابل‌تکرار بساز.", "عناصر را در رسانه‌های کوچک و بزرگ و کنار محتوای واقعی آزمایش کن."],
    good: "آیکون‌ها ضخامت خط و گوشهٔ یکسان دارند و الگو از فرم اصلی برند ساخته شده است.", bad: "مجموعه‌ای از آیکون‌های سبک‌های متفاوت و بافت‌های تزئینی بی‌ارتباط با برند.", tip: "عناصر تزئینی را طوری طراحی کن که پیام را تقویت کنند؛ هرجا مزاحم خوانایی‌اند حذف یا کم‌رنگشان کن.",
    exercise: "برای برند فرضی، شش آیکون هم‌سبک، یک الگوی تکرارشونده و سه فرم تزئینی بساز؛ آن‌ها را روی پست و بسته‌بندی آزمایش کن.", summary: "یک سیستم عناصر موفق، قواعد تکرارپذیر دارد و امکان تولید کاربردهای تازه را بدون از دست دادن انسجام فراهم می‌کند.",
    quiz: { question: "چه چیزی مجموعهٔ آیکون‌ها را منسجم می‌کند؟", choices: ["استفاده از رنگ‌های متفاوت در هر آیکون", "قواعد مشترک ضخامت، گوشه و جزئیات", "کپی‌کردن آیکون‌های آماده از سبک‌های مختلف"], answer: 1, why: "قواعد هندسی و سبکی مشترک باعث می‌شوند عناصر بخشی از یک سیستم دیده شوند." },
    lessons: [
      { title: "طراحی آیکون اختصاصی", focus: "آیکون‌ها را با شبکه و اندازهٔ پایه طراحی کن. ضخامت خط، شعاع گوشه، سطح جزئیات و نسخهٔ پر/خطی را تعریف کن و در اندازهٔ کوچک آزمون کن." },
      { title: "الگوهای گرافیکی", focus: "الگو را از فرم، ریتم یا نشانهٔ برند استخراج کن. مقیاس و فاصلهٔ تکرار را طوری تنظیم کن که در سطح بزرگ و کوچک خوب دیده شود و با متن رقابت نکند." },
      { title: "فرم‌ها و اشکال برند", focus: "فرم‌های گرد، زاویه‌دار یا ارگانیک را بر پایهٔ شخصیت برند انتخاب کن. مجموعه را محدود نگه دار و نسبت، اتصال و ترکیب مجاز شکل‌ها را مستند کن." },
      { title: "بافت‌های بصری", focus: "بافت می‌تواند از چاپ، مواد یا الگوی هندسی الهام بگیرد. کنتراست و تراکم را کنترل کن تا بافت نقش پس‌زمینه داشته باشد و خوانایی پیام را کاهش ندهد." },
      { title: "سبک تصویرسازی", focus: "قواعدی برای رنگ، زاویهٔ دید، ضخامت خط، سایه و میزان جزئیات تصویرسازی بنویس. نمونه‌های واقعی بساز تا طراحان مختلف بتوانند زبان تصویری مشترک را ادامه دهند." },
      { title: "سیستم عناصر تزئینی", focus: "عناصر تزئینی را در یک کتابخانهٔ نام‌گذاری‌شده با نمونهٔ کاربرد و محدودیت نگه دار. تزئین نباید به‌جای معنا بنشیند یا هر خروجی را شلوغ و غیرقابل‌تشخیص کند." },
    ],
  },
  {
    title: "کاربردهای هویت بصری", level: "پیشرفته", intro: "هویت بصری زمانی ارزشمند است که در نقاط تماس واقعی برند درست اجرا شود. هر کاربرد باید با محدودیت فنی، اندازه، جنس و شیوهٔ تولید همان رسانه سازگار باشد.",
    steps: ["نقاط تماس و نیاز هر رسانه را فهرست کن.", "قواعد لوگو، رنگ، تایپ و شبکه را به ابعاد واقعی تبدیل کن.", "نمونهٔ تولیدی یا شبیه‌سازی نزدیک به واقعیت بساز.", "خوانایی، هزینه و امکان چاپ/نمایش را پیش از تحویل کنترل کن."],
    good: "کارت و بسته‌بندی با یک نظام رنگ و تایپ ساخته شده‌اند، اما اطلاعات متناسب با نیاز هر رسانه چیده شده است.", bad: "کپی یک طرح واحد در همهٔ رسانه‌ها بدون توجه به ابعاد، جنس، روش چاپ یا مسیر خواندن.", tip: "موکاپ برای ارائه مفید است، اما جای فایل آمادهٔ تولید، مشخصات فنی و پروف نهایی را نمی‌گیرد.",
    exercise: "برای یک برند، کارت ویزیت، سربرگ، بسته‌بندی ساده و پست شبکهٔ اجتماعی بساز و یک جدول مشخصات تولید/تحویل تهیه کن.", summary: "در کاربردها، انسجام یعنی حفظ قواعد اصلی همراه با سازگاری با رسانه؛ نه تکرار مکانیکی یک چیدمان در همه‌جا.",
    quiz: { question: "پیش از تحویل طرح بسته‌بندی چه کاری ضروری است؟", choices: ["بررسی ابعاد، خط تا، جنس و روش چاپ", "فقط ساخت موکاپ روی صفحه", "استفاده از RGB بدون هماهنگی چاپ"], answer: 0, why: "بسته‌بندی باید با قالب برش، مواد و فرایند واقعی تولید سازگار باشد." },
    lessons: [
      { title: "طراحی کارت ویزیت", focus: "اطلاعات ضروری را اولویت‌بندی کن، اندازهٔ واقعی و حاشیهٔ امن را رعایت کن و خوانایی نام و راه ارتباطی را در چاپ آزمایش کن. رو و پشت کارت را به یک سیستم واحد پیوند بده." },
      { title: "سربرگ و پاکت نامه", focus: "جای لوگو، اطلاعات تماس، حاشیهٔ نوشتن و ابعاد استاندارد را مشخص کن. سربرگ باید برای چاپ اداری و نسخهٔ دیجیتال PDF مناسب باشد و در استفادهٔ واقعی مزاحم متن نشود." },
      { title: "طراحی بسته‌بندی", focus: "قالب گسترده، خط برش و تا، جنس، روش چاپ، اطلاعات الزامی و خوانایی روی قفسه را بررسی کن. طرح را روی قالب واقعی بگذار و نمونهٔ فیزیکی بساز." },
      { title: "طراحی کاتالوگ", focus: "ساختار محتوا، شبکهٔ صفحه، سبک عکس و سلسله‌مراتب تیتر را تعریف کن. صفحهٔ نمونه بساز و ریتم صفحات را با متن و عکس واقعی بسنج؛ خروجی چاپ و دیجیتال را جدا کنترل کن." },
      { title: "قالب شبکه‌های اجتماعی", focus: "برای نسبت‌های مختلف تصویر، جای ثابت برند و فضای انعطاف‌پذیر برای محتوا بساز. خوانایی موبایل، ناحیهٔ امن و امکان تولید پیاپی قالب را آزمایش کن." },
      { title: "بنر تبلیغاتی", focus: "پیام را کوتاه و اولویت‌بندی کن؛ برند، پیشنهاد و دعوت به اقدام باید در چند ثانیه فهمیده شوند. نسخه‌های ابعادی را جداگانه بچین و از کوچک‌کردن یک طرح بزرگ پرهیز کن." },
      { title: "طراحی اقلام اداری", focus: "اقلامی مثل پوشه، کارت، فرم و برگهٔ یادداشت را با کاربرد واقعی کاربر طراحی کن. کاغذ، چاپ تک‌رنگ و محدودیت تولید را در کنار ثبات هویت در نظر بگیر." },
    ],
  },
  {
    title: "طراحی Brand Guideline", level: "پیشرفته", intro: "راهنمای برند، مرجع تصمیم‌گیری و اجرای درست هویت است. سندی کاربردی بساز که تیم داخلی و همکاران بیرونی بتوانند بدون حدس‌زدن از آن استفاده کنند.",
    steps: ["فایل‌های نهایی لوگو و نسخه‌های مجاز را مرتب کن.", "قواعد اندازه، حاشیهٔ امن و زمینه را با مثال توضیح بده.", "پالت رنگ، تایپوگرافی، عناصر و نمونهٔ کاربرد را مستند کن.", "نمونهٔ درست و نادرست و اطلاعات تماس/نسخهٔ سند را درج کن."],
    good: "هر قانون با نمونهٔ بصری، اندازهٔ دقیق، فایل مرتبط و زمینهٔ استفاده توضیح داده شده است.", bad: "یک PDF زیبا اما مبهم که فقط لوگو و پالت را نشان می‌دهد و قانون‌های کاربرد را نمی‌گوید.", tip: "راهنما را برای استفاده‌کننده بنویس؛ قواعد باید قابل‌اندازه‌گیری و فایل‌های منبع قابل‌دسترسی باشند.",
    exercise: "یک Brand Guideline کوتاه ۸ تا ۱۲ صفحه‌ای بساز: معرفی، لوگو، رنگ، تایپ، عناصر، کاربردها، خطاها و فهرست فایل‌های تحویل.", summary: "راهنمای خوب، تصمیم را آسان می‌کند و از پراکندگی هویت در طول زمان و میان تیم‌ها جلوگیری می‌کند.",
    quiz: { question: "کدام مورد راهنمای لوگو را اجرایی‌تر می‌کند؟", choices: ["نوشتن «لوگو را کوچک نکنید» بدون عدد", "تعریف حداقل اندازه و حاشیهٔ امن همراه مثال", "قرار دادن چند نسخه بدون توضیح"], answer: 1, why: "قاعدهٔ اندازه‌پذیر و مثال، برداشت‌های متفاوت را کاهش می‌دهد." },
    lessons: [
      { title: "معرفی دفترچه راهنمای برند", focus: "سند را برای طراح، تولیدکننده و تیم بازاریابی قابل استفاده تنظیم کن. نسخه، تاریخ، مسئول به‌روزرسانی و ساختار ناوبری روشن داشته باشد." },
      { title: "قوانین استفاده از لوگو", focus: "نسخه‌های مجاز، ترکیب با نام، رنگ‌های پس‌زمینه و محل دریافت فایل را مشخص کن. رفتار لوگو روی زمینهٔ روشن، تیره، عکس و چاپ تک‌رنگ را نمونه‌سازی کن." },
      { title: "فضای امن لوگو", focus: "یک واحد اندازه‌گیری برگرفته از خود نشانه تعریف کن و حداقل فاصله از لبه و عناصر دیگر را نشان بده. قاعده را روی چند کاربرد واقعی امتحان کن." },
      { title: "حداقل اندازه لوگو", focus: "حداقل اندازه را با توجه به نسخهٔ لوگو و رسانه تعیین کن؛ نسخهٔ چاپی و نمایشگر ممکن است متفاوت باشند. در مرز اندازه، وضوح حروف و جزئیات را بازبینی کن." },
      { title: "قوانین رنگ", focus: "کدهای رنگ، پروفایل و نقش هر رنگ را مستند کن. ترکیب‌های مجاز، نسخهٔ تک‌رنگ و نسبت کنتراست لازم برای متن را با مثال نشان بده." },
      { title: "قوانین تایپوگرافی", focus: "فونت، وزن، اندازه، فاصلهٔ خطوط و نقش هر سطح را ثبت کن. مجوز، فونت جایگزین و قواعد حروف فارسی و لاتین را نیز روشن کن." },
      { title: "کاربردهای صحیح و اشتباه هویت بصری", focus: "تغییرنسبت، چرخاندن، تغییر رنگ، افکت‌گذاری و قرارگیری روی زمینهٔ شلوغ را به‌عنوان نمونهٔ نادرست نشان بده و اجرای درست متناظر را کنارش قرار بده." },
      { title: "ساخت دفترچه راهنمای هویت بصری", focus: "محتوا را از خلاصهٔ استراتژی تا کاربرد نهایی بچین، شبکه و سلسله‌مراتب ثابتی به سند بده و آن را با یک کاربر واقعی آزمایش کن تا ابهام‌ها مشخص شوند." },
    ],
  },
  {
    title: "پروژه نهایی", level: "پیشرفته", intro: "در پروژهٔ نهایی، یک سیستم هویت کامل را برای برندی فرضی از کشف مسئله تا ارائه و تحویل قابل‌اجرا بساز. هر تصمیم باید به Brief برگردد و در کاربرد واقعی آزموده شود.",
    steps: ["برند، مخاطب، مسئله و معیار موفقیت را در Brief تعریف کن.", "استراتژی و Moodboard را ارائه و جهت بصری را تأیید کن.", "لوگو، رنگ، تایپ و عناصر گرافیکی را به‌صورت یک سیستم بساز.", "کاربردها و راهنمای برند را آماده و پروژه را با منطق تصمیم‌ها ارائه کن."],
    good: "پروندهٔ ارائه، مسئله و فرایند را نشان می‌دهد و هر کاربرد به یک قاعدهٔ سیستم متصل است.", bad: "چند موکاپ جذاب بدون توضیح مخاطب، منطق طراحی، نسخهٔ فایل‌ها یا قواعد استفاده.", tip: "در ارائه، چرایی تصمیم‌ها و محدودیت‌ها را روشن کن؛ خروجی نهایی فقط تصویر زیبا نیست، سیستم قابل‌استفاده است.",
    exercise: "پروژهٔ کامل را اجرا کن و یک ارائهٔ ۱۰ تا ۱۵ اسلایدی شامل Brief، پژوهش، Moodboard، لوگو، پالت، تایپ، عناصر، کاربردها و Guideline تحویل بده.", summary: "پروژهٔ حرفه‌ای از شناخت و استراتژی شروع می‌شود، در سیستم بصری انسجام می‌گیرد و با فایل‌های درست و ارائهٔ روشن پایان می‌یابد.",
    quiz: { question: "کدام ترتیب برای پروژهٔ هویت بصری منطقی‌تر است؟", choices: ["موکاپ، لوگو، بعداً شناخت مخاطب", "شناخت و Brief، مسیر بصری، سیستم، کاربرد و راهنما", "انتخاب رنگ تصادفی و خروجی فوری"], answer: 1, why: "ترتیب مرحله‌ای باعث می‌شود تصمیم‌های اجرایی بر پایهٔ شناخت و استراتژی باشند." },
    lessons: [
      { title: "انتخاب یک برند فرضی", focus: "یک کسب‌وکار مشخص با محصول و مسئلهٔ واقعی انتخاب کن؛ دامنه را محدود نگه دار تا بتوانی سیستم و کاربردهایش را کامل کنی. نام، دسته و محدودهٔ بازار را ثبت کن." },
      { title: "تعیین شخصیت و مخاطب برند", focus: "مخاطب را با سناریو و نیاز توصیف کن، نه حدس‌های کلی. شخصیت را به چند صفت محدود کن و برای هر صفت نشانهٔ رفتاری و بصری بنویس." },
      { title: "طراحی Moodboard", focus: "دو مسیر بصری متمایز بساز که هرکدام رنگ، تایپ، فرم و تصویر را با دلیل نشان دهند. مسیر منتخب را با جایگاه‌یابی و انتظار مخاطب ارزیابی کن." },
      { title: "طراحی لوگو", focus: "از کلیدواژه‌ها اتود بزن، فرم منتخب را در حالت تک‌رنگ توسعه بده و سپس نسخه‌های کاربردی را آماده کن. پیش از نهایی‌سازی، آزمون اندازه و زمینه را انجام بده." },
      { title: "انتخاب رنگ و فونت", focus: "پالت و سیستم تایپوگرافی را با نمونهٔ واقعی در صفحه و بسته‌بندی امتحان کن. کنتراست، خوانایی فارسی و لاتین، مجوز فونت و خروجی چاپ را کنترل کن." },
      { title: "طراحی عناصر گرافیکی", focus: "آیکون، الگو و فرم را از منطق نشانه و شخصیت برند استخراج کن. قواعد هندسی را ثبت و یک کاربرد آزمایشی بساز تا انسجام مجموعه سنجیده شود." },
      { title: "طراحی اقلام تبلیغاتی", focus: "حداقل سه نقطهٔ تماس متفاوت مانند کارت، بسته‌بندی و قالب شبکهٔ اجتماعی بساز. برای هرکدام محدودیت رسانه و نیاز کاربر را رعایت کن." },
      { title: "تهیه Brand Guideline", focus: "قواعد لوگو، رنگ، فونت، عناصر و کاربردها را همراه مثال درست و نادرست مستند کن. فایل‌های اصلی، نسخه‌ها و مشخصات تحویل را مرتب ارائه بده." },
      { title: "ارائه نهایی پروژه", focus: "ارائه را با مسئله و مخاطب شروع کن، مسیر تصمیم‌گیری را نشان بده و سپس سیستم و کاربردها را روایت کن. فایل‌ها را نام‌گذاری و خروجی قابل‌استفاده را کنار موکاپ تحویل بده." },
    ],
  },
]

type Progress = { done: string[]; last: number; started: boolean; scores: Record<string, number> }
const key = "fad-visual-identity-academy-v1"
const empty: Progress = { done: [], last: 0, started: false, scores: {} }
function loadProgress(): Progress {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "{}") as Partial<Progress>
    return { done: Array.isArray(raw.done) ? raw.done : [], last: Number.isInteger(raw.last) ? Math.max(0, raw.last as number) : 0, started: Boolean(raw.started), scores: raw.scores && typeof raw.scores === "object" ? raw.scores as Record<string, number> : {} }
  } catch { return empty }
}

function BrandVisual({ chapter }: { chapter: number }) {
  const labels = ["وعدهٔ روشن", "استراتژی", "نشانه", "پالت", "تایپ", "سیستم", "کاربرد", "راهنما", "پروژهٔ نهایی"]
  const colors = [["#244c3c", "#d5a84c", "#eef0e4"], ["#294a3b", "#dfaa53", "#e9e1d2"], ["#244c3c", "#d5a84c", "#eef0e4"], ["#244c3c", "#d5a84c", "#eee8da"], ["#244c3c", "#d5a84c", "#eee8da"], ["#244c3c", "#d5a84c", "#eee8da"], ["#244c3c", "#d5a84c", "#eee8da"], ["#244c3c", "#d5a84c", "#eee8da"], ["#244c3c", "#d5a84c", "#eee8da"]][chapter]
  return <div className="brand-visual" aria-label={`نمونهٔ آموزشی ${labels[chapter]}`}>
    <div className="brand-visual-head"><span>استودیوی سبزینه</span><small>نمونهٔ هویت بصری آموزشی</small></div>
    <div className={`brand-visual-art art-${chapter}`} style={{ "--brand-main": colors[0], "--brand-accent": colors[1], "--brand-paper": colors[2] } as CSSProperties}>
      <div className="brand-symbol"><i/><b>س</b></div>
      <div className="brand-visual-copy"><strong>{chapter === 4 ? "سادگی، با ریشه" : chapter === 0 ? "از خاک تا خانه" : "طبیعت، نزدیک‌تر"}</strong><span>{labels[chapter]} · برند محصولات طبیعی</span><div className="brand-swatches">{colors.map((color) => <i key={color} style={{ background: color }}/>)}</div></div>
      {chapter >= 5 && <div className="brand-pattern">✳　◌　✳<br/>◌　✳　◌</div>}
    </div>
    <small className="brand-visual-caption">نمونهٔ ساختگی برای تمرین تحلیل و اجرای قواعد هویت</small>
  </div>
}

function chapterExam(chapter: Chapter) {
  return [chapter.quiz, {
    question: `کدام رویکرد در «${chapter.title}» با اصول این فصل سازگارتر است؟`,
    choices: [chapter.good, chapter.bad, "انتخابی بدون توجه به مخاطب و محدودیت‌های اجرا"],
    answer: 0,
    why: chapter.tip,
  }]
}

function BrandProjectPreview({ index }: { index: number }) {
  const names = ["ریشه", "رَستا", "مِهرا", "دیگ‌دون", "هَماوا"]
  return <div className={`brand-project-art brand-project-${index}`}><div className="brand-mock-card"><span className="brand-project-symbol">{["ر", "ر", "م", "د", "هـ"][index]}</span><b>{names[index]}</b><small>هویت از تجربه آغاز می‌شود</small></div><div className="brand-mock-package"><span>{names[index]}</span><i/><small>{["قهوهٔ روزانه", "ساخته‌شده برای ماندن", "مراقبت آگاهانه", "طعم خانه", "ساده‌تر همکاری کن"][index]}</small></div></div>
}

export default function BrandAcademy({ onBack }: { onBack: () => void }) {
  const [screen, setScreen] = useState<"overview" | "lesson">("overview")
  const [index, setIndex] = useState(0)
  const [progress, setProgress] = useState<Progress>(empty)
  const [quizOpen, setQuizOpen] = useState(false)
  const [answer, setAnswer] = useState<number | null>(null)
  const [notice, setNotice] = useState("")
  const [examChapter, setExamChapter] = useState<number | null>(null)
  const [examAnswers, setExamAnswers] = useState<number[]>([])
  const [examSubmitted, setExamSubmitted] = useState(false)
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const allLessons = useMemo(() => chapters.flatMap((chapter, chapterIndex) => chapter.lessons.map((lesson, lessonIndex) => ({ chapter, chapterIndex, lesson, lessonIndex, id: `${chapterIndex}-${lessonIndex}` }))), [])
  const current = allLessons[Math.min(index, allLessons.length - 1)]
  const percent = Math.round(progress.done.length / allLessons.length * 100)
  const examQuestions = examChapter === null ? [] : chapterExam(chapters[examChapter])

  useEffect(() => setProgress(loadProgress()), [])
  useEffect(() => {
    if (screen !== "lesson") return
    const next = { ...progress, last: index, started: true }
    setProgress(next)
    try { localStorage.setItem(key, JSON.stringify(next)) } catch { setNotice("ذخیره‌سازی مرورگر در دسترس نیست؛ پیشرفت فقط تا پایان این نشست می‌ماند.") }
  }, [screen, index])

  function openLesson(nextIndex: number) {
    setIndex(Math.max(0, Math.min(nextIndex, allLessons.length - 1)))
    setScreen("lesson"); setQuizOpen(false); setAnswer(null); setNotice("")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }
  function markDone() {
    const done = progress.done.includes(current.id) ? progress.done : [...progress.done, current.id]
    const next = { ...progress, done, last: index, started: true }
    setProgress(next)
    try { localStorage.setItem(key, JSON.stringify(next)); setNotice("درس تکمیل شد و پیشرفتت ذخیره شد.") }
    catch { setNotice("درس تکمیل شد؛ امکان ذخیره در مرورگر وجود نداشت.") }
  }
  function openExam(chapterIndex: number) {
    setExamChapter(chapterIndex); setExamAnswers([]); setExamSubmitted(false)
  }
  function submitExam() {
    if (examChapter === null || examAnswers.length !== examQuestions.length) return
    const score = Math.round(examQuestions.reduce((sum, question, questionIndex) => sum + (examAnswers[questionIndex] === question.answer ? 1 : 0), 0) / examQuestions.length * 100)
    const next = { ...progress, scores: { ...progress.scores, [examChapter]: score } }
    setProgress(next); setExamSubmitted(true)
    try { localStorage.setItem(key, JSON.stringify(next)) } catch { setNotice("امتیاز محاسبه شد؛ ذخیره‌سازی مرورگر در دسترس نیست.") }
  }
  function startProject(projectIndex: number) {
    setSelectedProject(projectIndex)
    openLesson(allLessons.findIndex((lesson) => lesson.chapterIndex === 8))
    setNotice(`بریف «${practiceProjects[projectIndex].name}» را برای پروژهٔ پایانی انتخاب کن.`)
  }

  return <div className="foundations-page brand-academy-page" dir="rtl">
    <header className="foundations-top"><button className="foundation-back" onClick={screen === "lesson" ? () => setScreen("overview") : onBack}>← {screen === "lesson" ? "بازگشت به نقشهٔ راه" : "بازگشت به آکادمی‌ها"}</button><div className="foundation-brand"><span>FAD</span><small>آموزش طراحی</small></div><span className="foundation-top-label">مسیر یادگیری · هویت بصری</span></header>
    {screen === "overview" ? <div className="foundations-wrap">
      <section className="foundation-hero brand-hero"><div><span className="foundation-eyebrow">آکادمی تخصصی · از استراتژی تا راهنمای برند</span><h1>طراحی <em>هویت بصری</em></h1><p>یاد بگیر یک سیستم منسجم و کاربردی برای برند بسازی؛ از شناخت مخاطب و جایگاه تا لوگو، رنگ، کاربردها و Brand Guideline.</p><div className="foundation-meta"><span>۹ فصل</span><span>{allLessons.length} درس کاربردی</span><span>مبتدی تا پیشرفته</span></div></div><div className="foundation-art brand-hero-art"><i/><b/><span/><small>BRAND<br/>WITH<br/>PURPOSE</small></div></section>
      <div className="foundation-progress-card"><div><b>پیشرفت مسیر</b><span>{progress.done.length} از {allLessons.length} درس تکمیل شده · {percent}٪</span></div><div className="foundation-track"><i style={{ width: `${percent}%` }}/></div>{progress.started && <button className="brand-resume" onClick={() => openLesson(progress.last)}>ادامه از آخرین درس ←</button>}</div>
      <section className="brand-intro"><div><span>چرا هویت بصری مهم است؟</span><h2>برندت را در هر نقطهٔ تماس قابل‌شناسایی کن</h2><p>هویت بصری کمک می‌کند مخاطب برند را تشخیص دهد، پیام را سریع‌تر بفهمد و تجربه‌ای یکپارچه از وب‌سایت و شبکه‌های اجتماعی تا بسته‌بندی و فضای فیزیکی داشته باشد. این دوره با یک برند فرضی به نام «سبزینه» مثال‌ها را قدم‌به‌قدم نشان می‌دهد.</p></div><BrandVisual chapter={0}/></section>
      <div className="brand-path-heading"><div><span>نقشهٔ راه آموزشی</span><h2>از شناخت تا ارائهٔ پروژه</h2></div><small>برای یادگیری بهتر، فصل‌ها را به‌ترتیب دنبال کن.</small></div>
      <div className="brand-chapter-grid">{chapters.map((chapter, chapterIndex) => <section className="brand-chapter-card" key={chapter.title}><div className="brand-chapter-card-head"><span>{String(chapterIndex + 1).padStart(2, "0")}</span><div><small>{chapter.level} · {chapter.lessons.length} درس</small><h3>{chapter.title}</h3></div><b>{chapter.lessons.filter((_, lessonIndex) => progress.done.includes(`${chapterIndex}-${lessonIndex}`)).length}/{chapter.lessons.length}</b></div><p>{chapter.intro}</p><div className="brand-chapter-lessons">{chapter.lessons.map((lesson, lessonIndex) => { const lessonIndexGlobal = allLessons.findIndex((item) => item.id === `${chapterIndex}-${lessonIndex}`); return <button key={lesson.title} onClick={() => openLesson(lessonIndexGlobal)}><span>{progress.done.includes(`${chapterIndex}-${lessonIndex}`) ? "✓" : String(lessonIndex + 1).padStart(2, "0")}</span><b>{lesson.title}</b><i>←</i></button> })}</div><button className="brand-open-chapter" onClick={() => openLesson(allLessons.findIndex((item) => item.chapterIndex === chapterIndex))}>شروع فصل ←</button></section>)}</div>
      <section className="brand-exams"><div className="brand-path-heading"><div><span>سنجش یادگیری</span><h2>آزمون پایان فصل</h2></div><small>هر آزمون دو پرسش دارد؛ امتیاز هر فصل ذخیره می‌شود.</small></div><div className="brand-exam-grid">{chapters.map((chapter, chapterIndex) => <article key={chapter.title}><span>فصل {chapterIndex + 1}</span><b>{chapter.title}</b><small>{progress.scores[chapterIndex] === undefined ? "هنوز شرکت نکرده‌ای" : `آخرین امتیاز: ${progress.scores[chapterIndex]}٪`}</small><button onClick={() => openExam(chapterIndex)}>{progress.scores[chapterIndex] === undefined ? "شروع آزمون" : "آزمون دوباره"}</button></article>)}</div></section>
      <BrandTools />
      <section className="brand-practice-projects"><div className="brand-path-heading"><div><span>تمرین پروژه‌محور</span><h2>پنج بریف برای تمرین یک هویت منسجم</h2></div><small>برای هر پروژه، بریف، مخاطب، ویژگی‌ها و خروجی‌ها مشخص‌اند.</small></div><div className="brand-project-grid">{practiceProjects.map((project, projectIndex) => <article className="brand-project-card" key={project.name}><BrandProjectPreview index={projectIndex}/><div className="brand-project-copy"><span>{project.type}</span><h3>{project.name}</h3><p>{project.brief}</p><dl><dt>مخاطب هدف</dt><dd>{project.audience}</dd><dt>ویژگی‌های برند</dt><dd>{project.traits}</dd><dt>خروجی مورد انتظار</dt><dd>{project.deliverables}</dd></dl><button onClick={() => startProject(projectIndex)}>شروع این تمرین ←</button></div></article>)}</div></section>
      <section className="brand-capstone"><span>پروژهٔ پایانی</span><h2>از مسئله تا ارائهٔ یک هویت کامل</h2><p>در پایان مسیر، برای یک برند فرضی Brief، Moodboard، لوگو، سیستم رنگ و تایپ، عناصر گرافیکی، کاربردها و دفترچهٔ راهنما می‌سازی و تصمیم‌هایت را ارائه می‌کنی.</p><button onClick={() => openLesson(allLessons.length - 1)}>رفتن به پروژهٔ نهایی ←</button></section>
      {examChapter !== null && <div className="brand-modal-backdrop" onClick={() => setExamChapter(null)}><section className="brand-exam-dialog" role="dialog" aria-modal="true" aria-labelledby="brand-exam-title" onClick={(event) => event.stopPropagation()}><button className="brand-modal-close" aria-label="بستن آزمون" onClick={() => setExamChapter(null)}>×</button><span>آزمون فصل {examChapter + 1}</span><h2 id="brand-exam-title">{chapters[examChapter].title}</h2><p>برای ثبت نتیجه، به هر دو پرسش پاسخ بده.</p>{examQuestions.map((question, questionIndex) => <fieldset className="brand-exam-question" key={question.question}><legend>{questionIndex + 1}. {question.question}</legend>{question.choices.map((choice, choiceIndex) => <label key={choice} className={examSubmitted ? (choiceIndex === question.answer ? "exam-right" : examAnswers[questionIndex] === choiceIndex ? "exam-wrong" : "") : ""}><input type="radio" name={`exam-${examChapter}-${questionIndex}`} checked={examAnswers[questionIndex] === choiceIndex} disabled={examSubmitted} onChange={() => setExamAnswers((old) => { const next = [...old]; next[questionIndex] = choiceIndex; return next })}/><span>{choice}</span></label>)}{examSubmitted && <small>{question.why}</small>}</fieldset>)}{examSubmitted ? <div className="brand-exam-result"><b>امتیاز این نوبت: {Math.round(examQuestions.reduce((sum, question, questionIndex) => sum + (examAnswers[questionIndex] === question.answer ? 1 : 0), 0) / examQuestions.length * 100)}٪</b><button onClick={() => { setExamAnswers([]); setExamSubmitted(false) }}>شرکت دوباره</button></div> : <button className="brand-tool-primary" disabled={examAnswers.length !== examQuestions.length} onClick={submitExam}>ثبت پاسخ و دیدن امتیاز</button>}</section></div>}
    </div> : <div className="foundations-wrap brand-lesson-wrap"><div className="brand-learning-layout"><aside className="foundation-sidebar brand-sidebar"><div className="foundation-sidebar-title"><div><b>نقشهٔ راه</b><small>هویت بصری · {percent}٪ تکمیل</small></div><span>{progress.done.length}/{allLessons.length}</span></div><div className="foundation-track"><i style={{ width: `${percent}%` }}/></div><nav className="foundation-lessons" aria-label="فهرست درس‌های هویت بصری">{chapters.map((chapter, chapterIndex) => <div key={chapter.title}><small className="brand-nav-chapter">فصل {chapterIndex + 1} · {chapter.title}</small>{chapter.lessons.map((lesson, lessonIndex) => { const itemIndex = allLessons.findIndex((item) => item.id === `${chapterIndex}-${lessonIndex}`); return <button key={lesson.title} className={`foundation-lesson-link ${index === itemIndex ? "selected" : ""}`} onClick={() => openLesson(itemIndex)}><span className="foundation-step">{progress.done.includes(`${chapterIndex}-${lessonIndex}`) ? "✓" : String(lessonIndex + 1).padStart(2, "0")}</span><span><b>{lesson.title}</b><small>{chapter.level}</small></span></button> })}</div>)}</nav></aside>
      <main className="foundation-content"><div className="foundation-breadcrumb">آکادمی‌ها <span>›</span> هویت بصری <span>›</span> فصل {current.chapterIndex + 1} · درس {index + 1}</div><article className="foundation-article"><div className="foundation-article-head"><span className="foundation-chip">{current.chapter.level} · فصل {current.chapterIndex + 1}</span><span className="foundation-duration">درس {index + 1} از {allLessons.length}</span></div><h2>{current.lesson.title}</h2><p className="foundation-intro">{current.lesson.focus}</p><BrandVisual chapter={current.chapterIndex}/><section className="foundation-section"><h3>مفهوم و کاربرد</h3><p>{current.chapter.intro}</p><p>در این درس، «{current.lesson.title}» را برای برند {selectedProject === null ? "فرضی سبزینه" : practiceProjects[selectedProject].name} به یک تصمیم قابل‌اجرا تبدیل کن. ابتدا نیاز مخاطب و محل استفاده را مشخص کن؛ سپس انتخابت را با شخصیت برند، خوانایی و امکان تولید بسنج.</p></section><section className="foundation-section"><h3>مراحل اجرا</h3><ol>{current.chapter.steps.map((step) => <li key={step}>{step}</li>)}</ol></section><div className="brand-example-pair"><div className="brand-example-good"><b>✓ نمونهٔ درست</b><p>{current.chapter.good}</p></div><div className="brand-example-bad"><b>× نمونهٔ نادرست</b><p>{current.chapter.bad}</p></div></div><div className="foundation-takeaway"><b>نکتهٔ حرفه‌ای</b><p>{current.chapter.tip}</p></div><div className="foundation-exercise"><div><span>تمرین عملی</span><h3>حالا نوبت توست</h3></div><p>{current.chapter.exercise} در پایان، یک جمله بنویس که توضیح دهد این خروجی چگونه به وعده و شخصیت برند پاسخ می‌دهد.</p></div><div className="brand-summary"><b>جمع‌بندی درس</b><p>{current.chapter.summary}</p></div><section className="foundation-quiz"><div className="foundation-quiz-head"><div><span>مرور یادگیری</span><h3>آزمون کوتاه</h3></div><button onClick={() => { setQuizOpen((open) => !open); setAnswer(null) }}>{quizOpen ? "بستن آزمون" : "شروع آزمون"}</button></div>{quizOpen && <div className="foundation-question"><b>{current.chapter.quiz.question}</b><div className="foundation-choices">{current.chapter.quiz.choices.map((choice, choiceIndex) => <button key={choice} className={answer === choiceIndex ? (choiceIndex === current.chapter.quiz.answer ? "correct" : "incorrect") : ""} onClick={() => setAnswer(choiceIndex)}>{choice}</button>)}</div>{answer !== null && <p className={answer === current.chapter.quiz.answer ? "quiz-correct" : "quiz-incorrect"}>{answer === current.chapter.quiz.answer ? "پاسخ درست است. " : "این پاسخ درست نیست. "}{current.chapter.quiz.why}</p>}</div>}</section>{notice && <p className="foundation-notice" role="status">{notice}</p>}<div className="foundation-footer-actions"><button className="foundation-prev" disabled={index === 0} onClick={() => openLesson(index - 1)}>← درس قبلی</button><button className="foundation-done" onClick={markDone}>{progress.done.includes(current.id) ? "✓ درس تکمیل شده" : "علامت‌گذاری به‌عنوان تکمیل‌شده"}</button><button className="foundation-next" disabled={index === allLessons.length - 1} onClick={() => openLesson(index + 1)}>درس بعدی ←</button></div></article></main></div></div>}
  </div>
}
