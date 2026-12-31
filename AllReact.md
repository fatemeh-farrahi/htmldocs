<div dir="rtl" align="right">

# مرجع تشریحی Grade 9 و Technical Lead — React Frontend

**430 سؤال و جواب | ۲۰ سؤال اصلی آزمون با جواب کامل | ۱۸۷ سؤال جدید Lead و Grade 9**

این نسخه شامل ۲۰ سؤال واقعی آزمون قبلی با پاسخ‌های کامل فایل ارسالی (شماره‌های ۱ تا ۱۰ و ۲۵ تا ۳۴)، ۲۲۳ سؤال تمرینی نسخه قبلی و ۱۸۷ سؤال جدید سطح Technical Lead و Grade 9 است. جواب‌های اصلی بدون بازنویسی حفظ شده‌اند. سؤال‌های تمرینی پیش‌بینی موضوعی هستند، نه سؤال‌های قطعی آزمون. معیار رسمی Grade 9 در فایل‌ها ارائه نشده است.

برای جواب دو دقیقه‌ای: اول اصل مشکل و دلیلش را بگو، بعد راه‌حل عملی و ابزار تشخیص یا تست را اضافه کن. اگر سؤال مقایسه‌ای است، معیار انتخاب و محدودیت هر گزینه را هم بگو.

**روش جست‌وجو:** با Ctrl+F عبارت کوتاه انگلیسی یا فارسی مثل Memory Leak، تست، requestId، registry، INP، CORS و Service Worker را پیدا کن.

## فهرست

- آزمون قبلی — سؤال و جواب اصلی (OLD): 20 سؤال — اولویت مطالعه
- Technical Lead — تصمیم‌گیری و رهبری فنی (LEAD): 30 سؤال — اولویت مطالعه
- System Design و معماری پیشرفته Grade 9 (SYS): 26 سؤال — اولویت مطالعه
- React پیشرفته — رفتار داخلی و Concurrent UI (RADV): 25 سؤال — اولویت مطالعه
- تست پیشرفته و طراحی استراتژی کیفیت (QADV): 24 سؤال — اولویت مطالعه
- Performance Engineering و تحلیل Production (PERF2): 20 سؤال — اولویت مطالعه
- Production، Incident Management و امنیت پیشرفته (OPS): 24 سؤال — اولویت مطالعه
- جاوااسکریپت و TypeScript سطح معماری (ADVJS): 20 سؤال — اولویت مطالعه
- دسترس‌پذیری، PWA و تاب‌آوری در مقیاس تیم (ADVUX): 18 سؤال — اولویت مطالعه
- تست و کیفیت نرم‌افزار (TEST): 24 سؤال — اولویت مطالعه
- جاوااسکریپت پیشرفته (JS): 29 سؤال — اولویت مطالعه
- عملکرد و بهینه‌سازی (PERF): 23 سؤال — اولویت مطالعه
- درخواست شبکه، هم‌زمانی و Cache (DATA): 15 سؤال — اولویت مطالعه
- امنیت رابط کاربری (SEC): 15 سؤال — اولویت مطالعه
- دسترس‌پذیری و ورودی‌ها (A11Y): 15 سؤال — اولویت مطالعه
- PWA و Service Worker (PWA): 12 سؤال — اولویت مطالعه
- معماری، Registry و مقیاس‌پذیری (ARCH): 23 سؤال — اولویت مطالعه
- راه‌اندازی، تحویل و CI/CD (DEPLOY): 9 سؤال — اولویت مطالعه
- سناریوهای کد و رفع باگ (CODE): 12 سؤال — اولویت مطالعه
- React و مدیریت state (REACT): 19 سؤال — تکمیلی
- TypeScript پیشرفته (TS): 12 سؤال — تکمیلی
- وب، شبکه و Routing (WEB): 15 سؤال — تکمیلی

---

## Technical Lead — تصمیم‌گیری و رهبری فنی (LEAD)


### LEAD-01 — وقتی تیم درباره انتخاب Redux یا Zustand به توافق نمی‌رسد چطور به عنوان Tech Lead تصمیم می‌گیرید؟

اول نیاز واقعی را مشخص می‌کنم: اشتراک state، debug، middleware و تجربه تیم. روی یک use case واقعی spike کوچک می‌زنیم و هزینه نگهداری و migration را مقایسه می‌کنیم. تصمیم نهایی و دلیل رد گزینه‌ها را در ADR ثبت می‌کنم، نه اینکه صرفاً ابزار موردعلاقه‌ام را تحمیل کنم.

**کلیدواژه‌ها:** Tech Lead RFC ADR technical decision state management trade-off


### LEAD-02 — چگونه یک RFC فنی را از پیشنهاد تا تایید پیش می‌برید؟

RFC را با مسئله، محدودیت‌ها، اهداف، موارد خارج از scope، گزینه‌ها، trade-off و برنامه rollout می‌نویسم. از تیم‌های متاثر بازخورد زمان‌دار می‌گیرم و اختلاف‌های مهم را با experiment حل می‌کنم. تصمیم و owner و تاریخ بازبینی را به ADR منتقل می‌کنم.

**کلیدواژه‌ها:** RFC Request for Comments architecture review decision


### LEAD-03 — چطور از تصمیم‌های معماری هیجانی و Over Engineering جلوگیری می‌کنید؟

برای هر abstraction می‌پرسم چه مشکل فعلی را حل می‌کند و آیا هزینه یادگیری و عملیاتش می‌ارزد. ابتدا ساده‌ترین راه قابل تغییر را انتخاب می‌کنم و معیارهایی مثل وابستگی بین فیچرها، زمان build و defect را می‌سنجم. اگر شواهد رشد و تکرار واقعی بود پیچیدگی را اضافه می‌کنم.

**کلیدواژه‌ها:** YAGNI KISS overengineering architecture fitness functions


### LEAD-04 — برای بدهی فنی یک پروژه React قدیمی چه برنامه‌ای می‌چینید؟

بدهی‌ها را بر اساس ریسک، تکرار باگ، هزینه تغییر و تاثیر کاربر فهرست می‌کنم؛ امنیت و خرابی production اولویت دارند. هر مورد را به outcome و effort وصل می‌کنم و در هر sprint بخشی را کنار feature مرتبط اصلاح می‌کنم. قبل refactor تست regression می‌گذارم و روند کاهش خطا یا زمان تغییر را می‌سنجم.

**کلیدواژه‌ها:** Technical Debt legacy refactoring prioritization debt backlog


### LEAD-05 — اگر Product Manager فیچر فوری بخواهد ولی کیفیت و امنیت در خطر باشد چه می‌کنید؟

اثر ریسک را با مثال و هزینه قابل فهم توضیح می‌دهم؛ امنیت حیاتی را حذف نمی‌کنم. نسخه کوچک‌تر feature، flag rollout یا تحویل مرحله‌ای پیشنهاد می‌دهم. موارد موقت کم‌ریسک را با تاریخ رفع و owner ثبت می‌کنم تا تصمیم پنهانی به بدهی دائمی تبدیل نشود.

**کلیدواژه‌ها:** Tech Lead product stakeholder scope quality risk negotiation


### LEAD-06 — چگونه Definition of Done یک تیم فرانت‌اند Senior را تعریف می‌کنید؟

Done یعنی معیار پذیرش پاس شده، typecheck و lint و تست متناسب موفق، review انجام شده و وضعیت loading/error و keyboard پوشش داده شده. برای مسیر حساس monitoring و rollback و مستند تغییر هم ضروری است. DoD را متناسب با ریسک تعریف می‌کنم نه چک‌لیست طولانی یکسان برای هر تغییر.

**کلیدواژه‌ها:** DoD quality gate acceptance criteria test accessibility observability


### LEAD-07 — چطور Code Review مؤثر انجام می‌دهید بدون اینکه تیم کند شود؟

اول correctness، security، failure path و اثر تغییر روی معماری را بررسی می‌کنم. style خودکار را به lint/formatter می‌سپارم. ایراد blocker را از پیشنهاد اختیاری جدا می‌کنم و دلیلش را توضیح می‌دهم. PR کوچک، template و SLA توافقی review کمک می‌کند بازخورد سریع و آموزشی باشد.

**کلیدواژه‌ها:** Code Review pull request PR quality feedback standards


### LEAD-08 — چطور Bus Factor تیم فرانت را بالا می‌برید؟

برای بخش حساس حداقل دو نفر آشنا لازم است. مالکیت را با pair/mob programming، rotation مرور کد و runbook منتقل می‌کنم. CODEOWNERS نباید یک نفر را گلوگاه کند. تست می‌کنم آیا نفر دیگر می‌تواند بدون حضور نویسنده release یا incident را مدیریت کند.

**کلیدواژه‌ها:** Bus Factor knowledge sharing pair programming ownership


### LEAD-09 — چطور دانش یک Senior Developer را به کل تیم منتقل می‌کنید؟

به جای اینکه همیشه خودم کد سخت را بنویسم، مسئله را با teammate تحلیل و pair می‌کنم، سپس اجازه می‌دهم خودش تصمیم و PR را انجام دهد. بازخورد مشخص و قابل اجرا می‌دهم و تصمیم‌های تکراری را به guideline و مثال واقعی تبدیل می‌کنم. موفقیت یعنی افراد مستقل‌تر شوند.

**کلیدواژه‌ها:** Mentoring coaching knowledge transfer learning


### LEAD-10 — اگر عضو تیم همیشه PR بسیار بزرگ می‌فرستد چه راهکاری دارید؟

اول علت را می‌پرسم؛ شاید feature قابل شکستن نیست یا فرایند branch مشکل دارد. کار را به تغییر contract، refactor بدون رفتار، feature behind flag و integration تقسیم می‌کنم. PR کوچک‌تر review و rollback ساده‌تری دارد ولی مسیر merge باید با test و feature flag امن بماند.

**کلیدواژه‌ها:** PR size incremental delivery review lead


### LEAD-11 — چگونه استانداردهای فنی را بین چند تیم بدون Micromanagement اجرا می‌کنید؟

موارد ضروری مثل امنیت، boundary، CI و accessibility را به tooling قابل استفاده مثل template، lint rule و reusable pipeline تبدیل می‌کنم. برای بقیه تصمیم‌ها تیم‌ها آزادی دارند و استثنا با ADR ثبت می‌شود. از بازخورد تیم‌ها استفاده می‌کنم تا استاندارد مانع delivery نشود.

**کلیدواژه‌ها:** Engineering standards paved road platform governance


### LEAD-12 — چگونه Architecture Governance را عملی و سبک نگه می‌دارید؟

مرزهای مهم را با تست معماری مثل dependency-cruiser یا module boundary enforce می‌کنم. تصمیم بزرگ نیاز به ADR و review تیم‌های متاثر دارد، نه تایید مرکزی همه PRها. metric نقض boundary و زمان review را می‌گیرم و اگر فرایند کند شد بازطراحی می‌کنم.

**کلیدواژه‌ها:** Architecture Governance fitness function boundary ADR architecture council


### LEAD-13 — چطور Code Ownership را در Monorepo تعریف می‌کنید؟

برای هر domain و package owner مشخص می‌کنم و CODEOWNERS برای review تغییر حساس می‌گذارم. interface عمومی package و مسیر contribution را مستند می‌کنم. اگر چند تیم درگیرند مسئول نهایی release و incident باید معلوم باشد ولی مالکیت به معنی منع contribution نیست.

**کلیدواژه‌ها:** CODEOWNERS domain ownership monorepo team topology


### LEAD-14 — چطور بین تیم Backend و Frontend قرارداد API را هماهنگ می‌کنید؟

قبل پیاده‌سازی روی shape، error code، pagination، auth و سناریوهای failure توافق می‌کنم. OpenAPI یا contract نمونه در repo و mock قابل اجرا می‌گذاریم تا تیم‌ها مستقل پیش بروند. تغییر breaking با version/deprecation و contract test در CI کنترل می‌شود.

**کلیدواژه‌ها:** API contract collaboration OpenAPI versioning contract test


### LEAD-15 — چگونه تخمین پروژه‌ای با ابهام زیاد را به ذی‌نفعان می‌گویید؟

مسئله را به deliverableهای کوچک و ریسک‌های ناشناخته تقسیم می‌کنم. برای ناشناخته spike با timebox می‌گذارم و تخمین را بازه‌ای با فرض‌ها و وابستگی‌ها اعلام می‌کنم. milestone قابل مشاهده می‌سازم و بعد از شواهد جدید تخمین را update می‌کنم، نه قول عدد قطعی.

**کلیدواژه‌ها:** Estimation uncertainty spike risk milestone delivery


### LEAD-16 — چطور بین بازنویسی کامل و Refactor تدریجی تصمیم می‌گیرید؟

اول می‌سنجم مشکل از معماری غیرقابل تغییر است یا بخش‌های مشخص. بازنویسی کامل parity، باگ پنهان و توقف توسعه ایجاد می‌کند. معمولاً با تست رفتار موجود و Strangler migration فیچر به فیچر پیش می‌روم؛ اگر rewrite لازم باشد scope و coexistence و rollback را از قبل تعریف می‌کنم.

**کلیدواژه‌ها:** rewrite vs refactor Strangler Fig migration legacy


### LEAD-17 — چگونه موفقیت یک Refactor معماری را اندازه می‌گیرید؟

قبل شروع baseline مثل زمان اضافه کردن feature، affected packages، defect rate و CI time ثبت می‌کنم. بعد از refactor همان سناریو را اندازه می‌گیرم. تعداد خطوط یا حذف کلاس به تنهایی موفقیت نیست؛ کاهش ریسک و ساده‌تر شدن تغییر بدون افت UX و performance معیار است.

**کلیدواژه‌ها:** Architecture metric lead time coupling regression maintenance


### LEAD-18 — اگر تیم به خاطر پوشش تست کم از تغییر می‌ترسد از کجا شروع می‌کنید؟

اول جریان‌های حیاتی و پرتغییر را مشخص می‌کنم و characterization test روی رفتار موجود می‌نویسم. seamهای مناسب برای جدا کردن dependency می‌سازم و هنگام bug fix تست regression اضافه می‌کنم. اصرار به پوشش ۱۰۰ درصد از روز اول ندارم؛ معیار، اطمینان تغییر در قسمت‌های پرریسک است.

**کلیدواژه‌ها:** Legacy testing characterization test risk coverage


### LEAD-19 — چگونه تست و lint اجباری را بدون کاهش سرعت توسعه اجرا می‌کنید؟

formatter و lint سریع را local و CI قرار می‌دهم؛ typecheck و تست affected را parallel اجرا می‌کنم. E2E مسیر حیاتی gate و suite گسترده‌تر scheduled است. failure باید log روشن و reproducible داشته باشد. bypass فقط با سیاست روشن و ثبت ریسک مجاز است.

**کلیدواژه‌ها:** quality gates fast feedback precommit CI


### LEAD-20 — به عنوان Tech Lead اگر عضو تیم راه‌حلی برخلاف نظر شما پیشنهاد کند چه می‌کنید؟

اول مسئله و معیار انتخاب را مشترک می‌کنم، نه سلیقه فردی. اگر راه‌حل قابل برگشت است اجازه experiment کوچک می‌دهم؛ برای تصمیم پرهزینه RFC و شواهد می‌خواهم. نتیجه را مستند می‌کنم و بعد از تصمیم مشترک، تیم را متحد نگه می‌دارم.

**کلیدواژه‌ها:** technical disagreement conflict resolution evidence


### LEAD-21 — چگونه Tech Radar برای تیم خود طراحی می‌کنید؟

ابزارها را با دسته adopt برای راه‌حل اثبات‌شده، trial برای تجربه محدود، assess برای تحقیق و hold برای موارد نامناسب مشخص می‌کنم. هر انتخاب owner، کاربرد و معیار پذیرش دارد. radar را دوره‌ای بر اساس تجربه واقعی تیم update می‌کنم، نه تعداد ستاره GitHub.

**کلیدواژه‌ها:** Technology Radar adopt trial assess hold dependency


### LEAD-22 — چطور انتخاب کتابخانه جدید را از نظر فنی ارزیابی می‌کنید؟

نیاز واقعی، هزینه پیاده‌سازی خودمان، API و TypeScript، accessibility، اندازه bundle، وضعیت نگهداری، license و امنیت را مقایسه می‌کنم. روی سناریوی سخت PoC می‌سازم و هزینه migration و جایگزینی را هم می‌سنجم. popularity به تنهایی دلیل کافی نیست.

**کلیدواژه‌ها:** dependency evaluation bundle security license maintenance compatibility


### LEAD-23 — چگونه یک پروژه چندتیمی را از وابستگی متقابل زمان انتشار خلاص می‌کنید؟

مرزهای domain و API پایدار را تعیین می‌کنم، تغییر API را سازگار و مرحله‌ای انجام می‌دهم و contract test می‌گذارم. با feature flag و deployment مستقل تیم‌ها لازم نیست release هم‌زمان داشته باشند. استقلال را با کاهش coordinated release می‌سنجم.

**کلیدواژه‌ها:** team autonomy independent delivery backwards compatibility contract


### LEAD-24 — چطور برای Feature جدید معیار پذیرفتن Performance تعیین می‌کنید؟

قبل توسعه سناریوی کاربر، دستگاه و شبکه هدف را مشخص می‌کنم. بودجه LCP/INP، JS و زمان API را روی baseline توافقی تعریف می‌کنم. در CI سناریوی ثابت و در production RUM داریم. اگر بودجه نقض شد علت و trade-off را قبل پذیرش بررسی می‌کنیم.

**کلیدواژه‌ها:** acceptance performance budget baseline SLA NFR


### LEAD-25 — چطور به تیم یاد می‌دهید پاسخ‌های فنی را بر پایه شواهد بدهند؟

یک فرضیه و روش اندازه‌گیری تعریف می‌کنیم، داده baseline می‌گیریم و فقط یک تغییر کنترل‌شده انجام می‌دهیم. نتیجه و شرایط تست را در PR یا ADR می‌نویسیم. اگر اختلافی نبود راه ساده‌تر را نگه می‌داریم. این رویکرد بهتر از تصمیم بر اساس «شنیدم این سریع‌تر است» است.

**کلیدواژه‌ها:** engineering culture evidence profiling benchmark hypothesis


### LEAD-26 — چگونه Postmortem بدون سرزنش برگزار می‌کنید؟

تایم‌لاین، اثر روی کاربر و شرایطی که خطا ممکن شد را از log و گفتگو جمع می‌کنم. دنبال نقص سیستم و فرایند می‌گردم نه مقصر فردی. اقدام اصلاحی با owner، موعد و تست یا alert قابل سنجش تعریف می‌کنم و تا بسته شدن پیگیری می‌کنم.

**کلیدواژه‌ها:** blameless postmortem incident root cause action items


### LEAD-27 — چگونه بین نیاز به تحویل سریع و قابلیت نگهداری معماری موازنه برقرار می‌کنید؟

مسیر حیاتی، امنیت و قرارداد پایدار را از همان ابتدا درست طراحی می‌کنم، ولی abstraction عمومی را تا وقتی نیاز واقعی نداریم عقب می‌اندازم. feature را در vertical slice کوچک با test تحویل می‌دهم. تصمیم موقت و تاریخ بازبینی را ثبت می‌کنم تا سرعت امروز هزینه پنهان فردا نشود.

**کلیدواژه‌ها:** trade-off maintainability incremental delivery tech debt


### LEAD-28 — چطور برای یک Feature پیچیده Design Review فنی برگزار می‌کنید؟

قبل جلسه مسئله، flow داده، component tree، dependency، API contract و failure mode را به اشتراک می‌گذارم. موضوع‌های پرریسک مثل auth، latency و migration را در جلسه تصمیم می‌گیریم. خروجی diagram و ADR، taskهای قابل تست و مسائل باز با owner است.

**کلیدواژه‌ها:** high level design low level design design review sequence diagram


### LEAD-29 — چگونه یک Roadmap فنی شش‌ماهه برای Frontend تهیه می‌کنید؟

اول pain point کاربر و تیم را با داده مثل incident، lead time و performance مشخص می‌کنم. initiativeها را بر اساس impact/risk/effort مرتب می‌کنم و milestone نتیجه‌محور می‌گذارم؛ مثلاً کاهش build time نه فقط مهاجرت به ابزار جدید. هر ماه بر اساس داده واقعی roadmap را بازنگری می‌کنم.

**کلیدواژه‌ها:** technical roadmap outcomes technical debt platform strategy


### LEAD-30 — چطور Release یک تغییر حساس با چند ذی‌نفع را هماهنگ می‌کنید؟

قبل release معیار go/no-go، مالک rollback، وضعیت contract و migration، تست staging و metricهای guardrail را مشخص می‌کنم. rollout را مرحله‌ای انجام می‌دهم و وضعیت را به stakeholderها می‌گویم. اگر آستانه خطا رد شد rollout را متوقف و rollback می‌کنم؛ جلسه تایید جای تست واقعی نیست.

**کلیدواژه‌ها:** release readiness go no-go signoff rollback stakeholder


---

## System Design و معماری پیشرفته Grade 9 (SYS)


### SYS-01 — برای داشبوردی با صدها Widget مستقل چه معماری پیشنهاد می‌کنید؟

shell مسئول layout و auth و registry است؛ هر widget contract، query key، loader و Error Boundary مستقل دارد. برای منابع مشترک dedup و cache، برای widget خارج viewport lazy load می‌گذارم. permission سمت سرور و subscription cleanup و budget هر widget را تعریف و با تست failure مستقل بررسی می‌کنم.

**کلیدواژه‌ها:** dashboard system design plugin registry isolation cache


### SYS-02 — چگونه برای فرم ساز داینامیک با JSON Schema معماری طراحی می‌کنید؟

schema نسخه‌دار را validate می‌کنم و نوع field را از registry مجاز به component map می‌کنم. renderer از validation و persistence جداست؛ fieldهای conditional dependency روشن و cycle check دارند. unknown type fallback، runtime validation و server validation لازم است. schema را برای اجرای کد دلخواه trusted نمی‌دانم.

**کلیدواژه‌ها:** dynamic form JSON Schema registry form builder renderer


### SYS-03 — چگونه یک Design System برای چند برند و theme طراحی می‌کنید؟

token پایه مثل رنگ و spacing را از token معنایی مثل surface و danger جدا می‌کنم. component از semantic token استفاده می‌کند و هر برند mapping خودش را دارد. CSS variables برای runtime theme خوب‌اند. Storybook در حالت dark/light، RTL و contrast تست می‌شود و تغییر token breaking version می‌گیرد.

**کلیدواژه‌ها:** multi-brand design system tokens CSS variables theming


### SYS-04 — برای اپ چندمستاجری چه مدل جداسازی داده سمت فرانت در نظر می‌گیرید؟

tenant فعال از session معتبر و permission سرور تعیین می‌شود. cache key، storage و subscription را با tenant namespace جدا می‌کنم، هنگام تغییر tenant موارد pending را abort و cache خصوصی را پاک یا partition می‌کنم. UI تنها مرز امنیت نیست؛ backend روی هر resource authorization دارد.

**کلیدواژه‌ها:** Multi tenant tenancy isolation cache queryKey auth route


### SYS-05 — معماری BFF چه زمانی برای برنامه React توصیه می‌شود؟

اگر UI چند سرویس را با round trip زیاد مصرف می‌کند یا contract سرویس‌ها برای صفحه نامناسب است، BFF می‌تواند aggregation، auth session و DTO مناسب فراهم کند. secret در سرور می‌ماند. هزینه نگهداری سرویس اضافه و failure point را می‌سنجم؛ برای CRUD ساده مستقیم API کافی است.

**کلیدواژه‌ها:** Backend for Frontend BFF API gateway aggregation auth


### SYS-06 — چطور UI یک فرایند چندمرحله‌ای مثل ثبت سفارش را مدل می‌کنید؟

state machine با مراحل مجاز و transition مشخص می‌سازم؛ هر مرحله validation خودش را دارد. draft را با سیاست privacy ذخیره و هنگام resume نسخه و validity را بررسی می‌کنم. submit نهایی idempotent است، سرور ترتیب و مجوز را تایید می‌کند و مسیر برگشت و failure در E2E پوشش دارد.

**کلیدواژه‌ها:** wizard multi-step workflow state machine resume validation


### SYS-07 — چطور یک جدول Enterprise با فیلتر، sort و export طراحی می‌کنید؟

فیلتر و sort قابل share را در URL نگه می‌دارم، query key را براساس پارامترها می‌سازم و عملیات سنگین را server-side می‌برم. برای ردیف زیاد virtualize می‌کنم. selection با ID پایدار است. export حجیم را job سمت سرور با progress و authorization انجام می‌دهم، نه کل داده در حافظه مرورگر.

**کلیدواژه‌ها:** data grid server pagination virtualization query state export


### SYS-08 — چگونه معماری یک Notification Center بلادرنگ را طراحی می‌کنید؟

ابتدا snapshot unread و لیست با cursor می‌گیرم، بعد stream event با ID/sequence وصل می‌کنم. duplicate و gap را کنترل می‌کنم و پس reconnect refetch لازم دارم. read/unread mutation idempotent و optimistic با rollback است. چند تب و unsubscribe و keyboard/accessibility را هم تست می‌کنم.

**کلیدواژه‌ها:** realtime notification SSE WebSocket unread state dedup


### SYS-09 — چطور اپ را بر اساس Vertical Slice Architecture طراحی می‌کنید؟

هر use case مانند create-order منطق، UI، API adapter و تست خودش را کنار هم دارد. وابستگی به shared contract محدود است. این کار تغییر یک قابلیت را محلی می‌کند؛ اگر چند slice قاعده domain مشترک واقعی داشتند آن را جدا می‌کنم. تقسیم فایل صرفاً لایه‌ای بدون owner الزاماً coupling را کم نمی‌کند.

**کلیدواژه‌ها:** vertical slice feature architecture domain modular monolith


### SYS-10 — تفاوت Domain Model با DTO و View Model چیست؟

DTO شکل انتقال از API است، Domain Model معنی و قواعد کسب‌وکار را بیان می‌کند و View Model داده مناسب نمایش است. با mapper در boundary تغییر API را از UI جدا می‌کنم. برای CRUD بسیار ساده mapping بی‌دلیل نمی‌سازم؛ وقتی semantics متفاوت است ارزش دارد.

**کلیدواژه‌ها:** domain model DTO view model mapper anti corruption layer


### SYS-11 — چگونه یک Anti-Corruption Layer برای API قدیمی ایجاد می‌کنید؟

در boundary پاسخ نامنظم legacy را validate و به contract داخلی ثابت map می‌کنم. mapping خطا، null و enum را همان‌جا می‌گذارم. UI مستقیم field عجیب backend را نمی‌شناسد. contract test و migration تدریجی کمک می‌کند backend عوض شود بدون بازنویسی همه componentها.

**کلیدواژه‌ها:** ACL anti corruption layer adapter legacy API migration


### SYS-12 — چطور یک SDK داخلی فرانت طراحی می‌کنید که استفاده آن قابل کنترل باشد؟

API کوچک و تایپ‌شده، config صریح، dependencies کم و خطاهای استاندارد می‌دهم. side effect هنگام import را محدود و قابلیت cancellation و cleanup را مستند می‌کنم. مثال مصرف، test contract و SemVer با deprecation می‌گذارم؛ implementation داخلی از export عمومی جداست.

**کلیدواژه‌ها:** frontend SDK public API package contracts versioning


### SYS-13 — چگونه فیچرهای وابسته به Capability را در Plugin Registry مدیریت می‌کنید؟

هر plugin manifest با ID، version، host range و capability لازم دارد. رجیستری هنگام register سازگاری و وجود dependency را چک می‌کند و cycle یا duplicate را reject می‌کند. unsupported plugin fallback می‌گیرد. capability مربوط به UX جای authorization backend یا sandbox را نمی‌گیرد.

**کلیدواژه‌ها:** plugin capabilities host compatibility semver dependency graph


### SYS-14 — اگر load پلاگین هم‌زمان با unregister انجام شود چطور race را حل می‌کنید؟

برای هر registration یک generation token می‌دهم. وقتی loader resolve شد قبل set snapshot چک می‌کنم هنوز همان token فعال است؛ import خود به خود cancel نمی‌شود. unregister منابع را پاک و وضعیت را invalidate می‌کند تا نتیجه قدیمی پلاگین حذف‌شده را زنده نکند.

**کلیدواژه‌ها:** plugin async lifecycle race generation token unregister dynamic import


### SYS-15 — چگونه یک Event Bus type-safe بین domainها طراحی می‌کنید؟

map نوع event به payload تعریف می‌کنم و emit/subscribe با generic keyof EventMap می‌سازم. subscribe تابع unsubscribe می‌دهد و خطای subscriber را طبق policy isolate می‌کنم. eventهای خروجی boundary را نسخه‌دار و validate می‌کنم. Event Bus نباید برای همه communication ساده جای props را بگیرد.

**کلیدواژه‌ها:** typed event bus event map pub sub TypeScript


### SYS-16 — فرق Command و Event در معماری Event-driven چیست؟

Command درخواست انجام یک کار است مثل SubmitOrder و ممکن است رد شود. Event خبر وقوع اتفاق است مثل OrderSubmitted و مصرف‌کننده‌ها مستقل واکنش می‌دهند. event را برای انجام عملیات اجباری با چند handler مبهم استفاده نمی‌کنم؛ مسیر command و نتیجه مشخص و قابل trace می‌ماند.

**کلیدواژه‌ها:** CQRS command event domain event semantics


### SYS-17 — چگونه Dynamic Import را برای ماژول‌های قابل اعتماد طراحی می‌کنید؟

کلید business را به loaderهای از پیش تعریف‌شده map می‌کنم تا کاربر نتواند path دلخواه یا کد ناشناس load کند. import با fallback و boundary و retry کنترل‌شده است. اگر remote code واقعاً untrusted باشد isolation واقعی در origin/sandbox جدا لازم است، نه فقط TypeScript interface.

**کلیدواژه‌ها:** dynamic import allowlist module loader registry code splitting


### SYS-18 — چطور بین Modular Monolith، Monorepo و Micro-Frontend فرق می‌گذارید؟

Monorepo مدل نگهداری source است، Modular Monolith اپ یکپارچه با مرزهای ماژول روشن و MFE مدل ترکیب بخش‌های مستقل فرانت است. می‌توان یک modular monolith در monorepo داشت یا MFE با repoهای جدا. انتخاب deploy و ownership را مستقل از ساختار Git می‌سنجم.

**کلیدواژه‌ها:** architecture modular monolith monorepo microfrontend comparison


### SYS-19 — چگونه Strangler Fig برای مهاجرت Angular یا jQuery به React کاربرد دارد؟

ابتدا shell یا router مشترک تعریف می‌کنم. domain کم‌ریسک را جدا با React بازسازی و route را به نسخه جدید منتقل می‌کنم. قرارداد auth، design token و analytics را حفظ می‌کنم، parity و rollback route دارم. وقتی وابستگی feature قدیمی حذف شد code قدیمی را decommission می‌کنم.

**کلیدواژه‌ها:** Strangler Fig migration legacy coexistence route integration


### SYS-20 — برای ارتباط یک Widget از React با برنامه میزبان غیر React چه راهی دارید؟

اگر مرز framework مهم است custom element یا adapter mount/unmount با contract props/event می‌سازم. lifecycle و cleanup React root را در disconnectedCallback مدیریت می‌کنم. serialization، CSS isolation، focus و SSR را بررسی می‌کنم. Web Component خودکار sandbox امنیتی نیست.

**کلیدواژه‌ها:** Web Components custom element adapter framework interoperability


### SYS-21 — چگونه Frontend برای سایت چندزبانه و RTL مقیاس‌پذیر طراحی می‌کنید؟

متن‌ها را از کد جدا و با message format مناسب plural/date/number ذخیره می‌کنم. route locale و fallback واضح، lazy load ترجمه و CSS logical properties دارم. جهت متن mixed را کنترل می‌کنم و pseudo-localization و screenshot زبان‌های طولانی/RTL می‌گیرم.

**کلیدواژه‌ها:** i18n localization ICU translation plural RTL locale routing


### SYS-22 — چه زمانی از Bounded Context در Frontend استفاده می‌کنید؟

وقتی واژه‌هایی مثل User یا Order در domainهای مختلف معنی متفاوت دارند، مدل و API را در context خودش نگه می‌دارم. shared type همه‌کاره نمی‌سازم و ارتباط را با contract/mapper انجام می‌دهم. این مرز با ownership تیم هم‌راستا می‌شود؛ نیاز به service جدا الزامی نیست.

**کلیدواژه‌ها:** DDD bounded context domain model feature boundary


### SYS-23 — چطور Data Flow برای معماری چند لایه ترسیم می‌کنید؟

اول C4 context/container برای مرورگر، CDN، API/BFF و سرویس بیرونی می‌کشیم. سپس sequence برای flow حیاتی از click تا request، cache، validation، response و رندر؛ خطا/timeout را هم نشان می‌دهم. owner، trust boundary و جهت dependency باید واضح باشد تا diagram صرفاً شکل تزئینی نباشد.

**کلیدواژه‌ها:** C4 sequence diagram data flow architecture client BFF API


### SYS-24 — چگونه قرارداد Error سراسری فرانت و بک‌اند را طراحی می‌کنید؟

سرور status HTTP و code پایدار machine-readable و اطلاعات مجاز مثل field errors و correlation ID می‌دهد. client code را به پیام محلی و اقدام مناسب map می‌کند. stack trace و اطلاعات حساس نمایش نمی‌دهم؛ خطای ناشناخته fallback عمومی دارد. قرارداد خطا در mock/contract test پوشش داده می‌شود.

**کلیدواژه‌ها:** error contract RFC Problem Details user message correlation ID


### SYS-25 — چطور offline و sync را در یک برنامه چندکاربره مدل می‌کنید؟

برای رکورد محلی mutation ID و base version ذخیره می‌کنم و pending/synced/conflict را نشان می‌دهم. server idempotency و version check لازم دارد. اگر دو کاربر هم‌زمان تغییر دهند سیاست merge domain یا انتخاب کاربر می‌خواهیم؛ CRDT فقط وقتی مدل داده و پیچیدگی عملیات توجیه کند.

**کلیدواژه‌ها:** offline-first eventual consistency sync conflict resolution CRDT


### SYS-26 — چگونه یک فایل آپلود بزرگ با pause و resume طراحی می‌کنید؟

فایل را به chunk با upload session سمت سرور تقسیم می‌کنم و concurrency محدود دارم. progress بر اساس bytes تاییدشده است، pause درخواست‌های فعال را abort و state session را مجاز ذخیره می‌کند. upload دوباره chunk idempotent و finalize checksum و auth سمت سرور دارد؛ UI recovery واضح می‌دهد.

**کلیدواژه‌ها:** multipart upload resumable chunk progress cancellation retry


---

## React پیشرفته — رفتار داخلی و Concurrent UI (RADV)


### RADV-01 — فرق Render Phase و Commit Phase در React چیست و چرا مهم است؟

در render React خروجی بعدی را محاسبه و تغییرها را پیدا می‌کند؛ ممکن است render چند بار شروع یا رها شود. commit تغییر واقعی DOM و effectهای مربوط را اعمال می‌کند. به همین دلیل render باید pure باشد و request/subscription یا mutation بیرونی را داخل render اجرا نمی‌کنم.

**کلیدواژه‌ها:** React reconciliation render phase commit phase side effects purity


### RADV-02 — Fiber در React چه نقشی دارد؟

Fiber ساختار داخلی برای تقسیم کار reconciliation به واحدهای قابل مدیریت و نگهداری اطلاعات component است. renderer با scheduler می‌تواند کار render را اولویت‌بندی یا در بعضی شرایط متوقف و از سر بگیرد. commit DOM هنوز باید سازگار انجام شود. Fiber به معنی اجرای موازی React روی چند thread نیست.

**کلیدواژه‌ها:** React Fiber reconciliation scheduling work unit concurrent renderer


### RADV-03 — Concurrent Rendering در React چه تفاوتی با Multi-threading دارد؟

Concurrent rendering اجازه می‌دهد بعضی renderهای غیر فوری اولویت کمتر بگیرند، متوقف یا دوباره شروع شوند تا interaction فوری پاسخ بگیرد. معمولاً هنوز JS روی main thread است. CPU سنگین synchronous را transition از main thread خارج نمی‌کند و Worker راه جداگانه آن است.

**کلیدواژه‌ها:** Concurrent React interruptible render scheduling transition


### RADV-04 — چرا تابع کامپوننت React باید Pure باشد؟

ورودی یکسان باید JSX قابل پیش‌بینی بدهد و render چیزی خارج از خودش mutate نکند. React ممکن است render را دوباره اجرا کند یا commit نکند. side effect را در handler یا effect مناسب می‌گذارم. متغیر local داخل همان render قابل تغییر است ولی mutation shared object خطرناک است.

**کلیدواژه‌ها:** React purity render phase StrictMode side effect


### RADV-05 — چگونه هویت کامپوننت و state در reconciliation حفظ می‌شود؟

React state را به موقعیت در tree و نوع و key مرتبط می‌کند. اگر نوع یا key عوض شود state قبلی reset می‌شود؛ برای form کاربر جدید می‌توان عمداً key=userId گذاشت. key تصادفی در هر render باعث remount، از دست رفتن state و هزینه اضافه می‌شود.

**کلیدواژه‌ها:** reconciliation component identity type key state reset


### RADV-06 — چرا تعریف component داخل تابع component دیگر مشکل‌ساز است؟

هر render تابع والد یک نوع component جدید می‌سازد و React آن را ممکن است subtree جدید بداند؛ state داخلی reset و effect دوباره اجرا می‌شود. component را در سطح module تعریف و props لازم را پاس می‌کنم. render helper ساده که component type نیست فرق دارد.

**کلیدواژه‌ها:** nested component definition remount state loss identity


### RADV-07 — چگونه مرز Error Boundary را برای route و widget انتخاب می‌کنید؟

یک boundary سراسری برای failure غیرمنتظره و boundary کوچک برای route یا widget مستقل می‌گذارم تا بقیه UI کار کند. fallback action مناسب و logging با release دارد. reset را هنگام تغییر key یا retry معنی‌دار انجام می‌دهم. event handler و خطای async را مستقیم catch می‌کنم.

**کلیدواژه‌ها:** error boundary granularity recovery route widget isolation


### RADV-08 — فرق Suspense Boundary نزدیک و دور چیست؟

boundary بزرگ ممکن است همه صفحه را به spinner تبدیل کند؛ boundary خیلی کوچک هم صفحه را تکه‌تکه و پرش‌دار می‌کند. براساس واحد معنادار تجربه کاربر مرز می‌گذارم؛ محتوای اصلی و بخش فرعی مستقل باشند. fallback هم‌اندازه، preload داده و nested boundary می‌تواند waterfall را کاهش دهد.

**کلیدواژه‌ها:** Suspense boundary fallback waterfall nested UX


### RADV-09 — چطور Suspense در SSR و Streaming می‌تواند UX را بهتر کند؟

به جای صبر برای همه داده‌ها، سرور shell و placeholder بخش‌های کند را می‌فرستد و HTML آماده هر boundary را تدریجی ارسال می‌کند. کاربر زودتر محتوای قابل دیدن دارد، ولی hydration JS همچنان هزینه دارد. error handling سرور، cache خصوصی، crawler و TTFB/LCP را در نظر می‌گیرم.

**کلیدواژه‌ها:** streaming SSR Suspense hydration server rendering


### RADV-10 — فرق React Server Component با SSR چیست؟

SSR HTML اولیه را سمت سرور می‌سازد ولی componentهای client معمولاً hydrate می‌شوند. RSC روی سرور اجرا می‌شود و کد آن به عنوان component client به مرورگر نمی‌رود؛ خروجی serialization مخصوص framework به tree client می‌رسد. event و state تعاملی در client boundary است. این دو می‌توانند کنار هم باشند.

**کلیدواژه‌ها:** RSC React Server Components SSR hydration client component


### RADV-11 — چگونه مرز Server و Client Component را در یک framework مبتنی بر RSC انتخاب می‌کنید؟

داده و منطق فقط سرور و UI غیرتعاملی را تا حد امکان server نگه می‌دارم. بخش event، state، DOM API یا hook client را به جزیره کوچک client منتقل می‌کنم. props مرز باید قابل انتقال طبق framework باشند؛ secret و module server-only وارد client نباید شود.

**کلیدواژه‌ها:** RSC client boundary use client serialization server-only


### RADV-12 — چطور از hydration mismatch برای Timezone و locale جلوگیری می‌کنید؟

locale و timezone را از request یا config مشترک تعیین می‌کنم و مقدار initial را serialize می‌کنم تا server و اولین client render یکی باشند. اگر نمایش فقط بر اساس timezone واقعی device است، بعد hydration محتوا را update می‌کنم. suppressHydrationWarning راه‌حل عمومی نیست.

**کلیدواژه‌ها:** hydration Intl timezone locale server client deterministic


### RADV-13 — چرا useRef تغییر می‌کند ولی render ایجاد نمی‌کند؟

ref یک object پایدار برای نگهداری DOM یا مقدار غیرنمایشی است؛ تغییر current به React signal رندر نمی‌دهد. اگر مقدار در UI دیده می‌شود باید state یا external store مناسب باشد. در render معمولی current را برای side effect تغییر نمی‌دهم مگر initialization قابل پیش‌بینی.

**کلیدواژه‌ها:** useRef mutable ref value render state


### RADV-14 — چگونه Focus یا Scroll را با ref بدون وابستگی زیاد مدیریت می‌کنید؟

در parent ref کوچک برای نیاز imperatively مثل focus ورودی می‌گذارم و با useImperativeHandle فقط API ضروری مثل focus() را expose می‌کنم. کل implementation DOM را بی‌دلیل public نمی‌کنم. زمان استفاده بعد commit و cleanup dependency را رعایت می‌کنم.

**کلیدواژه‌ها:** ref focus DOM useImperativeHandle imperative API


### RADV-15 — چطور useEffect ناخواسته یک request را پس از هر render اجرا می‌کند؟

dependency مثل options object یا callback جدید در هر render identity عوض می‌کند. اگر ممکن است object را داخل effect بسازم و dependency را primitive واقعی بگذارم، یا اگر لازم است memo کنم. warning exhaustive-deps را خاموش نمی‌کنم؛ dependency باید تمام مقادیر reactive مصرفی را پوشش دهد.

**کلیدواژه‌ها:** effect dependency identity function object request infinite


### RADV-16 — چگونه Effect برای subscription را از Effect پردازش داده جدا می‌کنید؟

هر effect مستقل یک سیستم بیرونی را sync می‌کند؛ مثلاً socket با roomId و document title با title. ترکیب در یک effect باعث reconnect غیرضروری هنگام تغییر عنوان می‌شود. cleanup هر منبع جدا و dependency واقعی همان اثر است. derived data را در render حساب می‌کنم.

**کلیدواژه‌ها:** effect synchronization separation independent effects lifecycle


### RADV-17 — چه زمانی استفاده از useCallback خطر Stale Closure ایجاد می‌کند؟

اگر callback مقدار count یا filter را capture کند ولی dependency را حذف کنم، تابع cache شده داده قدیمی می‌بیند. dependency کامل یا functional updater استفاده می‌کنم. comparator سفارشی React.memo نباید prop function تغییرکرده را برابر فرض کند چون رفتار قدیمی در فرزند می‌ماند.

**کلیدواژه‌ها:** useCallback dependencies stale closure memo comparator


### RADV-18 — چطور selector در external store را پایدار نگه می‌دارید؟

اگر selector هر بار object/array جدید بسازد، subscriber ممکن است هر update رندر شود. selector کوچک بر اساس فیلد لازم می‌گذارم یا derived data را با memoization و equality مناسب برمی‌گردانم. mutation مستقیم state cache selector را خراب می‌کند. Profiler معیار انتخاب است.

**کلیدواژه‌ها:** selector equality Zustand Redux memoized selector Reselect


### RADV-19 — تفاوت Automatic Batching و flushSync چیست؟

React معمولاً چند update را batch می‌کند تا commit کمتر شود. flushSync برای ادغام خاص با API imperative که DOM باید فوراً آماده باشد استفاده می‌شود، ولی رندر فوری و افت performance دارد. برای خواندن state جدید در همان handler به flushSync تکیه نمی‌کنم؛ الگوی state snapshot را رعایت می‌کنم.

**کلیدواژه‌ها:** batching flushSync React DOM synchronous update


### RADV-20 — چطور یک Controlled Component و Uncontrolled Component در یک Design System پشتیبانی می‌کنید؟

اگر value داده شود منبع حقیقت parent است و onChange درخواست تغییر می‌دهد؛ اگر defaultValue باشد component state داخلی دارد. قرارداد مشخص و warning dev برای تغییر uncontrolled به controlled ناخواسته می‌گذارم. prop value را با effect بی‌دلیل در state کپی نمی‌کنم.

**کلیدواژه‌ها:** controlled uncontrolled component value defaultValue onChange


### RADV-21 — چطور state داخلی چند کامپوننت هم‌نوع را بدون Store سراسری هماهنگ می‌کنید؟

state مشترک را به نزدیک‌ترین ancestor منطقی منتقل می‌کنم و value/onChange یا context محدود می‌دهم. اگر هر instance به state مستقل نیاز دارد provider per instance خوب است. store global وقتی لازم است که چند مسیر مستقل واقعاً نیاز به اشتراک طولانی داشته باشند.

**کلیدواژه‌ها:** lifting state compound components controlled composition


### RADV-22 — چرا بعضی UIها پس از تغییر سریع route خطای setState یا نتیجه stale دارند؟

route عوض شده ولی fetch یا subscription قبلی هنوز نتیجه می‌دهد. در loader یا effect سیگنال لغو و token مالکیت می‌گذارم و فقط query key فعال را نمایش می‌دهم. cleanup listener و worker جدا لازم است. تست route A به B با پاسخ دیر A می‌نویسم.

**کلیدواژه‌ها:** route transition cancel request effect cleanup race


### RADV-23 — چگونه Hook برای polling با pause در tab پنهان طراحی می‌کنید؟

به جای interval روی درخواست کند، بعد از settle یک timeout بعدی می‌گذارم تا overlap نشود. visibilitychange را گوش می‌دهم و وقتی tab پنهان یا offline است polling را pause می‌کنم. روی برگشت refetch کنترل‌شده و در cleanup timer/controller/listener را حذف می‌کنم.

**کلیدواژه‌ها:** polling Page Visibility API React custom hook timers


### RADV-24 — چگونه از React Profiler callback برای اندازه‌گیری استفاده می‌کنید؟

برای subtree حساس Profiler می‌گذارم و actualDuration زمان render واقعی و baseDuration برآورد بدون memoization را با سناریوی ثابت مقایسه می‌کنم. عدد را کنار trace مرورگر و تجربه interaction می‌گذارم. build development و ابزار profiler overhead دارند، پس baseline هم‌شرایط می‌گیرم.

**کلیدواژه‌ها:** Profiler onRender actualDuration baseDuration commitTime


### RADV-25 — چطور یک Web Component را از React مصرف می‌کنید و eventهای سفارشی را می‌گیرید؟

custom element را با contract مشخص مصرف می‌کنم؛ attribute برای مقدار ساده و property برای object طبق API است. اگر event سفارشی مستقیم از طریق props محیط هدف پشتیبانی نشود با ref و addEventListener ثبت و cleanup می‌کنم. shadow DOM و focus و style را در تست مرورگر بررسی می‌کنم.

**کلیدواژه‌ها:** custom element CustomEvent ref listener attribute property


---

## تست پیشرفته و طراحی استراتژی کیفیت (QADV)


### QADV-01 — چگونه Property-Based Testing به جاوااسکریپت کمک می‌کند؟

به جای چند ورودی دستی، property مثل sort خروجی مرتب و permutation ورودی باشد تعریف می‌کنم. ابزار fast-check ورودی‌های متنوع و counterexample کوچک‌تر تولید می‌کند. برای reducer، serializer و محاسبات خوب است. seed را نگه می‌دارم تا failure تکرارپذیر باشد.

**کلیدواژه‌ها:** property based testing fast-check invariants random generator


### QADV-02 — Mutation Testing چه تفاوتی با Coverage دارد؟

ابزار mutation کوچکی مثل تغییر شرط > به >= در کد ایجاد می‌کند. اگر suite هنوز pass شود احتمالاً تست رفتار را خوب assert نمی‌کند. Coverage فقط اجرای کد را می‌سنجد. mutation score را روی منطق حیاتی هدف می‌گیرم چون اجرای کامل ممکن است پرهزینه باشد.

**کلیدواژه‌ها:** mutation testing Stryker branch coverage assertion quality


### QADV-03 — چگونه State Machine را با Model-based Testing تست می‌کنید؟

حالت و transitionهای مجاز را مدل می‌کنم و برای مسیرهای مختلف event را generate یا جدول‌محور اجرا می‌کنم. invariant مثل «success بدون data نداریم» را در هر مسیر assert می‌کنم. برای cancel، retry و پاسخ دیررس مسیرهای invalid هم تست می‌شوند.

**کلیدواژه‌ها:** model based testing state machine XState transition coverage


### QADV-04 — چگونه تست واحد را برای تابع Retry با Backoff می‌نویسید؟

clock و random را inject یا fake می‌کنم تا backoff قابل پیش‌بینی باشد. عملیات mock دو بار fail و بار سوم success شود؛ زمان‌بندی و سقف attempt را assert می‌کنم. ۴۰۰ و abort نباید retry شوند و timer پس cancel پاک می‌شود. Retry-After و idempotency را هم طبق قرارداد تست می‌کنم.

**کلیدواژه‌ها:** retry exponential backoff fake timers deterministic jitter unit test


### QADV-05 — چه زمانی Mock کردن Timer باعث Flaky Test می‌شود؟

fake timer ممکن است Taskهای زمان‌دار را جلو ببرد ولی promiseهای pending یا update React هنوز نیاز به flush داشته باشند. از API async advance و act متناسب استفاده می‌کنم، بعد pending timer را کنترل و real timers را برمی‌گردانم. sleep واقعی و ترکیب timer واقعی/جعلی بدون توجه به microtask خطرناک است.

**کلیدواژه‌ها:** fake timers microtasks promise RTL act timer isolation


### QADV-06 — چگونه تست E2E را بین محیط staging و production تقسیم می‌کنید؟

در staging مسیرهای write و failure را با test data مستقل و سرویس sandbox اجرا می‌کنم. production smoke و synthetic فقط جریان مجاز و غیرمخرب یا حساب تست ایزوله دارد. secret در CI و trace بدون داده حساس است. تست production نباید رکورد واقعی یا پرداخت واقعی ایجاد کند.

**کلیدواژه‌ها:** E2E staging smoke synthetic monitoring test data


### QADV-07 — چرا Snapshot بزرگ برای کامپوننت پیچیده مناسب نیست؟

snapshot بزرگ با refactor جزئی تغییر می‌کند و reviewer ممکن است کورکورانه update کند. برای خروجی مهم query رفتاری و assertion کوچک می‌نویسم؛ snapshot محدود برای ساختار پایدار یا serialization مفید است. برای ظاهر Storybook و visual regression محیط ثابت دقیق‌تر است.

**کلیدواژه‌ها:** snapshot anti-pattern brittle review visual testing


### QADV-08 — چگونه تست visual regression را deterministic می‌کنید؟

viewport، device scale، theme، locale، font و داده fixture را ثابت می‌کنم. animation و زمان تصادفی را کنترل و منتظر آماده شدن UI می‌مانم. diff را با threshold معقول و review انسانی بررسی می‌کنم. تفاوت واقعی accessibility یا breakpoint را با تغییر عمدی baseline اشتباه نمی‌گیرم.

**کلیدواژه‌ها:** visual testing screenshot font animations viewport locale


### QADV-09 — چگونه performance regression را در Pull Request می‌گیرید؟

baseline branch اصلی و PR را روی build و شرایط ثابت می‌گیرم. چند اجرای تکراری برای noise، سقف bundle و metrics آزمایشگاهی تعریف می‌کنم. regression مهم gate یا هشدار قابل بررسی می‌شود و بعد deploy RUM تایید می‌کند. یک نمره Lighthouse تنها معیار کیفیت نیست.

**کلیدواژه‌ها:** performance regression Lighthouse CI bundle analyzer benchmark


### QADV-10 — چطور Mock API و Contract Test را هم‌زمان بدون drift نگه می‌دارید؟

handler mock را بر اساس schema و fixture versionدار نگه می‌دارم و در CI fixture با schema validate می‌شود. provider test تضمین می‌کند API واقعی contract را رعایت می‌کند. چند integration واقعی staging هم لازم است تا تفاوت auth، CORS و serialization مخفی نماند.

**کلیدواژه‌ها:** contract drift OpenAPI MSW pact test


### QADV-11 — چطور تست retry optimistic update در حالت چند mutation هم‌زمان می‌نویسید؟

دو mutation روی یک رکورد را کنترل می‌کنم؛ اولی fail و دومی succeed شود و ترتیب پاسخ را برعکس هم تست می‌کنم. assert می‌کنم rollback اول تغییر موفق دوم را پاک نکند. version یا patch per mutation و refetch نهایی را تست می‌کنم.

**کلیدواژه‌ها:** optimistic concurrency rollback race mutation test


### QADV-12 — چگونه تست Cross-browser را برای تیم React اولویت‌بندی می‌کنید؟

ماتریس مرورگر و device را از داده کاربران و تعهد support تعیین می‌کنم. مسیر حیاتی را روی Chromium/Firefox/WebKit و viewport هدف اجرا می‌کنم؛ feature خاص را روی دستگاه واقعی هم می‌سنجم. visual diff بین engineهای مختلف baseline جدا می‌خواهد. polyfill و progressive enhancement با feature detection است.

**کلیدواژه‌ها:** cross browser testing Playwright Chromium Firefox WebKit


### QADV-13 — چگونه Keyboard Navigation یک autocomplete را تست می‌کنید؟

با userEvent روی input focus می‌کنم، گزینه‌ها را با ArrowDown/Up انتخاب، Enter commit و Escape dismiss می‌کنم. aria-expanded و active option و accessible name را assert می‌کنم. تب و shift+tab نباید گیر کنند. یک تست screen reader دستی برای الگوی combobox هم انجام می‌دهم.

**کلیدواژه‌ها:** combobox a11y keyboard RTL aria-activedescendant


### QADV-14 — چطور تست PWA update بین دو تب را خودکار می‌کنید؟

دو نسخه fixture از app با asset hash جدا سرو می‌کنم، دو page تحت یک context باز می‌کنم و نسخه دوم را deploy می‌کنم. waiting/activation و پیام update را بررسی می‌کنم؛ draft و reload کنترل‌شده حفظ شود. offline و ChunkLoadError روی client نسخه قدیمی را هم تست می‌کنم.

**کلیدواژه‌ها:** Service Worker update multi tab Playwright version cache E2E


### QADV-15 — چگونه رگرسیون Memory Leak را به تست قابل تکرار تبدیل می‌کنید؟

mount/unmount و interaction را چندین بار در سناریوی ثابت اجرا می‌کنم، بعد retained object یا تعداد listener/observer فعال را بررسی می‌کنم. اندازه heap مطلق متغیر است؛ روند پایدار و retaining path مهم است. unit cleanup و browser test منبع باقی‌مانده را دقیق‌تر می‌کنند.

**کلیدواژه‌ها:** memory leak regression heap snapshot allocation e2e


### QADV-16 — چگونه تست امنیت سمت فرانت را در CI می‌گنجانید؟

SCA برای dependency، secret scan و lint/SAST برای sink ناامن را اجرا می‌کنم. تست integration برای validation، logout/cache و route denial می‌گذارم؛ permission واقعی را API test بررسی می‌کند. CSP را در staging با گزارش و سپس enforce کنترل می‌کنم. تست خودکار جای threat modeling نیست.

**کلیدواژه‌ها:** security test SAST SCA CSP validation secret scan


### QADV-17 — چگونه Test Data Management را برای E2E طراحی می‌کنید؟

هر test یا worker داده یکتا و deterministic از factory می‌سازد. وابستگی به ترتیب تست و داده مشترک را حذف می‌کنم؛ cleanup از API تست یا محیط disposable است. شناسه‌های تولیدی در trace قابل debug اما غیرحساس‌اند. برای عملیات حساس از sandbox استفاده می‌کنم.

**کلیدواژه‌ها:** fixtures factories isolated data parallel test cleanup


### QADV-18 — چطور unit test زمان و تاریخ را بدون وابستگی به دستگاه می‌نویسید؟

now را inject یا clock را fake می‌کنم، timezone/locale را صریح تعیین می‌کنم. edge case مثل پایان ماه، DST و timezone متفاوت را با fixture تست می‌کنم. string تاریخ مبهم را parse نمی‌کنم؛ contract timestamp/zone را مشخص می‌کنم و real clock را restore می‌کنم.

**کلیدواژه‌ها:** date timezone fake clock Intl deterministic test


### QADV-19 — چگونه monorepo با صدها test را در CI بهینه و معتبر نگه می‌دارید؟

dependency graph برای affected تست دقیق لازم است و config یا package مشترک باید input حساب شود. unit را موازی و E2E را shard می‌کنم، cache فقط برای task deterministic. full suite دوره‌ای drift را می‌گیرد. flaky test را قرنطینه موقت با owner می‌کنم نه حذف بی‌صدا.

**کلیدواژه‌ها:** Nx affected sharding remote cache deterministic test


### QADV-20 — چگونه Feature Flagها را تست می‌کنید بدون انفجار تعداد حالت‌ها؟

حالت off و on هر flag مهم را مستقل پوشش می‌دهم و ترکیب‌هایی را که واقعاً تعامل یا ریسک دارند با pairwise یا سناریوی هدف تست می‌کنم. default fallback هنگام failure سرویس flag را بررسی می‌کنم. flag منقضی را حذف می‌کنم تا تعداد حالت‌ها رشد نکند.

**کلیدواژه‌ها:** feature flag combination testing pairwise rollout


### QADV-21 — چگونه یک Reusable Component Library را از دید مصرف‌کننده تست می‌کنید؟

علاوه بر تست component، package واقعی build‌شده را در fixture app نصب و import عمومی را تست می‌کنم. TypeScript declaration، peer dependency React، tree shaking و حالت CSS را بررسی می‌کنم. داستان‌های accessibility/visual و breaking contract بین نسخه‌ها را در CI مقایسه می‌کنم.

**کلیدواژه‌ها:** component contract consumer test package export build


### QADV-22 — چگونه تست GraphQL را برای Partial Error طراحی می‌کنید؟

GraphQL ممکن است HTTP 200 داشته باشد اما errors و data جزئی برگرداند. mock با فیلد null و error path می‌سازم و بررسی می‌کنم widget سالم بماند و بخش خراب fallback داشته باشد. error policy client را آگاهانه تنظیم و retry را براساس نوع خطا کنترل می‌کنم.

**کلیدواژه‌ها:** GraphQL partial data errors network mock errorPolicy


### QADV-23 — چطور Race Condition بین logout و request در حال اجرا را تست می‌کنید؟

request کاربر A را pending نگه می‌دارم، logout و login کاربر B را انجام می‌دهم، بعد response A را resolve می‌کنم. نباید data A وارد cache یا UI B شود. assert پاک شدن storage خصوصی و unsubscribe و guard session generation را هم انجام می‌دهم.

**کلیدواژه‌ها:** logout race private cache query cancellation security test


### QADV-24 — چگونه برای Testing Pyramid در پروژه‌ای با APIهای بسیار پیچیده تصمیم می‌گیرید؟

منطق pure ارزان unit است ولی ریسک بیشتر در interaction API و UI می‌تواند integration را پررنگ‌تر کند. contract test بین تیم‌ها و E2E flows حیاتی دارم؛ همه حالات را E2E نمی‌کنم. نسبت ثابت هدف نیست؛ زمان feedback و defect escape را می‌سنجم.

**کلیدواژه‌ها:** testing trophy pyramid integration contract e2e risk


---

## Performance Engineering و تحلیل Production (PERF2)


### PERF2-01 — چگونه تشخیص می‌دهید bottleneck از شبکه است یا CPU مرورگر؟

در Network waterfall زمان DNS/TLS/TTFB/download و تعداد request را می‌بینم، در Performance trace parse/evaluate، Long Task و layout/paint را. با simulation جداگانه network و CPU رفتار را مقایسه می‌کنم. اگر API زود تمام شده ولی screen دیر render می‌شود، تمرکز سمت CPU است.

**کلیدواژه‌ها:** performance bottleneck waterfall main thread CPU network


### PERF2-02 — TTFB بالا چگونه روی LCP تأثیر می‌گذارد و چطور بهبودش می‌دهید؟

LCP نمی‌تواند قبل رسیدن HTML و کشف منبع اصلی بهتر از حد زمان سرور شود. در waterfall و server timing می‌بینم delay از network/CDN یا backend/SSR است. cache HTML عمومی، نزدیک‌کردن CDN، کاهش call سرور یا streaming مناسب کمک می‌کند؛ پاسخ خصوصی را اشتباه shared cache نمی‌کنم.

**کلیدواژه‌ها:** TTFB LCP CDN SSR backend latency cache


### PERF2-03 — چگونه LCP را به چهار بخش قابل تشخیص تقسیم می‌کنید؟

برای LCP تصویری TTFB، زمان تا شروع load تصویر، زمان دریافت resource و تا render آن را جدا می‌سنجم. اگر load delay بالا باشد discoverability/preload، اگر duration بالا باشد سایز/فرمت/network و اگر render delay بالا باشد JS/CSS block بررسی می‌شود. یک تصویر فشرده لزوماً همه مشکل را حل نمی‌کند.

**کلیدواژه‌ها:** LCP breakdown TTFB resource load delay duration element render delay


### PERF2-04 — چگونه افت INP را در یک dashboard با interactionهای مختلف تحلیل می‌کنید؟

با RUM interaction نوع click/keyboard و route/device را ثبت می‌کنم. Performance panel روی بدترین interaction نشان می‌دهد input delay، processing یا presentation delay کدام غالب است. listener سبک، chunk/yield، کاهش DOM و transition هدفمند استفاده می‌کنم و metric بعدی همان گروه کاربر را مقایسه می‌کنم.

**کلیدواژه‌ها:** INP interaction latency event timing long animation frame


### PERF2-05 — چطور پردازش دسته‌ای روی Main Thread را به مرورگر Yield می‌دهید؟

کار CPU را به chunk با بودجه زمانی کوچک تقسیم می‌کنم و بین chunkها به task جدید yield می‌دهم؛ در محیط سازگار scheduler.yield و fallback مثل setTimeout مناسب است. Promise.resolve microtask به تنهایی paint را آزاد نمی‌کند. برای محاسبه سنگین مداوم Worker بهتر است.

**کلیدواژه‌ها:** scheduler.yield message channel chunk task splitting starvation


### PERF2-06 — چگونه انتقال داده بین Worker و Main Thread را کم‌هزینه می‌کنید؟

postMessage معمولاً structured clone انجام می‌دهد و داده حجیم هزینه کپی دارد. ArrayBuffer را در transfer list می‌دهم تا ownership منتقل شود؛ buffer سمت فرستنده ممکن است detached شود. برای shared memory نیاز به شرایط امنیتی مرورگر است. batch پیام و progress کنترل‌شده هم overhead را کم می‌کند.

**کلیدواژه‌ها:** structured clone transferable ArrayBuffer worker performance


### PERF2-07 — چگونه Web Worker pool را برای پردازش موازی طراحی می‌کنید؟

تعداد worker را محدود و با اندازه task و device benchmark تنظیم می‌کنم؛ hardwareConcurrency فقط سرنخ است. queue، شناسه job، cancel و error propagation می‌گذارم. برای worker بی‌کار reuse یا terminate مناسب دارم و پیام‌های Node/DOM را جدا می‌کنم. worker بیش از هسته می‌تواند رقابت ایجاد کند.

**کلیدواژه‌ها:** worker pool hardwareConcurrency queue CPU bound


### PERF2-08 — چگونه React hydration را از نظر performance پروفایل می‌کنید؟

TTFB و LCP HTML اولیه را جدا از download/parse/hydration JS در trace می‌سنجم. اگر UI دیده می‌شود ولی interaction دیر پاسخ می‌دهد، JS اولیه و client boundaryها را کم می‌کنم. code splitting یا server rendering مناسب کمک می‌کند. interaction قبل و بعد hydration را روی دستگاه ضعیف تست می‌کنم.

**کلیدواژه‌ها:** hydration cost SSR main thread performance React Profiler


### PERF2-09 — چطور از JS Bundle Duplication بین Micro-Frontendها جلوگیری می‌کنید؟

با analyzer روی کل shell و remoteها dependency تکراری را پیدا می‌کنم. نسخه React و dependency مشترک بزرگ را با shared config و peer dependency سازگار کنترل می‌کنم. همه packageها را shared نمی‌کنم؛ coupling و version conflict دارد. network و parse cost aggregate را می‌سنجم نه هر remote جدا.

**کلیدواژه‌ها:** bundle duplication module federation shared singleton peer dependency


### PERF2-10 — چرا Barrel Fileها گاهی Tree Shaking یا build را بدتر می‌کنند؟

export مجدد از index بزرگ می‌تواند import graph را گسترده و در بعضی تنظیمات side effect/cycle ایجاد کند. برای API عمومی محدود barrel خوب است ولی همه featureها را از ریشه وارد نمی‌کنم. package exports/pure ESM و analyzer برای سنجش واقعی استفاده می‌کنم.

**کلیدواژه‌ها:** barrel files index export circular dependency tree shaking bundler


### PERF2-11 — چطور در Vite یا Webpack یک package را بهینه Tree Shake می‌کنید؟

import قابل تحلیل ESM و exports مشخص می‌خواهم. sideEffects را فقط وقتی دقیق است علامت می‌زنم چون CSS یا polyfill جانبی ممکن است حذف شود. از import کل namespace یا require غیرقابل تحلیل در صورت اثر واقعی پرهیز می‌کنم و با analyzer خروجی production را بررسی می‌کنم.

**کلیدواژه‌ها:** tree shaking ESM sideEffects package.json pure annotations


### PERF2-12 — تفاوت Gzip و Brotli و کاهش حجم JavaScript چیست؟

Brotli و gzip اندازه انتقال شبکه را کاهش می‌دهند ولی مرورگر هنوز JS بازشده را parse/evaluate می‌کند. CDN با negotiation Content-Encoding و Vary مناسب سرو می‌کند و برای asset ثابت می‌تواند precompress کند. کاهش dependency و splitting برای CPU و حافظه همچنان لازم است.

**کلیدواژه‌ها:** Brotli gzip compression transfer parse JS bundle


### PERF2-13 — چگونه Cache CDN برای فایل‌های hashدار و HTML را تنظیم می‌کنید؟

asset با content hash را با max-age بلند و immutable سرو می‌کنم چون تغییر محتوا URL جدید دارد. HTML بدون hash باید revalidate شود تا به chunk جدید اشاره کند. نسخه قدیمی asset را برای client باز نگه می‌دارم و purge را فقط لازم انجام می‌دهم. پاسخ private را share نمی‌کنم.

**کلیدواژه‌ها:** CDN cache-control immutable content hash index HTML


### PERF2-14 — چطور یک تصویر LCP را در Responsive Layout preload می‌کنید بدون دوباره دانلود شدن؟

اگر preload لازم بود candidate matching با srcset/sizes را از طریق imagesrcset/imagesizes یا URL مناسب می‌دهم و priority تصویر hero را کنترل می‌کنم. در Network چک می‌کنم انتخاب تصویر و preload یکسان است و دو دانلود نداریم. lazy را برای LCP نمی‌گذارم.

**کلیدواژه‌ها:** image preload imagesrcset imagesizes fetchpriority LCP


### PERF2-15 — چگونه CSS بزرگ و Render-blocking را تحلیل می‌کنید؟

در Coverage و waterfall می‌بینم CSS کدام route استفاده می‌شود و render را چقدر دیر می‌کند. CSS critical لازم باید زود برسد و CSS feature فرعی می‌تواند split شود. حذف unused را با تست dynamic class و responsive و theme کنترل می‌کنم؛ purge اشتباه می‌تواند UI را خراب کند.

**کلیدواژه‌ها:** critical CSS render blocking unused CSS coverage


### PERF2-16 — چگونه memory footprint لیست بی‌نهایت را کنترل می‌کنید؟

virtualization تعداد DOM را کم می‌کند ولی داده‌های همه pageها ممکن است همچنان در cache بمانند. data page retention یا max pages، TTL و eviction مناسب می‌گذارم و cursor برای بازگشت درست نگه می‌دارم. روی دستگاه هدف heap بعد scroll طولانی و GC را اندازه می‌گیرم.

**کلیدواژه‌ها:** infinite query memory windowing gc cache max pages


### PERF2-17 — چگونه ResizeObserver باعث حلقه layout می‌شود و راه‌حل چیست؟

اگر callback هر تغییر اندازه را با write تغییر سایز همان element پاسخ بدهد cycle می‌سازد. ابتدا dependency layout را اصلاح و update فقط در تغییر واقعی انجام می‌دهم. در صورت نیاز کار write را به frame بعد منتقل می‌کنم. observer را محدود و disconnect می‌کنم؛ لاگ را بدون رفع علت پنهان نمی‌کنم.

**کلیدواژه‌ها:** ResizeObserver loop limit exceeded layout feedback


### PERF2-18 — چطور پردازش scroll با requestAnimationFrame و passive listener را بهینه می‌کنید؟

handler event را سبک می‌کنم و به جای پردازش همه eventها فقط یک frame pending نگه می‌دارم. passive برای eventهایی که preventDefault لازم ندارند به مرورگر کمک می‌کند منتظر handler نماند. rAF تضمین throttle زمانی ثابت نیست؛ برای عملیات غیرتصویری throttle واقعی یا IntersectionObserver مناسب‌تر است.

**کلیدواژه‌ها:** rAF passive scroll handler performance


### PERF2-19 — چگونه Frontend performance را برای دستگاه ضعیف و شبکه موبایل هدف‌گذاری می‌کنید؟

از RUM دسته device/network و آزمایش روی دستگاه واقعی کم‌قدرت استفاده می‌کنم. budget JS، تصویر responsive، lazy feature فرعی و کاهش CPU را اولویت می‌دهم. adaptive loading را بر اساس feature capability و کیفیت شبکه به صورت graceful می‌سازم؛ تجربه ضروری نباید وابسته به high-end باشد.

**کلیدواژه‌ها:** low end device network throttling adaptive loading performance budget


### PERF2-20 — چگونه Benchmark دو پیاده‌سازی React را بدون نتیجه گمراه‌کننده انجام می‌دهید؟

سناریو و dataset و build یکسان، شرایط CPU/network ثابت و چند بار اجرا با warmup تعریف می‌کنم. median و tail latency و حافظه را مقایسه می‌کنم. profiler overhead و اندازه‌گیری dev را مشخص می‌کنم. اختلاف کوچک در noise دلیل refactor بزرگ نیست.

**کلیدواژه‌ها:** benchmark warmup median p95 React production measurement


---

## Production، Incident Management و امنیت پیشرفته (OPS)


### OPS-01 — اگر بعد از Deploy نرخ خطای React ناگهان بالا رفت به عنوان Tech Lead چه می‌کنید؟

اول اثر و scope را از error rate، route، browser و release می‌سنجم و rollout را متوقف می‌کنم. اگر نسخه جدید عامل محتمل و rollback امن است برمی‌گردم یا kill switch می‌زنم. بعد trace و تغییرهای مربوط را بررسی و علت را با تست regression رفع می‌کنم. رفع اثر کاربر مقدم بر debug طولانی است.

**کلیدواژه‌ها:** incident response rollback production Sentry release triage


### OPS-02 — چگونه Canary Deployment را برای Frontend با CDN پیاده می‌کنید؟

artifact نسخه‌دار برای هر release می‌سازم و درصد کوچک کاربران را به نسخه جدید با تخصیص پایدار می‌فرستم. HTML باید به asset همان نسخه اشاره کند و cache CDN نسخه‌ها را قاطی نکند. error rate، CWV و conversion را با guardrail می‌سنجم؛ rollback سریع و feature flag آماده است.

**کلیدواژه‌ها:** canary deployment rollout sticky routing CDN artifact


### OPS-03 — فرق Blue-Green Deployment با Canary چیست؟

Blue-Green دو محیط آماده دارد و traffic را عمدتاً یکجا به محیط جدید منتقل می‌کنیم؛ برگشت سریع است ولی ریسک switch بزرگ‌تر. Canary exposure را مرحله‌ای بالا می‌برد تا اثر واقعی سنجیده شود. در هر دو سازگاری API و asset نسخه قبلی و monitoring ضروری است.

**کلیدواژه‌ها:** blue green canary rollback deployment production


### OPS-04 — چطور SLI، SLO و SLA را برای Frontend توضیح می‌دهید؟

SLI شاخص اندازه‌گیری مثل درصد navigation یا transaction موفق یا latency است. SLO هدف داخلی مثل درصد مشخص عملکرد مطلوب در بازه زمانی است. SLA تعهد قراردادی است. error budget مقدار failure قابل قبول نسبت به SLO را نشان می‌دهد؛ معیار را از تجربه کاربر تعریف می‌کنم.

**کلیدواژه‌ها:** SLI SLO SLA error budget reliability


### OPS-05 — چگونه Alertهای Sentry یا monitoring را از Alert Fatigue دور نگه می‌دارید؟

خطاها را بر اساس fingerprint و release گروه‌بندی می‌کنم و alert را روی نرخ و impact یا SLO می‌گذارم نه هر exception. owner و runbook و کانال escalation مشخص هستند. خطای noisy شناخته‌شده را بعد triage کنترل می‌کنم نه اینکه کورکورانه ignore کنم.

**کلیدواژه‌ها:** monitoring alert fatigue error rate threshold grouping


### OPS-06 — چطور یک مشکل فقط در مرورگر کاربر را بدون دسترسی به سیستمش debug می‌کنید؟

اطلاعات غیرحساس route، release، browser، error stack و correlation ID می‌گیرم. با fixture و محیط مشابه مشکل را recreate می‌کنم؛ source map محدود دسترسی برای stack خوانا است. log اضافی موقت با sampling می‌گذارم و بعد رفع حذف می‌کنم. درخواست رمز یا داده خصوصی کاربر لازم نیست.

**کلیدواژه‌ها:** production debugging browser version device telemetry source maps


### OPS-07 — چه زمانی Frontend باید از Circuit Breaker استفاده کند؟

اگر سرویس موقتاً fail می‌شود retry همه clientها فشار اضافه می‌سازد. بعد چند failure کنترل‌شده موقتاً مسیر را open می‌کنم و fallback یا پیغام می‌دهم؛ بعد cooldown یک attempt آزمایشی. backend/gateway همچنان مسئول حفاظت کلی است. برای browser ساده retry محدود و backoff گاهی کافی است.

**کلیدواژه‌ها:** circuit breaker failure retry storm service resilience


### OPS-08 — چگونه جلوی Thundering Herd بعد از قطع سرویس یا invalidation cache را می‌گیرید؟

retry را exponential با jitter و سقف attempt می‌گذارم، request هم‌کلید را dedup می‌کنم. refetch focus همه queryها را بی‌دلیل هم‌زمان نمی‌کنم و refresh را پخش می‌کنم. server cache coalescing/rate limit هم لازم است چون clientها مستقل‌اند.

**کلیدواژه‌ها:** thundering herd jitter request coalescing retry storm cache


### OPS-09 — چگونه یک Runbook برای تیم فرانت طراحی می‌کنید؟

برای failureهای رایج مثل ChunkLoadError، auth failure و افت LCP، symptom، dashboard/log، مراحل تشخیص و action مجاز می‌نویسم. owner و مسیر escalation و rollback و معیار بازیابی مشخص است. runbook را در تمرین incident استفاده و با تغییر release pipeline update می‌کنم.

**کلیدواژه‌ها:** runbook incident troubleshooting release rollback checklist


### OPS-10 — چگونه Source Map را برای debug Production به شکل امن مدیریت می‌کنید؟

source map را با release ID دقیق به سرویس monitoring مورداعتماد upload می‌کنم تا stack symbolicate شود. اگر انتشار عمومی لازم نیست map را در CDN public نمی‌گذارم و config دسترسی را کنترل می‌کنم. secret نباید حتی در source یا bundle باشد. بدون map هم محرمانگی کد تضمین نمی‌شود.

**کلیدواژه‌ها:** source map production error monitoring private upload release


### OPS-11 — Threat Modeling برای یک SPA شامل چه چیزهایی است؟

دارایی‌های حساس، actorها، flow داده و trust boundary مرورگر/API/CDN را مشخص می‌کنم. تهدیدهایی مثل XSS، CSRF، سرقت session، access control و supply chain را بررسی و بر اساس impact/likelihood اولویت می‌دهم. برای هر مورد کنترل و تست و owner تعیین می‌کنم؛ client را محیط trusted نمی‌دانم.

**کلیدواژه‌ها:** threat modeling STRIDE trust boundary security SPA


### OPS-12 — چگونه Trusted Types می‌تواند در برابر DOM XSS کمک کند؟

در مرورگر پشتیبان، Trusted Types با CSP می‌تواند بعضی sinkهای DOM را مجبور کند به جای string خام مقدار تولیدشده توسط policy معتبر بگیرند. policy باید sanitize واقعی کند؛ policy که همه input را قبول کند بی‌فایده است. feature detection و rollout report-only و رفع sinkها را در نظر می‌گیرم.

**کلیدواژه‌ها:** Trusted Types CSP require-trusted-types-for DOM XSS sinks


### OPS-13 — Subresource Integrity برای script خارجی چه کاربرد و محدودیتی دارد؟

با integrity hash مشخص می‌کنم مرورگر فقط resource با بایت‌های مورد انتظار را قبول کند. برای CDN cross-origin تنظیم CORS و crossorigin لازم است. فایل third party که دائماً تغییر می‌کند به hash جدید نیاز دارد؛ SRI جای CSP، update dependency و trust provider را نمی‌گیرد.

**کلیدواژه‌ها:** SRI integrity crossorigin CDN script supply chain


### OPS-14 — چگونه دسترسی به داده در یک Micro-Frontend را محدود می‌کنید؟

remote module در همان JS realm معمولاً به امکانات صفحه host دسترسی دارد؛ Module Federation مرز امنیت واقعی نیست. برای کد غیرقابل اعتماد iframe sandbox/origin مستقل و postMessage با contract محدود می‌خواهم. سرور permission هر عملیات را مستقل بررسی می‌کند و secret در client قرار نمی‌دهم.

**کلیدواژه‌ها:** microfrontend security isolation iframe sandbox authorization


### OPS-15 — چطور Content Security Policy را هنگام مهاجرت سیستم قدیمی rollout می‌کنید؟

اول policy Report-Only می‌گذارم و violationها را تحلیل می‌کنم؛ inline scriptهای غیرضروری را حذف یا nonce/hash معتبر می‌دهم. third party originها را allowlist محدود می‌کنم. بعد enforce تدریجی روی مسیرها با monitoring انجام می‌دهم. گزارش‌ها نباید داده حساس لو بدهند.

**کلیدواژه‌ها:** CSP rollout report only nonce legacy unsafe-inline


### OPS-16 — چگونه JWT expiration و clock skew را در UI مدیریت می‌کنید؟

زمان exp برای UX پیش‌آگاهی است ولی client owner اعتبار token نیست. refresh را با single-flight و skew محدود قابل تنظیم مدیریت می‌کنم و روی 401 نتیجه واقعی سرور را می‌پذیرم. token expired یا refresh fail شده به login امن می‌رود؛ decoding JWT بدون verification مجوز محسوب نمی‌شود.

**کلیدواژه‌ها:** JWT exp refresh session clock skew authentication


### OPS-17 — چگونه Session Fixation یا سرقت session را از دید معماری client/server کاهش می‌دهید؟

session ID بعد login/تغییر privilege باید سمت سرور rotate شود. cookie Secure، HttpOnly و SameSite مناسب دارد؛ transport TLS و invalidation سمت سرور ضروری است. client cache و auth state را هنگام تغییر session جدا می‌کند. کنترل XSS و CSRF و timeout session از هم مستقل‌اند.

**کلیدواژه‌ها:** session security session rotation secure cookie logout


### OPS-18 — چطور OAuth/OIDC را در SPA بدون افشای Client Secret استفاده می‌کنید؟

SPA public client است و secret واقعی در bundle قابل حفظ نیست. از flow استاندارد Authorization Code + PKCE با کتابخانه معتبر و state/nonce و redirect URI دقیق استفاده می‌کنم؛ اگر BFF داریم token حساس می‌تواند سمت سرور بماند. ذخیره، refresh و logout طبق threat model و قرارداد IdP است.

**کلیدواژه‌ها:** OAuth OIDC Authorization Code PKCE SPA BFF


### OPS-19 — چگونه از داده کاربر در Cache Service Worker پس از تغییر account محافظت می‌کنید؟

cache عمومی و خصوصی را جدا می‌کنم و cache حساس را پیش‌فرض خاموش می‌گذارم. در logout یا تغییر account queue و cache خصوصی را پاک و درخواست pending را cancel/guard می‌کنم. strategy SW باید allowlist مسیر و سیاست no-store را صریح رعایت کند. سناریوی offline login کاربر دوم را تست می‌کنم.

**کلیدواژه‌ها:** PWA private data user switch cache isolation security


### OPS-20 — چگونه از افشای اطلاعات حساس توسط URL و Analytics جلوگیری می‌کنید؟

password/token و اطلاعات حساس را در path/query نمی‌گذارم چون history، log و referrer می‌توانند آن را ثبت کنند. روی telemetry allowlist فیلدها و redaction دارم و referrer-policy مناسب می‌گذارم. analytics third party فقط داده ضروری با مجوز/سیاست سازمان دریافت می‌کند.

**کلیدواژه‌ها:** PII URL query referrer analytics privacy redaction


### OPS-21 — چگونه تست امنیتی Authorization را از رفتار UI جدا می‌کنید؟

در UI عدم نمایش action و redirect مناسب را تست می‌کنم اما API test جدا با user کم‌مجوز و resource متعلق به tenant دیگر باید 403 یا رفتار مجاز قرارداد را بگیرد. CORS یا route guard امنیت نیستند. تغییر role و session stale را هم سمت client و server آزمایش می‌کنم.

**کلیدواژه‌ها:** RBAC API authorization security E2E negative tests


### OPS-22 — چگونه Frontend در برابر قطع سرویس Feature Flag مقاوم باشد؟

برای هر flag default امن و timeout تعریف می‌کنم؛ اگر سرویس unavailable شد UI ضروری از کار نیفتد. cached config با TTL و version برای flag غیرحساس قابل استفاده است. feature flag امنیتی سمت client کافی نیست و backend permission مستقل دارد.

**کلیدواژه‌ها:** feature flag fallback cache fail safe offline


### OPS-23 — چطور خطاهای 429 را در فرانت مدیریت می‌کنید؟

rate limiting سمت سرور enforce می‌شود؛ client header Retry-After را طبق قرارداد می‌خواند و retry محدود با jitter انجام می‌دهد. UI پیام زمان تلاش مجدد یا action دستی دارد. debounce/dedup درخواست تکراری کمک می‌کند، ولی با تغییر client نمی‌خواهم محدودیت امنیتی را دور بزنم.

**کلیدواژه‌ها:** HTTP 429 rate limit Retry-After backoff UX


### OPS-24 — چطور Browser Storage برای صف آفلاین مقاوم در برابر خراب شدن داده باشد؟

schema version و transaction اتمیک برای mutation و metadata می‌گذارم، در startup داده را validate و entry خراب را quarantine می‌کنم. migration قابل recover و quota handling دارم. داده sync نشده را بی‌خبر حذف نمی‌کنم؛ UI خطا و export مجاز یا retry ارائه می‌دهد.

**کلیدواژه‌ها:** IndexedDB transaction data migration storage corruption offline


---

## جاوااسکریپت و TypeScript سطح معماری (ADVJS)


### ADVJS-01 — چرا انتقال یک ArrayBuffer به Worker ممکن است کد فرستنده را خراب کند؟

وقتی ArrayBuffer را در transfer list پاس می‌دهم مالکیت منتقل و buffer مبدا detached می‌شود. اگر هنوز view قبلی را مصرف کنم داده معتبر ندارد. قبل انتقال ownership را روشن می‌کنم، اگر استفاده مشترک لازم است copy یا مدل shared سازگار می‌خواهم و در test حالت detached را می‌سنجم.

**کلیدواژه‌ها:** Transferable detached buffer structured clone worker


### ADVJS-02 — چگونه با Async Generator یک stream داده را پردازش می‌کنید؟

async function* می‌تواند chunk را وقتی آماده شد yield کند و مصرف‌کننده با for await یکی‌یکی بخواند. این مدل مصرف تدریجی و cancellation با return/finally را ساده می‌کند. اگر producer مستقل سریع است queue همچنان باید سقف و سیاست backpressure داشته باشد.

**کلیدواژه‌ها:** async generator async iterator for await backpressure


### ADVJS-03 — چه فرقی بین ReadableStream و Promise برای پاسخ API بزرگ هست؟

Promise.json معمولاً صبر می‌کند body کامل parse شود. ReadableStream اجازه می‌دهد chunkها را تدریجی با decoder و parser مناسب بخوانم و progress/abort و backpressure بهتر داشته باشم. مرز chunk لزوماً مرز JSON یا کاراکتر نیست؛ باید framing مثل NDJSON یا parser streaming مناسب داشته باشم.

**کلیدواژه‌ها:** ReadableStream streaming fetch response.body decoder backpressure


### ADVJS-04 — چگونگی کار AbortSignal در pipeline چند مرحله‌ای async را توضیح دهید.

AbortController فقط عملیات‌هایی را لغو می‌کند که signal را می‌پذیرند؛ اگر بعد fetch پردازش async دیگری دارم باید signal.aborted یا throwIfAborted را در نقاط مناسب بررسی کنم. signal را از caller تا API adapter پاس می‌دهم و cleanup در finally انجام می‌دهم. لغو mutation به معنی rollback سرور نیست.

**کلیدواژه‌ها:** AbortSignal cancellation fetch async chain signal aborted


### ADVJS-05 — چه زمانی Promise.resolve باعث ایجاد Microtask می‌شود و چه زمانی نه؟

خود Promise.resolve مقدار را wrap می‌کند؛ callback ثبت‌شده با then روی Promise settled به microtask می‌رود. executor سازنده Promise synchronous اجرا می‌شود و await ادامه تابع را asynchronous می‌کند. برای yield به Paint نباید صرفاً Promise.resolve پشت سر هم استفاده کرد.

**کلیدواژه‌ها:** Promise.resolve microtask then async await executor


### ADVJS-06 — چه فرقی بین Object.is و === در JavaScript است و React چرا اهمیت می‌دهد؟

Object.is(NaN,NaN) true و Object.is(0,-0) false است؛ === برعکس این دو حالت عمل می‌کند. React در مقایسه state و dependency معمولاً Object.is استفاده می‌کند. در object هر دو reference identity را می‌سنجند؛ محتوا برابر با reference جدید اشتباه گرفته نمی‌شود.

**کلیدواژه‌ها:** Object.is equality NaN negative zero dependency React


### ADVJS-07 — چرا استفاده از FinalizationRegistry برای Cleanup حیاتی قابل اعتماد نیست؟

GC زمان قطعی ندارد و finalizer ممکن است دیر یا اصلاً در زمان موردنیاز اجرا نشود. برای resource مهم مثل listener، socket و worker باید lifecycle و cleanup صریح داشته باشم. WeakRef/FinalizationRegistry برای metadata یا بهینه‌سازی غیرحیاتی با طراحی محتاطانه مناسب است.

**کلیدواژه‌ها:** FinalizationRegistry WeakRef GC nondeterministic cleanup


### ADVJS-08 — چگونگی تشخیص اشتباه WeakMap برای Cache نتایج API چیست؟

WeakMap برای key وابسته به identity object و عمر آن مناسب است، نه query key string و cache قابل eviction. برای API key قابل ساخت مجدد و TTL/LRU یا query library استفاده می‌کنم. WeakMap قابلیت enumerate ندارد و زمان آزادشدن GC قابل پیش‌بینی نیست.

**کلیدواژه‌ها:** WeakMap cache key primitive TTL garbage collection


### ADVJS-09 — چگونه از Prototype Pollution در merge ورودی نامطمئن جلوگیری می‌کنید؟

ورودی را با schema allowlist و نوع درست validate می‌کنم و merge عمیق دلخواه داده خارجی را حذف یا از library امن استفاده می‌کنم. کلیدهای خطرناک constructor/prototype و __proto__ را طبق سیاست رد می‌کنم، برای dictionary Map یا object بدون prototype مناسب است. denylist به‌تنهایی تضمین جامع نیست.

**کلیدواژه‌ها:** prototype pollution object merge untrusted input safe schema


### ADVJS-10 — چگونه ESM live binding باعث خطای Circular Import می‌شود؟

import در ESM binding زنده است نه کپی value. در cycle اگر قبل initialization یک let/const export به آن دسترسی پیدا کنیم ReferenceError ممکن است رخ دهد. من dependency graph و جهت import را اصلاح می‌کنم؛ تغییر همه declarationها به var فقط خطا را پنهان می‌کند.

**کلیدواژه‌ها:** ES modules live binding temporal dead zone circular import


### ADVJS-11 — چطور استفاده از Proxy با Private Field کلاس ممکن است مشکل ایجاد کند؟

متدی که به #field دسترسی دارد به brand واقعی instance نیاز دارد. فراخوانی متد با this برابر Proxy ممکن است brand check fail شود. برای چنین classهایی wrapper ساده یا bind هدفمند به target با trade-off trap را بررسی می‌کنم؛ Proxy کاملاً transparent برای همه objectها نیست.

**کلیدواژه‌ها:** Proxy private fields brand check Reflect receiver class


### ADVJS-12 — چگونه یک Type-safe Cache API با Generic طراحی می‌کنید؟

یک type map مثل interface CacheMap {user:User; settings:Settings} تعریف می‌کنم و get<K extends keyof CacheMap>(key:K):CacheMap[K] یا undefined می‌دهم. set هم value متناظر را می‌گیرد. serialization و validation runtime جدا لازم است؛ TypeScript storage خراب یا API تغییرکرده را چک نمی‌کند.

**کلیدواژه‌ها:** TypeScript generic registry map key value indexed access


### ADVJS-13 — چگونه از Type Guard اشتباه که compiler را فریب می‌دهد جلوگیری می‌کنید؟

تابع isUser(x): x is User قول به compiler است و اگر فقط وجود name را چک کند بقیه fieldها تضمین نیست. شرط‌ها را کامل و edge caseها را تست می‌کنم یا schema معتبر می‌سازم. assertion و predicate را نزدیک boundary نگه می‌دارم تا اعتماد بی‌جا پخش نشود.

**کلیدواژه‌ها:** custom type guard predicate unsafe TypeScript runtime schema


### ADVJS-14 — تفاوت exhaustive switch با default خالی در TypeScript چیست؟

اگر action union باشد و در default متغیر را به never اختصاص دهم، اضافه شدن نوع جدید بدون case در compile time مشخص می‌شود. default خالی ممکن است event را بی‌صدا نادیده بگیرد. داده از بیرون باید قبل narrowing validate شود؛ never فقط قرارداد compile-time است.

**کلیدواژه‌ها:** never exhaustiveness discriminated union compile time


### ADVJS-15 — چه زمانی Branded Type برای ID و واحد اندازه‌گیری استفاده می‌کنید؟

TypeScript ساختاری است و UserId و OrderId ساده string با هم سازگارند. brand با unique symbol می‌تواند اشتباه پاس‌دادن ID یا واحد را در compile time بگیرد. brand را در factory/validation می‌سازم نه با as پراکنده؛ runtime هنوز همان primitive است.

**کلیدواژه‌ها:** branded type opaque type nominal TypeScript UserId OrderId


### ADVJS-16 — چگونه Template Literal Type به طراحی Registry یا Route کمک می‌کند؟

نوع کلید را مثل domain به علاوه action با template literal محدود می‌کنم تا namespacing و event name اشتباه compile-time معلوم شود. در registry از union کلیدهای مجاز استفاده می‌کنم. برای route و payload واقعی runtime validation همچنان لازم است و type پیچیده را اگر usability خراب شود ساده می‌کنم.

**کلیدواژه‌ها:** template literal types route key TypeScript typed events


### ADVJS-17 — چطور از any در migration تدریجی پروژه JavaScript به TypeScript جلوگیری می‌کنید؟

از ماژول‌های pure و contractهای پرریسک شروع می‌کنم، allowJs/checkJs و strict را مرحله‌ای بر اساس package فعال می‌کنم. داده نامطمئن unknown و narrowing می‌خواهد؛ any موقت را با TODO و owner محدود می‌کنم. type coverage و lint روند migration را قابل اندازه‌گیری می‌کند.

**کلیدواژه‌ها:** TypeScript migration strict allowJs checkJs unknown boundary


### ADVJS-18 — چگونه Dependency Injection در TypeScript بدون container پیاده می‌کنید؟

interface برای repository/logger تعریف و در factory use case به عنوان argument inject می‌کنم. UI composition root implementation واقعی را می‌دهد و unit test fake کوچک. container بزرگ برای feature ساده لازم نیست و dependency پنهان ایجاد می‌کند؛ lifetime و cleanup resourceها را صریح نگه می‌دارم.

**کلیدواژه‌ها:** dependency injection interface factory testability


### ADVJS-19 — چرا TypeScript با نوع readonly array تضمین Deep Immutability ندارد؟

ReadonlyArray متد mutation array را از این reference منع می‌کند ولی عناصر object هنوز mutate می‌شوند و alias mutable می‌تواند آرایه را تغییر دهد. DeepReadonly در compile time می‌تواند قرارداد سخت‌تر بدهد ولی runtime freeze جداست. برای state از structural sharing و policy ownership استفاده می‌کنم.

**کلیدواژه‌ها:** ReadonlyArray readonly deep readonly shallow TypeScript


### ADVJS-20 — چگونه از Double Assertion مثل as unknown as T پرهیز می‌کنید؟

double assertion compiler را دور می‌زند و اگر داده ناسازگار باشد runtime error باقی است. مرز conversion را با mapper و validation درست می‌کنم و type generic را دقیق‌تر طراحی می‌کنم. اگر API خارجی type ناقص دارد wrapper کوچک و test می‌نویسم و assertion را در همان نقطه محدود نگه می‌دارم.

**کلیدواژه‌ها:** double assertion TypeScript unsafe casting unknown boundary


---

## دسترس‌پذیری، PWA و تاب‌آوری در مقیاس تیم (ADVUX)


### ADVUX-01 — چگونه Accessibility را در Design System به صورت سازمانی enforce می‌کنید؟

primitiveهای button، dialog، input و combobox را با semantics و keyboard درست در library مشترک می‌سازم. story و axe و تست دستی برای هر release داریم. در PR checklist و آموزش designer/developer می‌گذارم و accessibility defect را بر اساس impact اولویت می‌دهم. library خوب جای بررسی صفحه نهایی را نمی‌گیرد.

**کلیدواژه‌ها:** Accessibility governance design system WCAG audit


### ADVUX-02 — چگونه یک Data Grid قابل دسترس را با virtualization طراحی می‌کنید؟

اگر جدول فقط خواندنی است table semantic را ترجیح می‌دهم؛ grid تعاملی نیاز به keyboard pattern دارد. تعداد و index ردیف واقعی را در صورت virtualization با ARIA مناسب اعلام می‌کنم، focus آیتم خارج viewport را با scroll کنترل می‌کنم و test screen reader واقعی و حالت pagination قابل استفاده دارم.

**کلیدواژه‌ها:** accessible grid virtualization aria-rowcount aria-rowindex keyboard


### ADVUX-03 — چگونه UI یک فرم پیچیده را برای کاربر کم‌توان و شبکه ضعیف طراحی می‌کنید؟

label واضح، ترتیب focus طبیعی، validation فیلدی و summary خطا می‌گذارم. فرم روی failure داده را حفظ و retry مناسب دارد؛ draft فقط با سیاست privacy ذخیره می‌شود. input را با keyboard و screen reader و network throttling تست می‌کنم و نیازی به حرکت دقیق ماوس نیست.

**کلیدواژه‌ها:** inclusive design form draft error focus resilience


### ADVUX-04 — تفاوت aria-hidden و inert و hidden در Modal چیست؟

aria-hidden عنصر را از accessibility tree مخفی می‌کند ولی مثل inert جلوی focus و تعامل را لزوماً نمی‌گیرد. inert subtree را غیرتعاملی و معمولاً از accessibility tree خارج می‌کند. hidden نمایش را حذف می‌کند. برای پس‌زمینه modal از primitive مناسب/inert و focus management استفاده می‌کنم، نه aria-hidden روی عنصر دارای focus.

**کلیدواژه‌ها:** aria-hidden inert hidden dialog background focus


### ADVUX-05 — چطور Drag and Drop قابل دسترس می‌سازید؟

برای drag pointer، مسیر جایگزین keyboard مثل دکمه move up/down یا reorder menu می‌گذارم. بعد حرکت وضعیت و موقعیت جدید را با live region کوتاه اعلام می‌کنم و focus حفظ می‌شود. کنترل مناسب touch و target کافی و undo برای خطا دارم؛ تغییر وضعیت فقط با رنگ نشان داده نمی‌شود.

**کلیدواژه‌ها:** drag drop accessibility keyboard alternative live region


### ADVUX-06 — چگونه Error Summary برای فرم طولانی طراحی می‌کنید؟

در submit ناموفق summary شامل لینک به فیلد خطادار می‌دهم و focus منطقی روی summary یا اولین فیلد قرار می‌گیرد. هر فیلد پیام محلی و ارتباط با aria-describedby دارد. خطای سرور را به field code map می‌کنم و مقدار معتبر را حفظ می‌کنم؛ صفحه را بی‌دلیل reset نمی‌کنم.

**کلیدواژه‌ها:** error summary validation focus aria-describedby forms


### ADVUX-07 — چگونه در PWA هنگام Update کاربر آفلاین و دارای Draft را مدیریت می‌کنید؟

نسخه جدید را آماده اعلام می‌کنم ولی auto reload نمی‌کنم تا draft از دست نرود. اگر کاربر آفلاین است sync status و سازگاری schema را بررسی و update را تا امکان امن عقب می‌اندازم. draft در storage مجاز با version نگهداری می‌شود؛ migration و rollback و چند تب را تست می‌کنم.

**کلیدواژه‌ها:** PWA update offline draft persistence migration waiting SW


### ADVUX-08 — چرا Service Worker نباید برای هر نوع Request از Cache First استفاده کند؟

فایل hashدار مناسب cache first است ولی داده پرتغییر ممکن است stale و داده خصوصی افشا شود. روش request، مسیر، credentials و policy را allowlist می‌کنم؛ mutationها را با queue/sync مخصوص در صورت نیاز انجام می‌دهم نه cache response. navigation fallback نباید پاسخ HTML به API بدهد.

**کلیدواژه‌ها:** PWA caching GET POST network first sensitive freshness


### ADVUX-09 — چگونه Service Worker را از Cache Poisoning محافظت می‌کنید؟

فقط origin و مسیر مورداعتماد و روش مناسب را cache می‌کنم، status و content type مورد انتظار را بررسی می‌کنم و opaque response را بی‌هدف cache نمی‌کنم. query key و variation واقعی محتوا را حفظ می‌کنم و داده خصوصی را جدا یا ذخیره نمی‌کنم. policy version و cleanup و تست cache miss لازم است.

**کلیدواژه‌ها:** cache poisoning SW cache allowlist query validation response type


### ADVUX-10 — چگونه offline state را بین بخش‌های مختلف برنامه هماهنگ می‌کنید؟

یک وضعیت اتصال تقریبی و آخرین sync معتبر تعریف می‌کنم، ولی خرابی API خاص را از offline عمومی جدا می‌کنم. هر feature capability آفلاین و fallback خود را دارد. query retry و queue mutation مشترک و dedup کنترل می‌شود؛ banner اطلاعاتی نباید کل app را قفل کند.

**کلیدواژه‌ها:** offline readiness network status sync status query cache


### ADVUX-11 — چگونه Update Service Worker را با Versioned API سازگار نگه می‌دارید؟

ممکن است tab قدیمی چند ساعت یا روز فعال بماند، پس backend تا زمان توافقی contract قبلی را حفظ می‌کند. app shell و asset نسخه‌دار سازگار release می‌شوند، API cache version key دارد. تغییر breaking با deprecation و rollout هماهنگ و refresh اختیاری پیش می‌رود.

**کلیدواژه‌ها:** SW old client backend backward compatibility API evolution


### ADVUX-12 — چگونه تیم را برای نگهداری اپ Offline-first آماده می‌کنید؟

در ADR مشخص می‌کنم چه داده‌ای offline خوانده/نوشته می‌شود، مالکیت mutation و conflict چطور است و privacy چه محدودیتی دارد. test matrix شامل offline، reconnect، چند تب، quota و version migration است. dashboard sync backlog و retry error داریم و runbook رفع خرابی می‌نویسیم.

**کلیدواژه‌ها:** offline first architecture ADR test matrix sync runbook


### ADVUX-13 — چگونه رفتار یک اپ را هنگام Load Failure ماژول Lazy مقاوم می‌کنید؟

ابتدا تفاوت offline، failure CDN و asset حذف‌شده نسخه قدیمی را تشخیص می‌دهم. Error Boundary action retry یا reload کنترل‌شده می‌دهد؛ retry بی‌نهایت روی lazy promise fail شده نمی‌گذارم. assetهای hashed قدیمی را نگه می‌دارم و telemetry release/URL بدون secret ثبت می‌کنم.

**کلیدواژه‌ها:** ChunkLoadError lazy import retry stale deployment fallback


### ADVUX-14 — چگونه یک تست Chaos Engineering سبک برای Frontend طراحی می‌کنید؟

در محیط تست، latency، timeout، پاسخ malformed، قطع شبکه و failure یک widget را شبیه‌سازی می‌کنم. انتظار مشخص مثل حفظ draft، fallback مستقل، no duplicate submit و بازیابی پس reconnect را assert می‌کنم. آزمایش production بدون محدوده و مجوز انجام نمی‌دهم.

**کلیدواژه‌ها:** resilience testing chaos network slow blocked API partial failure


### ADVUX-15 — چگونه از نمایش اطلاعات قدیمی در اپ Offline جلوگیری نمی‌کنید بلکه آن را شفاف می‌کنید؟

اگر داده آفلاین مجاز است آن را حذف نمی‌کنم؛ آخرین زمان sync و نشان stale را واضح نمایش می‌دهم. اقدام وابسته به اطلاعات دقیق یا حساس را تا اتصال و revalidation محدود می‌کنم. وقتی آنلاین شد refetch و اختلاف را به شیوه مناسب domain حل می‌کنم.

**کلیدواژه‌ها:** stale data last synced UX offline cache freshness


### ADVUX-16 — چگونه یک تیم چندزبانه را برای Accessibility کدهای مشترک هماهنگ می‌کنید؟

قرارداد lang/dir، semantic token و label ترجمه‌شده را در component library تعریف می‌کنم. story فارسی، انگلیسی و رشته طولانی و ترکیبی داریم. QA با keyboard و screen reader روی locale واقعی انجام می‌شود و CI بررسی visual/a11y را مکمل می‌کند.

**کلیدواژه‌ها:** RTL i18n a11y design system QA collaboration


### ADVUX-17 — چطور Version Migration در IndexedDB را بدون گیر کردن روی تب قدیمی مدیریت می‌کنید؟

در onversionchange اتصال DB تب قبلی را می‌بندم و پیام update مناسب نشان می‌دهم تا upgrade blocked نماند. migration در upgrade transaction انجام می‌شود و خطا باید قابل recover باشد. schema backwards compatible در حد امکان و داده pending محافظت می‌شود؛ چند تب و crash را تست می‌کنم.

**کلیدواژه‌ها:** IndexedDB versionchange blocked migration multi tab


### ADVUX-18 — چگونه در معماری Design System تضمین می‌کنید نام Accessible یک icon button از دست نرود؟

در API برای icon-only button نام قابل دسترس الزامی یا pattern روشن می‌گذارم و icon تزئینی را aria-hidden می‌کنم. تست getByRole('button',{name:...}) و axe در story دارم. ترجمه نام باید عمل دکمه را بگوید نه شکل icon؛ مصرف‌کننده هم می‌تواند context مناسب بدهد.

**کلیدواژه‌ها:** accessible name icon button component API regression test


---

## تست و کیفیت نرم‌افزار (TEST)


### TEST-01 — برای یک کامپوننت React پیچیده چه استراتژی تستی طراحی می‌کنید؟

منطق pure را unit test می‌کنم، رفتار component همراه provider و API mock را integration، و مسیرهای اصلی مثل login و checkout را E2E. تست‌ها را بر اساس رفتار کاربر می‌نویسم نه state داخلی. در CI حالت loading، error، success و edge caseها را اجرا می‌کنم و تست‌های کند را محدود به سناریوی ضروری می‌کنم.

**کلیدواژه‌ها:** Testing Testing Pyramid Unit Integration E2E Jest Vitest RTL Playwright


### TEST-02 — تفاوت Unit Test و Integration Test و E2E چیست؟

Unit یک واحد کوچک مثل تابع محاسبه را جدا بررسی می‌کند. Integration تعامل چند بخش مثل فرم و API mock را می‌سنجد. E2E مسیر واقعی کاربر در مرورگر و سیستم نزدیک production را بررسی می‌کند. هرچه scope بالاتر برود اعتماد به جریان کلی بیشتر و هزینه اجرا/debug معمولاً بالاتر است.

**کلیدواژه‌ها:** Unit Integration End to End Testing Pyramid scope


### TEST-03 — چگونه یک فرم ورود React را با React Testing Library تست می‌کنید؟

فرم را با provider مناسب render می‌کنم؛ با getByRole و getByLabelText فیلد را پیدا می‌کنم و با userEvent تایپ و submit می‌کنم. خطای validation و API، غیرفعال شدن submit حین loading و مسیر موفق را assert می‌کنم. به جای class name یا state داخلی نتیجه قابل مشاهده کاربر را می‌سنجم.

**کلیدواژه‌ها:** RTL React Testing Library getByRole userEvent login form


### TEST-04 — در RTL چه تفاوتی بین getBy، queryBy و findBy وجود دارد؟

getBy برای عنصری است که همین الان باید باشد و در صورت نبودن throw می‌کند. queryBy برای بررسی نبودن عنصر مناسب است و اگر پیدا نشود null می‌دهد. findBy promise است و برای ظاهر شدن asynchronous منتظر می‌ماند. برای منوی loading که بعداً باز می‌شود await screen.findByRole(...) می‌زنم.

**کلیدواژه‌ها:** RTL query selectors async waitFor


### TEST-05 — چرا getByRole نسبت به data-testid اولویت دارد؟

getByRole همراه accessible name به رفتار واقعی و semantics نزدیک است. اگر button به div غیرقابل‌دسترسی تبدیل شود تست ممکن است مشکل را بگیرد. data-testid برای مواردی که query معنایی مناسب ندارد مفید است، اما استفاده همه‌جا تست را به جزئیات implementation وابسته می‌کند.

**کلیدواژه‌ها:** RTL semantic role accessible name accessibility testing


### TEST-06 — چطور درخواست API را در تست mock می‌کنید؟

ترجیح می‌دهم MSW درخواست را در مرز network intercept کند تا logic واقعی fetch و parsing هم تست شود. handlerهای موفق، ۴۰۰، ۵۰۰ و delay تعریف می‌کنم و بین تست‌ها reset می‌کنم. mock مستقیم تابع برای unit test خوب است ولی ممکن است باگ integration را مخفی کند.

**کلیدواژه‌ها:** MSW Mock Service Worker fetch axios mock network


### TEST-07 — چطور loading، error و retry را در تست asynchronous بررسی می‌کنید؟

با MSW پاسخ اول را با delay و خطا می‌دهم؛ اول spinner یا status را assert می‌کنم، بعد منتظر نمایش error می‌مانم. روی retry با userEvent کلیک می‌کنم و پاسخ موفق می‌دهم؛ نتیجه و حذف loading را بررسی می‌کنم. به جای sleep ثابت از findBy یا waitFor استفاده می‌کنم.

**کلیدواژه‌ها:** async test waitFor findBy MSW loading retry


### TEST-08 — با fake timers چگونه Debounce را تست می‌کنید؟

fake timer فعال می‌کنم، چند بار handler را صدا می‌زنم و چک می‌کنم قبل از delay اجرا نشده. زمان را جلو می‌برم و assert می‌کنم فقط یک‌بار با آخرین ورودی اجرا شده. timerهای باقی‌مانده و real timer را بعد تست restore می‌کنم؛ برای userEvent تنظیم advanceTimers را هم هماهنگ می‌کنم.

**کلیدواژه‌ها:** Jest Vitest Fake Timers debounce advanceTimersByTime


### TEST-09 — چطور Race Condition در autocomplete را تست می‌کنید؟

دو درخواست A و B می‌سازم؛ پاسخ B را زودتر و A را دیرتر برمی‌گردانم. assert می‌کنم حتی بعد از رسیدن A، نتیجه B در UI باقی بماند و error لغو نمایش داده نشود. با deferred promise یا delay کنترل‌شده تست را deterministic می‌کنم.

**کلیدواژه‌ها:** Race condition MSW deferred promise stale response abort requestId


### TEST-10 — چطور custom hook را تست می‌کنید؟

اگر hook از طریق UI رفتار قابل مشاهده دارد اول component مصرف‌کننده را تست می‌کنم. برای API مستقل hook از renderHook همراه wrapper مناسب استفاده می‌کنم. تغییر state از طریق act، rerender با props جدید، error و unmount cleanup را بررسی می‌کنم. تست نباید به تعداد فراخوانی داخلی غیرضروری وابسته باشد.

**کلیدواژه‌ها:** renderHook act custom hook RTL


### TEST-11 — چطور تشخیص می‌دهید که یک تست coverage بالا ولی ارزش کمی دارد؟

Coverage فقط نشان می‌دهد خط اجرا شده، نه اینکه رفتار درست assert شده. branch coverage برای شرط‌ها و edge case خوب است. اگر تست حتی وقتی منطق را خراب می‌کنم پاس شود، assertion ناقص است. mutation testing مثل Stryker می‌تواند چنین نقاطی را نشان دهد.

**کلیدواژه‌ها:** Code Coverage branch mutation testing assertions


### TEST-12 — چطور تست‌های flaky را تحلیل و رفع می‌کنید؟

اول فرکانس fail و trace را جمع می‌کنم؛ به زمان ثابت، داده مشترک، شبکه و ترتیب test شک می‌کنم. با انتظار روی condition، mock کنترل‌شده، fixture مستقل و reset state باگ را رفع می‌کنم. retry در CI موقتاً کمک تشخیصی است نه راه‌حل اصلی.

**کلیدواژه‌ها:** Flaky Test nondeterministic CI sleep race isolation


### TEST-13 — چطور با Playwright جریان checkout را تست می‌کنید؟

با fixture کاربر و داده قابل پیش‌بینی وارد می‌شوم، کالا را انتخاب می‌کنم و فرم را از طریق locatorهای معنایی پر می‌کنم. وضعیت نهایی و پیام موفق را assert می‌کنم. سرویس پرداخت را در محیط تست با sandbox یا mock کنترل می‌کنم و برای خطا trace و screenshot می‌گیرم.

**کلیدواژه‌ها:** Playwright E2E browser test locator trace checkout


### TEST-14 — چطور Contract Testing از خراب شدن فرانت بعد از تغییر API جلوگیری می‌کند؟

ساختار پاسخ و شرایط لازم مصرف‌کننده را به صورت contract مشخص می‌کنم. با ابزار Pact یا بررسی schema در CI مطمئن می‌شوم provider این انتظارات را هنوز برآورده می‌کند. Contract جای E2E یا validation runtime را نمی‌گیرد؛ بیشتر ناسازگاری بین تیم‌ها را زود آشکار می‌کند.

**کلیدواژه‌ها:** Contract Test Pact schema OpenAPI API DTO


### TEST-15 — فرق Snapshot Test با Visual Regression چیست؟

Snapshot معمولاً ساختار serial شده را مقایسه می‌کند و الزاماً تغییر پیکسل را نمی‌بیند. Visual Regression تصویر واقعی کامپوننت را در محیط ثابت مقایسه می‌کند. برای تغییر UI از story در stateهای مختلف و screenshot مرجع استفاده می‌کنم و تغییر تاییدشده را آگاهانه approve می‌کنم.

**کلیدواژه‌ها:** Snapshot Visual Regression Storybook screenshot Chromatic Percy


### TEST-16 — چگونه Accessibility را به فرآیند تست اضافه می‌کنید؟

با axe در تست integration یا E2E مشکلات قابل تشخیص خودکار را می‌گیرم. بعد با keyboard مسیر focus و modal را دستی بررسی می‌کنم و با screen reader نام و وضعیت کنترل را می‌سنجم. axe پوشش کامل دسترس‌پذیری ندارد؛ review دستی ضروری است.

**کلیدواژه‌ها:** axe jest-axe Playwright accessibility keyboard screen reader WCAG


### TEST-17 — چطور reducer را تست می‌کنید؟

reducer را با state اولیه و action مشخص صدا می‌زنم، next state و عدم mutation state قبلی را assert می‌کنم. سناریوهای request شروع، موفق، شکست و پاسخ قدیمی را جدا تست می‌کنم. برای اتصال action به UI هم چند integration test می‌گذارم.

**کلیدواژه‌ها:** useReducer Redux pure reducer transition action immutability


### TEST-18 — چطور subscription یا cleanup مربوط به کامپوننت را تست می‌کنید؟

بعد از render بررسی می‌کنم subscription برقرار شده، unmount می‌کنم و می‌بینم unsubscribe یا abort انجام شده. در StrictMode مهم این است که بعد از setup-cleanup دوباره فقط یک منبع فعال باشد؛ تعداد دقیق call را بی‌دلیل قفل نمی‌کنم. عدم دریافت event بعد unmount را هم می‌سنجم.

**کلیدواژه‌ها:** cleanup unmount listener subscription StrictMode test


### TEST-19 — چطور تست‌های پروژه بزرگ را در CI سریع نگه می‌دارید؟

unit و integration را موازی می‌کنم و در monorepo با dependency graph تست affected را می‌گیرم. E2E را shard می‌کنم و artifact مثل trace نگه می‌دارم؛ تست‌های حیاتی را روی merge و مجموعه کامل را دوره‌ای اجرا می‌کنم. cache باید به ورودی‌های build و lockfile وابسته باشد.

**کلیدواژه‌ها:** CI test parallel sharding affected cache Nx


### TEST-20 — Mock و Stub و Spy چه تفاوتی دارند؟

Stub پاسخ از پیش تعیین‌شده می‌دهد. Spy فراخوانی یا آرگومان را مشاهده می‌کند و می‌تواند رفتار واقعی را حفظ کند. Mock معمولاً رفتار یا انتظار از تعامل را کنترل می‌کند. برای رفتار کاربر ترجیح می‌دهم نتیجه واقعی را assert کنم، نه تعداد call همه تابع‌های داخلی.

**کلیدواژه‌ها:** Test Double mock stub spy jest vi.fn


### TEST-21 — چگونه مدیریت خطا در Error Boundary را تست می‌کنید؟

component فرزند تستی می‌سازم که هنگام render throw کند، سپس fallback را assert می‌کنم. reset یا retry را فعال می‌کنم و برگشت UI را بررسی می‌کنم. خطای event handler و async callback را جدا تست می‌کنم چون boundary معمولی آن‌ها را catch نمی‌کند.

**کلیدواژه‌ها:** Error Boundary error recovery render test fallback


### TEST-22 — چطور تست SSR و hydration mismatch انجام می‌دهید؟

در build نزدیک production HTML اولیه و hydration را در مرورگر تست می‌کنم. console error مربوط به hydration و درست کار کردن interaction را بررسی می‌کنم. داده زمان، locale و random را deterministic می‌کنم و تفاوت محیط server/client را عمداً تست می‌کنم.

**کلیدواژه‌ها:** SSR hydration E2E console error server client


### TEST-23 — چگونه یک باگ production را به Regression Test تبدیل می‌کنید؟

اول با داده کم و مراحل ثابت باگ را بازتولید می‌کنم. تستی می‌نویسم که روی نسخه خراب fail شود، اصلاح می‌کنم و پاس شدن را می‌بینم. تست را در پایین‌ترین سطحی که واقعاً مشکل را می‌گیرد نگه می‌دارم تا در CI تکرار شود.

**کلیدواژه‌ها:** Regression test reproduce minimal fixture bug


### TEST-24 — چگونه تست را از جزئیات implementation مستقل می‌کنید؟

از مسیر واقعی کاربر و خروجی قابل مشاهده مثل متن، role، navigation یا درخواست استفاده می‌کنم. مثلاً به جای assert اینکه setState دو بار اجرا شده، نتیجه کلیک را می‌سنجم. این‌طوری با refactor ساختار component بدون تغییر رفتار، تست‌ها نمی‌شکنند.

**کلیدواژه‌ها:** behavior driven testing implementation detail brittle


---

## جاوااسکریپت پیشرفته (JS)


### JS-01 — در داشبوردی که Promise زیاد دارد چرا Spinner نمایش داده نمی‌شود؟

احتمالاً Main Thread درگیر تخلیه Microtaskهای پشت‌سرهم است. Promise و await لزوماً فرصت Paint نمی‌دهند. در Performance DevTools دنبال Long Task و زنجیره Promise می‌گردم. کار را به chunk تقسیم می‌کنم و بین بخش‌ها به مرورگر فرصت اجرای task و render می‌دهم؛ پردازش CPU-heavy را هم به Web Worker منتقل می‌کنم.

**کلیدواژه‌ها:** Event Loop Microtask Starvation Promise async await هنگ صف ریزوظیفه


### JS-02 — ترتیب اجرای console.log('A')، setTimeout(()=>log('B'),0)، Promise.resolve().then(()=>log('C')) و log('D') چیست؟

خروجی A، D، C، B است. اول کد synchronous روی Call Stack اجرا می‌شود، بعد Promise در microtask queue و بعد callback تایمر در یک task بعدی. صفر بودن delay به معنی اجرای فوری نیست؛ فرصت render هم بین taskها ممکن است ایجاد شود.

**کلیدواژه‌ها:** Event Loop خروجی کد ترتیب Task Microtask


### JS-03 — چرا setTimeout با delay صفر دقیقاً در همان لحظه اجرا نمی‌شود؟

تایمر فقط زمان واجد شرایط شدن callback را مشخص می‌کند. تا stack خالی نشود و microtaskها تمام نشوند، callback اجرا نمی‌شود. مرورگر ممکن است تایمرهای تو در تو یا تب پس‌زمینه را هم محدود کند. برای انیمیشن سراغ requestAnimationFrame می‌روم، نه تایمر دقیق.

**کلیدواژه‌ها:** Timer Task Queue Call Stack rendering


### JS-04 — چطور Proxy با Object.defineProperty فرق دارد و کدام برای reactive state مناسب‌تر است؟

defineProperty روی property مشخص descriptor تعریف می‌کند. Proxy دسترسی به کل target مثل get، set، deleteProperty و has را intercept می‌کند و کلید جدید را هم می‌بیند. برای reactive state پویا گزینه منعطف‌تری است، ولی هزینه و پیچیدگی debug دارد. خود target اگر مستقیم تغییر کند trap اجرا نمی‌شود؛ objectهای nested هم خودبه‌خود proxy نمی‌شوند.

**کلیدواژه‌ها:** Proxy Reflect Meta Programming trap descriptor reactivity getter setter


### JS-05 — چطور با Proxy و Reflect اعتبارسنجی پویا می‌سازید؟

در trap مربوط به set نوع و محدوده مقدار را بررسی می‌کنم؛ مثلاً age منفی را reject می‌کنم و در حالت معتبر return Reflect.set(target,key,value,receiver) می‌زنم. Reflect رفتار استاندارد property را حفظ می‌کند. این اعتبارسنجی صرفاً سمت client است و جای validation سرور را نمی‌گیرد.

**کلیدواژه‌ها:** Proxy Reflect set validation trap Data Binding


### JS-06 — چرا Proxy روی object تودرتو تغییرات داخلی را تشخیص نمی‌دهد؟

Proxy فقط عملیات روی همان wrapper را می‌بیند؛ مثلاً user.profile.name روی profile خام انجام می‌شود. در get می‌توانم object تودرتو را هم proxy کنم و برای حفظ identity و جلوگیری از wrapper تکراری WeakMap داشته باشم. باید مراقب cycle و invariantهای Proxy باشم.

**کلیدواژه‌ها:** deep reactivity nested proxy WeakMap


### JS-07 — چرا پس از باز و بسته کردن یک Modal حافظه مدام بالا می‌رود؟

چند بار modal را باز و بسته می‌کنم و Heap Snapshot قبل و بعد از GC می‌گیرم. Retaining Path نشان می‌دهد چه listener، closure یا subscription هنوز DOM را نگه داشته. در cleanup منابع را پاک می‌کنم، timer و observer را می‌بندم و cache را محدود می‌کنم. افزایش حافظه موقت به‌تنهایی leak نیست؛ باید رشد پایدار بعد از GC را ببینم.

**کلیدواژه‌ها:** Memory Leak Heap Snapshot Retained Size Detached DOM


### JS-08 — چطور در useEffect از Memory Leak مربوط به listener جلوگیری کنیم؟

همان handler که به addEventListener داده‌ام را در cleanup با همان capture از removeEventListener حذف می‌کنم. برای interval هم clearInterval، برای WebSocket هم close و برای observer هم disconnect می‌زنم. اگر dependency عوض شود cleanup قبلی پیش از setup جدید اجرا می‌شود.

**کلیدواژه‌ها:** Cleanup window resize removeEventListener unmount


### JS-09 — WeakMap چه کاربردی دارد و چرا همیشه جای Map را نمی‌گیرد؟

برای metadata وابسته به عمر object از WeakMap استفاده می‌کنم تا خود map مانع GC کلید نشود. ولی نمی‌توانم آن را iterate کنم یا size بگیرم. برای cache قابل شمارش و eviction از Map با TTL و LRU استفاده می‌کنم؛ WeakMap ابزار محدود کردن ظرفیت نیست.

**کلیدواژه‌ها:** WeakMap Map Garbage Collection metadata cache object key


### JS-10 — Closure در یک handler چه زمانی باعث باگ می‌شود؟

Closure به محیط lexical زمان ساخت تابع دسترسی دارد. اگر interval در React نسخه قدیمی state را capture کند، count قبلی را می‌بیند. برای افزایش از setCount(c=>c+1) یا dependency درست استفاده می‌کنم و اگر فقط آخرین مقدار را بدون render لازم داشتم از ref کمک می‌گیرم.

**کلیدواژه‌ها:** Closure Stale Closure Lexical Scope setInterval stale state


### JS-11 — فرق Shallow Copy و Deep Copy در state تودرتو چیست؟

Spread فقط سطح اول را کپی می‌کند؛ object داخلی همچنان reference مشترک است. برای update در React فقط مسیر تغییرکرده را کپی می‌کنم؛ مثلاً {...user, profile:{...user.profile,name}}. Deep copy کل state بی‌دلیل هزینه دارد. structuredClone برای داده‌های قابل clone خوب است ولی function و DOM را کپی نمی‌کند.

**کلیدواژه‌ها:** Shallow Deep Copy spread structuredClone Immer Structural Sharing mutation


### JS-12 — چرا JSON.parse(JSON.stringify(obj)) روش مطمئن Deep Clone نیست؟

JSON بعضی نوع‌ها مثل Date را به string تبدیل می‌کند، Map و Set را درست حفظ نمی‌کند و cycle خطا می‌دهد. structuredClone از cycle و چند نوع built-in پشتیبانی می‌کند ولی function و prototype سفارشی را کامل حفظ نمی‌کند. بسته به نوع داده clone هدفمند یا structural sharing انتخاب می‌کنم.

**کلیدواژه‌ها:** JSON structuredClone Date Map Set undefined circular reference


### JS-13 — چطور بین Debounce و Throttle برای یک صفحه جست‌وجو و اسکرول انتخاب می‌کنید؟

برای سرچ debounce می‌گذارم تا بعد از مکث تایپ درخواست بفرستم؛ برای scroll که بازخورد پیوسته می‌خواهد throttle یا rAF مناسب‌تر است. برای infinite scroll معمولاً IntersectionObserver ساده‌تر است. Debounce درخواست قبلی را cancel نمی‌کند؛ برای آن AbortController و کنترل نتیجه لازم است.

**کلیدواژه‌ها:** Debounce Throttle Rate Limit search scroll leading trailing


### JS-14 — ساختار Debounce ساده را چگونه پیاده می‌کنید؟

یک timer در closure نگه می‌دارم؛ در هر فراخوانی clearTimeout می‌کنم و timer جدید برای fn(...args) می‌گذارم. بعد از توقف event تابع اجرا می‌شود. اگر handler در React ساخته شود reference آن را ثابت نگه می‌دارم و زمان unmount تایمر pending را هم لغو می‌کنم.

**کلیدواژه‌ها:** Debounce setTimeout clearTimeout closure trailing cancel


### JS-15 — چطور پردازش فایل حجیم CSV را بدون هنگ UI انجام می‌دهید؟

parse و محاسبه را به Web Worker منتقل می‌کنم؛ داده را با postMessage می‌فرستم و progress یا نتیجه می‌گیرم. برای ArrayBuffer بزرگ از transferable استفاده می‌کنم تا کپی غیرضروری کم شود. Worker مستقیم DOM ندارد؛ نتیجه در UI اعمال می‌شود و هنگام پایان، لغو یا unmount worker را terminate می‌کنم.

**کلیدواژه‌ها:** Web Worker postMessage Transferable CPU Main Thread CSV


### JS-16 — Web Worker و Service Worker چه تفاوتی دارند؟

Web Worker برای پردازش CPU خارج از main thread است و معمولاً متعلق به صفحه است. Service Worker event-driven است و می‌تواند fetch تحت scope را intercept کند، cache آفلاین را مدیریت کند و مستقل از عمر یک صفحه restart شود. هیچ‌کدام مستقیم DOM ندارند؛ Service Worker را برای محاسبه دائمی در پس‌زمینه انتخاب نمی‌کنم.

**کلیدواژه‌ها:** Web Worker Service Worker background thread offline cache PWA


### JS-17 — Symbol چه کاربردی دارد و آیا property امنیتی ایجاد می‌کند؟

Symbol برای جلوگیری از collision کلیدهای library و protocolهایی مثل Symbol.iterator خوب است. ولی private یا امنیتی نیست؛ با Reflect.ownKeys می‌شود کلید symbol را دید. برای private field واقعی کلاس از #field و برای امنیت واقعی از permission سمت سرور استفاده می‌کنم.

**کلیدواژه‌ها:** Symbol unique key private Reflect.ownKeys Symbol.iterator metadata


### JS-18 — برای جلوگیری از Circular Dependency بین ماژول‌ها چه می‌کنید؟

اول با Madge یا dependency-cruiser گراف import را پیدا می‌کنم. منطق مشترک را از A و B جدا می‌کنم، جهت وابستگی لایه‌ها را مشخص می‌کنم و contract را از implementation جدا می‌کنم. dynamic import گاهی initialization را عقب می‌اندازد ولی مشکل معماری را الزاماً حل نمی‌کند. قانون no-cycle را در CI می‌گذارم.

**کلیدواژه‌ها:** circular import dependency graph DAG Madge ESLint import/no-cycle


### JS-19 — Promise.all و allSettled و race و any چه زمانی مناسب‌اند؟

all وقتی مناسب است که همه نتیجه‌ها لازم باشند؛ با اولین rejection خودش reject می‌شود ولی درخواست‌ها را لغو نمی‌کند. allSettled نتیجه همه را می‌دهد. race با اولین settle تمام می‌شود و any با اولین fulfill؛ اگر همه fail شوند AggregateError می‌دهد. برای لغو، AbortController لازم است.

**کلیدواژه‌ها:** Promise concurrency parallel fail fast aggregate error


### JS-20 — چرا await داخل forEach درست منتظر همه عملیات نمی‌ماند؟

forEach از promise خروجی callback استفاده نمی‌کند؛ بنابراین await کردن خود forEach منتظر تک‌تک درخواست‌ها نمی‌ماند. برای اجرای ترتیبی for...of و await، برای اجرای موازی map و Promise.all به کار می‌برم. اگر تعداد درخواست زیاد باشد concurrency را محدود می‌کنم.

**کلیدواژه‌ها:** async await forEach Promise.all serial parallel


### JS-21 — چگونه تعداد درخواست‌های هم‌زمان را محدود می‌کنید؟

یک صف و سقف عملیات active تعریف می‌کنم؛ مثلاً حداکثر ۵ درخواست. با settle شدن هر promise کار بعدی را شروع می‌کنم و خطا و cancellation را مدیریت می‌کنم. Promise.all روی هزار درخواست سقف concurrency نمی‌گذارد. تعداد مناسب را با محدودیت API و measurement تعیین می‌کنم.

**کلیدواژه‌ها:** Concurrency limit promise queue p-limit backpressure


### JS-22 — چرا Array.sort ممکن است باعث باگ در React شود؟

sort آرایه اصلی را mutate می‌کند. اگر state همان reference را نگه دارد React ممکن است update را نبیند و cache خراب شود. از [...items].sort((a,b)=>a.price-b.price) یا toSorted در محیط سازگار استفاده می‌کنم. comparator عددی مهم است چون sort پیش‌فرض lexical است.

**کلیدواژه‌ها:** Mutation array sort toSorted immutability comparator


### JS-23 — فرق this در Arrow Function و function معمولی چیست؟

Arrow اینِ محیط lexical اطراف را می‌گیرد و bind مقدار this آن را تغییر نمی‌دهد. function عادی به نحوه فراخوانی بستگی دارد؛ اگر متد را جدا پاس بدهم ممکن است context از دست برود. در callbackها arrow خوب است، اما برای متدی که this پویا لازم دارد function مناسب‌تر است.

**کلیدواژه‌ها:** this lexical arrow bind call apply event handler


### JS-24 — Object.freeze آیا state را کاملاً immutable می‌کند؟

freeze فقط object همان سطح را freeze می‌کند، نه objectهای nested. در development می‌توان deep freeze کنترل‌شده یا ابزارهایی مثل Immer داشت. readonly در TypeScript هم صرفاً compile-time است؛ برای React تغییر بخش موردنیاز به صورت immutable کافی است و نیازی نیست همه objectها clone شوند.

**کلیدواژه‌ها:** freeze shallow readonly nested immutability


### JS-25 — چرا typeof null برابر object است و چطور type را دقیق تشخیص می‌دهید؟

typeof null تاریخی است و به معنی object واقعی نیست. برای null مقایسه value === null، برای array از Array.isArray استفاده می‌کنم. instanceof به prototype chain و realm وابسته است و برای بعضی داده‌ها cross-frame مناسب نیست؛ ورودی API را با schema runtime بررسی می‌کنم.

**کلیدواژه‌ها:** typeof null Array.isArray instanceof cross realm


### JS-26 — چگونه ES modules به نگهداری پروژه بزرگ کمک می‌کنند؟

کد را بر اساس مسئولیت به ماژول کوچک تقسیم می‌کنم و API عمومی محدود می‌گذارم. import/export استاتیک به bundler برای tree shaking کمک می‌کند و pure function تست‌پذیرتر است. جدا بودن فایل‌ها به‌تنهایی coupling را کم نمی‌کند؛ مرز و جهت dependency هم باید مشخص باشد.

**کلیدواژه‌ها:** ES6 ESM import export tree shaking modular SOLID


### JS-27 — چرا استفاده از Map برای کلیدهای object بهتر از Object است؟

در Object کلید معمولاً string یا symbol است؛ Map می‌تواند خود object را با identity به عنوان key نگه دارد، size و iteration دارد. اگر فقط membership یا حذف تکراری لازم باشد Set مناسب است. برای metadata با مالکیت object از WeakMap استفاده می‌کنم.

**کلیدواژه‌ها:** Map Set Object key identity data structure


### JS-28 — چطور خطاهای Promise بدون catch را در production پیدا می‌کنید؟

مرز عملیات async را try/catch می‌گذارم و خطای قابل نمایش را مدیریت می‌کنم. unhandledrejection و ابزار monitoring برای موارد جاافتاده خوب است، با context و release بدون اطلاعات حساس. Error Boundary معمولی promise rejection در handler را خودکار catch نمی‌کند.

**کلیدواژه‌ها:** unhandledrejection rejected Promise observability async error


### JS-29 — چگونه با MutationObserver تغییر DOM را کنترل می‌کنید بدون افت performance؟

observer را فقط روی subtree لازم و نوع mutation موردنیاز فعال می‌کنم، callback را سبک نگه می‌دارم و تغییرات را batch می‌کنم. برای تغییر سایز ResizeObserver و برای visibility از IntersectionObserver استفاده می‌کنم. در cleanup حتماً disconnect می‌زنم.

**کلیدواژه‌ها:** MutationObserver observer DOM performance disconnect


---

## عملکرد و بهینه‌سازی (PERF)


### PERF-01 — اگر صفحه React کند باشد تشخیص را از کجا شروع می‌کنید؟

اول مشکل را با سناریوی ثابت و شرایط شبیه کاربر reproduce می‌کنم. Network و Performance را برای درخواست، Long Task و layout، و React Profiler را برای commitهای گران نگاه می‌کنم. بعد bottleneck را هدف می‌گیرم و همان سناریو را قبل و بعد با عدد مقایسه می‌کنم؛ نه اینکه همه جا memo بزنم.

**کلیدواژه‌ها:** Performance optimization profiling Chrome DevTools React Profiler INP


### PERF-02 — Core Web Vitals چه هستند و چطور آن‌ها را بهتر می‌کنید؟

LCP زمان نمایش محتوای اصلی است (خوب تا ۲.۵ ثانیه)، INP پاسخ تعامل (تا ۲۰۰ms)، CLS پایداری چیدمان (تا ۰.۱). برای LCP تصویر اصلی و TTFB، برای INP long task و handler، برای CLS فضای ثابت تصویر و فونت را اصلاح می‌کنم. داده واقعی کاربر در صدک ۷۵ را با آزمایش محلی تکمیل می‌کنم.

**کلیدواژه‌ها:** LCP INP CLS Core Web Vitals Lighthouse RUM


### PERF-03 — چرا Lighthouse نمره خوبی دارد ولی کاربر واقعی کندی حس می‌کند؟

Lighthouse یک اجرای آزمایشگاهی با شرایط مشخص است؛ کاربران دستگاه و شبکه و تعامل متفاوت دارند. از RUM برای LCP، INP و CLS واقعی به تفکیک صفحه و device استفاده می‌کنم. TBT آزمایشگاهی نشانه blocking است ولی معادل دقیق INP نیست. دنبال توزیع و صدک‌ها می‌روم نه فقط میانگین.

**کلیدواژه‌ها:** Lab Field RUM CrUX Lighthouse INP TBT real users


### PERF-04 — چطور رندر اضافه در کامپوننت React را شناسایی می‌کنید؟

Profiler را در تعامل کند record می‌کنم؛ مدت commit و componentهای سنگین را بررسی می‌کنم. prop تازه، context update یا state والد را دنبال می‌کنم. اول state را محلی‌تر و composition را اصلاح می‌کنم؛ بعد در صورت ارزش React.memo یا memoization هدفمند اضافه می‌کنم و دوباره profile می‌گیرم.

**کلیدواژه‌ها:** React DevTools Profiler re-render commit why did this render


### PERF-05 — تفاوت React.memo و useMemo و useCallback چیست؟

React.memo می‌تواند render فرزند را اگر props برابر باشند رد کند، ولی state یا context خودش باز رندر می‌دهد. useMemo نتیجه محاسبه و useCallback reference تابع را cache می‌کنند. هر سه overhead دارند؛ اگر داده ساده یا prop هر بار جدید باشد سود کمی دارند. معیار من نتیجه Profiler است، نه استفاده همگانی.

**کلیدواژه‌ها:** memo useMemo useCallback referential equality optimization


### PERF-06 — چرا memo کردن کامپوننتی که prop object می‌گیرد گاهی بی‌اثر است؟

هر render که {...} یا [] تازه بسازد reference جدید ایجاد می‌شود و مقایسه پیش‌فرض props شکست می‌خورد. اگر واقعاً bottleneck است prop را primitive/پایدار می‌کنم یا useMemo با dependency درست می‌گذارم. comparator سفارشی فقط با احتیاط؛ ممکن است از خود render گران‌تر یا closure را stale کند.

**کلیدواژه‌ها:** React.memo object identity shallow compare Object.is


### PERF-07 — چطور یک جدول ۵۰ هزار ردیفی را سریع می‌کنید؟

همه ردیف‌ها را در DOM نمی‌سازم؛ virtualization یا pagination سمت سرور را بر اساس UX انتخاب می‌کنم. sort/filter سنگین می‌تواند خارج از main thread یا روی سرور انجام شود. key پایدار، overscan مناسب و اندازه‌گیری ردیف متغیر مهم است. keyboard navigation و تجربه screen reader را هم بررسی می‌کنم.

**کلیدواژه‌ها:** Virtualization windowing pagination react-window TanStack Virtual


### PERF-08 — چگونه Bundle Size را آنالیز و کاهش می‌دهید؟

با bundle analyzer می‌بینم چه dependency یا chunk بزرگی دارم. import بخش‌های لازم، حذف کتابخانه تکراری و route-level dynamic import را اعمال می‌کنم. tree shaking نیازمند ESM قابل تحلیل و side effect درست است. اندازه transferred و parse/evaluate JS و waterfall را قبل و بعد می‌سنجم.

**کلیدواژه‌ها:** bundle analyzer code splitting treeshaking webpack Vite rollup


### PERF-09 — چرا Lazy Loading همیشه performance را بهتر نمی‌کند؟

اگر چیزی که بالای صفحه لازم است lazy شود، waterfall جدید می‌سازد و LCP را خراب می‌کند. کامپوننت‌های سنگین مسیرهای فرعی را lazy می‌کنم و fallback مناسب می‌گذارم. صفحه محتمل بعدی را در idle یا intent کاربر prefetch می‌کنم؛ اندازه و تعداد chunk را با اندازه‌گیری تنظیم می‌کنم.

**کلیدواژه‌ها:** React.lazy Suspense dynamic import network waterfall preload


### PERF-10 — چطور Code Splitting در React با Suspense پیاده می‌کنید؟

برای route فرعی lazy(()=>import('./Reports')) تعریف می‌کنم و دورش Suspense با fallback می‌گذارم. rejection بارگذاری chunk را با Error Boundary و مسیر retry/reload امن مدیریت می‌کنم. اگر فایل default export نداشته باشد باید import را به شکل مناسب map کنم.

**کلیدواژه‌ها:** React.lazy Suspense import ErrorBoundary route chunk


### PERF-11 — چرا یک interaction در React با وجود batching هنوز کند است؟

batching تعداد commitها را کم می‌کند، اما محاسبه سنگین synchronous را حذف نمی‌کند. با Performance و Profiler مشخص می‌کنم هزینه از JS است یا render. state غیرضروری را با transition کم‌اولویت می‌کنم، virtualization می‌گذارم یا CPU-heavy را به worker می‌برم.

**کلیدواژه‌ها:** Automatic Batching long task INP useTransition


### PERF-12 — تفاوت useTransition و useDeferredValue چیست؟

useTransition برای علامت‌گذاری update غیرضروری به عنوان transition است و isPending می‌دهد؛ برای کنترل خود input از update فوری استفاده می‌کنم. useDeferredValue به من اجازه می‌دهد نسخه عقب‌مانده یک مقدار را برای subtree سنگین مصرف کنم. این‌ها debounce زمانی یا cancellation درخواست API نیستند.

**کلیدواژه‌ها:** React concurrent rendering transition deferred value responsive


### PERF-13 — Layout Thrashing چیست و چطور از آن جلوگیری می‌کنید؟

وقتی write به style و بعد خواندن layout مثل offsetHeight را داخل loop قاطی کنیم، مرورگر ممکن است layout اجباری تکراری انجام دهد. اول همه اندازه‌ها را می‌خوانم، بعد تغییرها را batch می‌نویسم. در Performance دنبال Forced Reflow می‌گردم؛ برای انیمیشن ترجیحاً transform و opacity را استفاده می‌کنم.

**کلیدواژه‌ها:** layout thrashing forced reflow read write DOM Performance


### PERF-14 — چه تفاوتی بین Reflow و Repaint و Composite وجود دارد؟

Layout هندسه عناصر را حساب می‌کند، Paint ظاهر را رسم می‌کند و Composite layerها را ترکیب می‌کند. تغییر width معمولاً layout می‌خواهد؛ transform و opacity خیلی وقت‌ها compositor-friendly هستند. این تضمین نیست، layer و حافظه را هم در DevTools بررسی می‌کنم.

**کلیدواژه‌ها:** rendering pipeline layout paint compositor CSS animation


### PERF-15 — چطور تصاویر را برای LCP بهینه می‌کنید؟

تصویر hero را با ابعاد مناسب، srcset/sizes و فرمت فشرده می‌فرستم و lazy نمی‌کنم. در صورت نیاز اولویت fetch یا preload مناسب می‌دهم. برای تصاویر پایین صفحه loading=lazy خوب است. width/height را برای جلوگیری از CLS مشخص می‌کنم و Network و LCP candidate را بررسی می‌کنم.

**کلیدواژه‌ها:** LCP hero image srcset sizes AVIF WebP fetchpriority lazy


### PERF-16 — چگونه از CLS در لیست و skeleton جلوگیری می‌کنید؟

برای تصویر و iframe aspect ratio یا ابعاد ثابت رزرو می‌کنم. skeleton را تقریباً هم‌اندازه خروجی نهایی می‌سازم و banner را بالای محتوا ناگهانی insert نمی‌کنم. فونت fallback با metrics نزدیک کمک می‌کند. Layout Shift track را برای عنصر عامل بررسی می‌کنم.

**کلیدواژه‌ها:** CLS layout shift skeleton aspect ratio font swap


### PERF-17 — چرا preload بیش از حد می‌تواند سایت را کند کند؟

preload برای منبع لازم همین navigation است و با منابع اصلی bandwidth رقابت می‌کند. prefetch برای مسیر احتمالی آینده و preconnect برای آماده کردن اتصال origin مهم است. فقط منابع critical را preload می‌کنم و as و crossorigin را درست می‌گذارم تا دانلود دوباره نشود.

**کلیدواژه‌ها:** preload prefetch preconnect resource hints priority bandwidth


### PERF-18 — چطور فونت وب را سریع و بدون جهش متن لود می‌کنید؟

فونت WOFF2 و subset موردنیاز را استفاده می‌کنم. font-display مناسب انتخاب می‌کنم؛ swap متن را زود نشان می‌دهد ولی ممکن است shift داشته باشد. fallback با metrics نزدیک، preload فقط فونت اصلی و cache بلندمدت کمک می‌کند. تعداد وزن‌ها را هم کم نگه می‌دارم.

**کلیدواژه‌ها:** Web Fonts WOFF2 font-display swap optional CLS preload


### PERF-19 — Long Task چیست و چطور INP را بهتر می‌کنید؟

Task طولانی بالای ۵۰ms می‌تواند input و paint را عقب بیندازد. trace تعامل را نگاه می‌کنم تا بفهمم تأخیر از انتظار input، handler یا presentation است. کار سنگین را chunk یا worker می‌کنم، handler را سبک نگه می‌دارم و DOM اضافی را کم می‌کنم؛ بعد دوباره INP را اندازه می‌گیرم.

**کلیدواژه‌ها:** Long Task 50ms INP input delay presentation delay main thread


### PERF-20 — چگونه Performance Budget تعریف می‌کنید؟

برای routeهای مهم سقف JS فشرده، زمان تعامل و LCP تعریف می‌کنم که متناسب با دستگاه و شبکه هدف باشد. در CI با bundle size check و Lighthouse CI regression را می‌گیرم و در RUM شاخص واقعی را دنبال می‌کنم. آستانه‌ها را با baseline پروژه تعیین می‌کنم و استثناها review می‌شوند.

**کلیدواژه‌ها:** Performance Budget bundle size CWV CI Lighthouse CI


### PERF-21 — چطور Third-party Scripts را کنترل می‌کنید؟

اول ضرورت و هزینه هر script را در Network و Performance بررسی می‌کنم. موارد غیرضروری را حذف و بقیه را در صورت امکان defer یا پس از تعامل load می‌کنم. فقط async گذاشتن مانع مصرف Main Thread نیست. رضایت کاربر، CSP و failure مستقل vendor را هم در نظر می‌گیرم.

**کلیدواژه‌ها:** third party analytics async defer web performance CSP


### PERF-22 — چگونه Web Vitals را در production مانیتور می‌کنید؟

با Performance API یا کتابخانه web-vitals شاخص‌ها را همراه route و release و نوع device ثبت می‌کنم. sampling و حذف داده شخصی را رعایت می‌کنم. dashboard صدک ۷۵ و regression بعد deploy می‌سازم و افت‌های واقعی را با trace آزمایشگاهی بازتولید می‌کنم.

**کلیدواژه‌ها:** RUM web-vitals performance observer observability Sentry


### PERF-23 — چگونه از IntersectionObserver در infinite scroll استفاده می‌کنید؟

یک sentinel پایین لیست می‌گذارم و وقتی وارد محدوده دید شد اگر hasNextPage و نه isFetching، صفحه بعد را می‌گیرم. rootMargin برای prefetch محدود خوب است. observer را در cleanup disconnect می‌کنم و برای خطا و دسترسی keyboard دکمه load more هم در نظر می‌گیرم.

**کلیدواژه‌ها:** IntersectionObserver sentinel infinite scroll lazy pagination


---

## درخواست شبکه، هم‌زمانی و Cache (DATA)


### DATA-01 — در جستجوی سریع، پاسخ درخواست قدیمی روی نتیجه جدید نوشته می‌شود؛ راه حل چیست؟

با تغییر query درخواست قبلی را abort می‌کنم و علاوه بر آن requestId یا token آخرین درخواست را نگه می‌دارم. قبل setState بررسی می‌کنم نتیجه هنوز متعلق به درخواست فعال است. Debounce تعداد call را کم می‌کند ولی race را حل نمی‌کند؛ در defer و asyncهای بعد fetch هم guard لازم است.

**کلیدواژه‌ها:** Race Condition requestId AbortController stale response latest wins autocomplete


### DATA-02 — چطور concurrency یک reducer مربوط به درخواست را مدیریت می‌کنید؟

در action شروع requestId جدید را در state ذخیره می‌کنم. SUCCESS و ERROR هم requestId دارند و reducer فقط اگر با ID فعال برابر باشد state را تغییر می‌دهد. عملیات fetch و abort خارج reducer است، چون reducer pure می‌ماند. حین refresh داده قبلی و وضعیت fetching را جدا می‌توانم نگه دارم.

**کلیدواژه‌ها:** useReducer requestId state loading stale completion architecture


### DATA-03 — چگونه چند پاسخ API را بدون overwrite شدن state ادغام می‌کنید؟

داده را با ID normalize می‌کنم و برای update بر اساس state قبلی از functional updater یا reducer استفاده می‌کنم. pagination را با cursor و کلید query دقیق می‌گیرم و duplicate را حذف می‌کنم. اگر دو تغییر روی یک رکورد conflict دارند از version یا ETag و سیاست reconciliation استفاده می‌کنم، نه last response به شکل کورکورانه.

**کلیدواژه‌ها:** merge cache concurrency normalized state entity id conflict resolution


### DATA-04 — تفاوت Fetch و Axios در مدیریت خطا چیست؟

fetch روی HTTP ۴۰۰ یا ۵۰۰ معمولاً reject نمی‌شود؛ باید response.ok یا status را بررسی کنم؛ network failure یا abort ممکن است reject شود. Axios به طور پیش‌فرض status خارج از 2xx را reject می‌کند. هر دو باید cancellation، parsing و error mapping قابل پیش‌بینی داشته باشند.

**کلیدواژه‌ها:** fetch axios HTTP status response.ok AbortController


### DATA-05 — چگونه Cache Key مناسب برای API طراحی می‌کنید؟

همه پارامترهایی که پاسخ را تغییر می‌دهند در key می‌گذارم؛ مثل ['products',tenantId,filters,page]. تغییر user/tenant هم باید cache داده خصوصی را پاک یا جدا کند. key ناقص داده اشتباه برمی‌گرداند؛ key شامل token یا random غیرضروری هم dedup را خراب و احتمال افشای داده ایجاد می‌کند.

**کلیدواژه‌ها:** TanStack Query queryKey cache invalidation user tenant locale pagination


### DATA-06 — فرق staleTime و gcTime در React Query چیست؟

staleTime مدت fresh بودن داده است؛ بعدش داده stale می‌شود و بسته به تنظیمات می‌تواند refetch شود. gcTime مدت نگه داشتن query غیرفعال در cache است؛ تا وقتی active است این حذف مطرح نیست. براساس سرعت تغییر داده، هزینه شبکه و UX انتخاب می‌کنم.

**کلیدواژه‌ها:** TanStack Query staleTime gcTime cacheTime server state


### DATA-07 — چه زمانی Optimistic Update مناسب است و rollback چطور انجام می‌شود؟

برای عمل قابل برگشت مثل like خوب است. قبل mutation requestهای متداخل را کنترل می‌کنم، snapshot قبلی می‌گیرم و cache را فوری update می‌کنم. در error rollback و بعد settle invalidate/refetch می‌کنم. در mutation هم‌زمان روی یک آیتم rollback ساده ممکن است تغییر دیگر را پاک کند؛ version یا patch مستقل لازم است.

**کلیدواژه‌ها:** Optimistic Update TanStack Query mutation rollback onMutate


### DATA-08 — چطور Deduplication از درخواست تکراری جلوگیری می‌کند؟

کلید یکسان درخواست را مشخص می‌کنم و اگر همان request در حال اجراست promise مشترک را به مصرف‌کننده‌ها می‌دهم. بعد settle registry درخواست in-flight را پاک می‌کنم. cancellation را با عمر subscriberها هماهنگ می‌کنم. ابزار query این رفتار را برای queryهای یکسان مدیریت می‌کند.

**کلیدواژه‌ها:** request deduplication in-flight promise cache query


### DATA-09 — چگونه Retry و Exponential Backoff را طراحی می‌کنید؟

برای network موقت یا بعضی خطاهای ۵xx retry محدود با backoff و jitter می‌گذارم؛ ۴۰۱ یا validation را کورکورانه retry نمی‌کنم. Retry-After را رعایت می‌کنم. برای mutation غیر idempotent مثل پرداخت فقط با قرارداد idempotency سمت سرور retry امن است.

**کلیدواژه‌ها:** retry exponential backoff jitter 429 Retry-After idempotency


### DATA-10 — چطور از ثبت دوبار سفارش با کلیک سریع جلوگیری می‌کنید؟

در UI هنگام ارسال submit را disabled می‌کنم و guard درخواست in-flight می‌گذارم. اما refresh یا retry شبکه همچنان ممکن است درخواست تکراری بسازد؛ برای عملیات حساس idempotency key سمت سرور و ثبت اتمیک نتیجه لازم است. disable دکمه تنها تضمین نیست.

**کلیدواژه‌ها:** double submit idempotency key duplicate request pending


### DATA-11 — در مواجهه با API کند یا timeout چه تجربه‌ای طراحی می‌کنید؟

skeleton برای بار اول و indicator سبک برای refresh می‌گذارم. deadline و cancellation دارم، خطای قابل فهم و retry دستی نشان می‌دهم. اگر cache قبلی قابل استفاده است با برچسب قدیمی بودن حفظش می‌کنم. retry نامحدود یا spinner بی‌پایان نمی‌گذارم.

**کلیدواژه‌ها:** timeout loading skeleton retry offline AbortSignal


### DATA-12 — فرق Cache-Control no-cache و no-store چیست؟

no-cache می‌تواند اجازه ذخیره بدهد ولی قبل استفاده مجدد باید revalidate شود. no-store یعنی cache نباید پاسخ را ذخیره کند. max-age مدت fresh بودن است و ETag با If-None-Match و پاسخ 304 به revalidation کمک می‌کند. برای داده حساس سیاست متناسب سرور و client ضروری است.

**کلیدواژه‌ها:** HTTP cache no-cache no-store ETag revalidation max-age


### DATA-13 — چگونه همگام‌سازی cache بین چند تب را انجام می‌دهید؟

با BroadcastChannel پیام invalidation یا logout می‌فرستم تا هر تب cache خودش را update یا refetch کند. storage event در تب‌های دیگر هم گزینه است. secret را داخل پیام نمی‌گذارم؛ تفاوت ترتیب eventها و نسخه داده را کنترل می‌کنم و در cleanup کانال را می‌بندم.

**کلیدواژه‌ها:** BroadcastChannel storage event multi-tab logout cache invalidation


### DATA-14 — چگونه pagination مبتنی بر offset و cursor را مقایسه می‌کنید؟

offset ساده و برای رفتن به صفحه مشخص مناسب است ولی در داده پرتغییر insert/delete باعث تکرار یا جاافتادن می‌شود. cursor برای پیمایش پایدارتر با sort قطعی مثل createdAt و ID مناسب است، اما jump دلخواه سخت‌تر است. cache key و reset هنگام تغییر filter را کنترل می‌کنم.

**کلیدواژه‌ها:** offset cursor pagination infinite scroll consistency


### DATA-15 — چطور با WebSocket پیام‌های تکراری و خارج از ترتیب را مدیریت می‌کنید؟

برای پیام‌ها ID و در صورت امکان sequence/version تعریف می‌کنم. duplicate را با ID حذف و ترتیب منطقی را با sequence کنترل می‌کنم. بعد reconnect اگر gap وجود داشت snapshot یا eventهای ازدست‌رفته را از سرور می‌گیرم. backoff و cleanup subscription را هم در نظر می‌گیرم.

**کلیدواژه‌ها:** WebSocket event ordering sequence dedup reconnect gap


---

## امنیت رابط کاربری (SEC)


### SEC-01 — چطور در React از XSS جلوگیری می‌کنید؟

React متن معمولی را escape می‌کند، ولی dangerouslySetInnerHTML یا URL و sinkهای DOM را باید جدا کنترل کرد. HTML غیرقابل‌اعتماد را با sanitizer معتبر و سیاست محدود پاک‌سازی می‌کنم و CSP را لایه دفاعی اضافه می‌دانم. validation سمت client به‌تنهایی کافی نیست.

**کلیدواژه‌ها:** XSS injection sanitize DOMPurify dangerouslySetInnerHTML CSP


### SEC-02 — Stored XSS و Reflected XSS و DOM XSS چه تفاوتی دارند؟

Stored از داده ذخیره‌شده مثل کامنت آلوده می‌آید؛ Reflected از ورودی بازتاب‌شده در response؛ DOM XSS در کد client وقتی داده کنترل‌شده به sink ناامن می‌رسد رخ می‌دهد. در هر حالت داده نامطمئن را با encoding مناسب context و حذف sink ناامن کنترل می‌کنم.

**کلیدواژه‌ها:** stored reflected DOM XSS untrusted content source sink


### SEC-03 — CSRF چیست و چطور جلوی آن را می‌گیرید؟

وقتی مرورگر cookie session را خودکار می‌فرستد، سایت دیگر ممکن است کاربر را وادار به درخواست ناخواسته کند. برای endpoint تغییر state از CSRF token معتبر، SameSite مناسب و بررسی Origin سمت سرور استفاده می‌کنم. GET نباید state را تغییر دهد؛ CORS به‌تنهایی دفاع CSRF نیست.

**کلیدواژه‌ها:** CSRF Cross Site Request Forgery SameSite token origin cookie


### SEC-04 — توکن احراز هویت را در localStorage نگه می‌دارید یا HttpOnly Cookie؟

localStorage در XSS از JS قابل دسترسی است. کوکی HttpOnly جلوی خواندن مستقیم توسط JS را می‌گیرد، ولی XSS هنوز می‌تواند درخواست معتبر بفرستد و CSRF هم باید مدیریت شود. اگر معماری اجازه بدهد session یا refresh token در Secure HttpOnly cookie با دفاع CSRF و access کوتاه‌عمر را ترجیح می‌دهم.

**کلیدواژه‌ها:** JWT token storage HttpOnly cookie XSS CSRF authentication


### SEC-05 — چگونه Refresh Token را هنگام چند پاسخ 401 هم‌زمان مدیریت می‌کنید؟

یک refresh promise مشترک برای همه درخواست‌های منتظر می‌گذارم. بعد موفقیت، درخواست‌های مجاز را فقط یک‌بار retry می‌کنم؛ اگر refresh شکست خورد session و cache را پاک و به login برمی‌گردم. برای جلوگیری از loop refresh endpoint را استثنا می‌کنم و عملیات غیر idempotent را با دقت retry می‌کنم.

**کلیدواژه‌ها:** 401 refresh token single flight retry auth interceptor axios


### SEC-06 — چرا پنهان کردن دکمه Admin امنیت واقعی محسوب نمی‌شود؟

پنهان کردن دکمه فقط UX است؛ کاربر می‌تواند مستقیماً API را call کند. backend باید برای هر درخواست بر اساس identity، permission و مالکیت resource تصمیم بگیرد. client route guard را برای navigation استفاده می‌کنم ولی به آن به عنوان مرز امنیت اعتماد نمی‌کنم.

**کلیدواژه‌ها:** RBAC ABAC authorization protected route backend access


### SEC-07 — CSP چیست و چه کمکی به امنیت فرانت می‌کند؟

CSP با header مشخص می‌کند منابع از کجا قابل load یا اجرا هستند. برای script از policy محدود و nonce/hash استفاده می‌کنم و unsafe-inline را غیرضروری نمی‌گذارم. ابتدا Report-Only برای بررسی سازگاری مفید است. CSP دفاع تکمیلی است و جای sanitize یا اصلاح sink ناامن را نمی‌گیرد.

**کلیدواژه‌ها:** Content Security Policy nonce hash script-src XSS


### SEC-08 — چگونه از Clickjacking جلوگیری می‌کنید؟

از response header مثل CSP frame-ancestors 'none' یا allowlist مجاز استفاده می‌کنم تا سایت در iframe ناخواسته embed نشود. X-Frame-Options برای سازگاری برخی محیط‌ها مفید است. این سیاست سمت سرور یا CDN تنظیم می‌شود؛ یک overlay یا CSS دفاع قابل اعتماد نیست.

**کلیدواژه‌ها:** Clickjacking iframe CSP frame-ancestors X-Frame-Options


### SEC-09 — چگونه لینک redirect پس از login را امن می‌کنید؟

returnUrl را به مسیر داخلی مجاز یا allowlist دقیق origin محدود می‌کنم و URL را parse می‌کنم، نه صرفاً startsWith. scheme و مقصد خطرناک را reject و مسیر پیش‌فرض امن می‌گذارم. اطلاعات حساس یا token را در query string قرار نمی‌دهم.

**کلیدواژه‌ها:** Open Redirect returnUrl URL allowlist validation


### SEC-10 — چگونه از افشای API Key در React جلوگیری می‌کنید؟

هر متغیری که وارد bundle frontend می‌شود قابل مشاهده کاربر است؛ env فایل محرمانه ایجاد نمی‌کند. secret واقعی را در backend یا BFF نگه می‌دارم و درخواست را با auth و rate limit عبور می‌دهم. کلید عمومی را با محدودیت scope و origin طبق سرویس استفاده می‌کنم.

**کلیدواژه‌ها:** env variable Vite secret frontend bundle BFF


### SEC-11 — چگونه dependencyهای آسیب‌پذیر را کنترل می‌کنید؟

lockfile را commit می‌کنم و CI با نصب deterministic، SCA مثل npm audit و بررسی release اجرا می‌شود. آسیب‌پذیری را بر اساس reachability و شدت triage و نسخه سازگار را patch می‌کنم. package جدید را از نظر ناشر و نیاز واقعی بررسی می‌کنم؛ secrets و scriptهای نصب غیرضروری را محدود می‌کنم.

**کلیدواژه‌ها:** Supply Chain npm audit lockfile SCA SBOM dependency security


### SEC-12 — چگونه داده حساس را در logging و monitoring محافظت می‌کنید؟

token، password، اطلاعات شخصی و payload خام را وارد log نمی‌کنم. در client و server redaction، sampling، retention و access control می‌گذارم. برای debug requestId و status و release کافی است. خطای UI را قابل‌فهم نشان می‌دهم و جزئیات داخلی را عمومی نمی‌کنم.

**کلیدواژه‌ها:** PII logging masking error monitoring privacy Sentry


### SEC-13 — چطور XSS را در محتوای Markdown یا Rich Text مدیریت می‌کنید؟

Markdown غیرقابل اعتماد را با renderer امن و HTML خام غیرفعال نمایش می‌دهم؛ اگر HTML لازم باشد sanitize با allowlist محدود و بررسی URL می‌گذارم. لینک خارجی را طبق نیاز محافظت می‌کنم. صرف escape قبل parse یا regex حذف script تضمین امنیت نیست.

**کلیدواژه‌ها:** Markdown HTML sanitize DOMPurify URL allowlist XSS


### SEC-14 — چطور postMessage بین iframe یا window را امن می‌کنید؟

برای ارسال targetOrigin دقیق تعیین می‌کنم؛ برای دریافت origin و در صورت نیاز source را با window مورد انتظار مقایسه و schema پیام را validate می‌کنم. '*' برای داده حساس مناسب نیست. به payload به عنوان trusted command نگاه نمی‌کنم و permission عملیات جدا بررسی می‌شود.

**کلیدواژه‌ها:** postMessage targetOrigin event.origin event.source schema


### SEC-15 — چطور Logout را در SPA درست پیاده می‌کنید؟

logout باید سمت سرور session/refresh را invalidate کند، نه فقط state React را پاک کند. query cache و داده کاربر، subscription و در صورت نیاز cache آفلاین خصوصی را پاک می‌کنم. با BroadcastChannel تب‌های دیگر را خبر می‌کنم و route را از history مناسب هدایت می‌کنم.

**کلیدواژه‌ها:** logout session revoke multi-tab clear cache private PWA


---

## دسترس‌پذیری و ورودی‌ها (A11Y)


### A11Y-01 — چطور Modal دسترس‌پذیر در React می‌سازید؟

ترجیح می‌دهم از dialog یا primitive معتبر استفاده کنم. نام قابل دسترس، initial focus، نگه داشتن focus داخل modal، بستن با Escape در صورت تناسب و restore focus به trigger لازم است. پس‌زمینه را از تعامل خارج می‌کنم و با keyboard و screen reader تست می‌کنم.

**کلیدواژه‌ها:** Accessibility A11y modal dialog focus trap aria-modal Escape focus restore


### A11Y-02 — تفاوت استفاده از button با div دارای onClick چیست؟

button به طور پیش‌فرض semantic، focus و keyboard activation مناسب دارد. div با onClick این رفتارها را ندارد و افزودن role فقط معنی می‌دهد نه رفتار. پس از button با type صحیح و accessible name استفاده می‌کنم، مگر مورد خیلی خاص که همه رفتارها را خودم پیاده و تست کنم.

**کلیدواژه‌ها:** semantic HTML button keyboard role tabindex accessibility


### A11Y-03 — آیا aria-label برای همه عناصر لازم است؟

نه؛ اگر button متن قابل فهم یا input label واقعی دارد همان کافی و بهتر است. aria-label برای کنترل بدون متن مثل icon button خوب است. aria-labelledby می‌تواند به متن موجود ارجاع دهد. اضافه کردن ARIA نادرست حتی می‌تواند نام طبیعی را خراب کند؛ اول semantic HTML.

**کلیدواژه‌ها:** ARIA accessible name semantic HTML label aria-labelledby


### A11Y-04 — چگونه فرم را برای Screen Reader مناسب می‌کنید؟

هر input label مرتبط دارد. خطا را با متن واضح کنار input و aria-describedby وصل می‌کنم و در حالت نامعتبر aria-invalid می‌گذارم. روی submit ناموفق می‌توانم focus را به اولین فیلد خطادار ببرم. تنها قرمز کردن border یا placeholder کافی نیست.

**کلیدواژه‌ها:** label htmlFor aria-describedby aria-invalid errors accessibility


### A11Y-05 — چطور Loading و notification را به Screen Reader اعلام می‌کنید؟

برای تغییر غیراضطراری role=status یا aria-live=polite می‌گذارم و خطای مهم را در صورت نیاز با alert اعلام می‌کنم. پیام‌ها را بی‌وقفه و تکراری نمی‌فرستم. spinner صرفاً تصویری باید متن قابل‌دسترس داشته باشد و aria-busy وقتی ناحیه مشغول update است کمک می‌کند.

**کلیدواژه‌ها:** aria-live role status alert aria-busy screen reader


### A11Y-06 — چه زمانی tabindex=0 و tabindex=-1 استفاده می‌کنید؟

tabindex=0 عنصر را به ترتیب طبیعی Tab اضافه می‌کند؛ -1 برای focus برنامه‌ای بدون ورود به tab order است. tabindex مثبت را معمولاً استفاده نمی‌کنم چون ترتیب طبیعی را به هم می‌زند. برای کنترل‌های composite مثل tabs طبق الگوی keyboard مناسب roving tabindex می‌گذارم.

**کلیدواژه‌ها:** tabindex focus order keyboard roving tab index


### A11Y-07 — چگونه Contrast و رنگ را در Design System مدیریت می‌کنید؟

برای متن عادی نسبت کنتراست حداقل ۴.۵:۱ و متن بزرگ ۳:۱ در سطح AA را هدف می‌گیرم و کنترل‌های UI مرتبط را هم بررسی می‌کنم. token رنگ را در light/dark تست می‌کنم. خطا و وضعیت را فقط با رنگ منتقل نمی‌کنم؛ متن، icon یا شکل هم اضافه می‌کنم.

**کلیدواژه‌ها:** WCAG contrast 4.5 3 color accessibility dark theme


### A11Y-08 — چطور کامپوننت Tabs دسترس‌پذیر طراحی می‌کنید؟

tablist، tab و tabpanel با ارتباط ID و aria-controls/labelledby می‌گذارم. tab فعال aria-selected دارد؛ با Arrow بین tabها حرکت می‌کنم و focus را منطقی نگه می‌دارم. activation خودکار فقط وقتی latency کم است مناسب است. با keyboard و reader تست می‌کنم.

**کلیدواژه‌ها:** ARIA tabs tablist tabpanel roving tabindex arrow keys


### A11Y-09 — چگونه Route Change در SPA را برای screen reader قابل فهم می‌کنید؟

بعد تغییر route عنوان document را update می‌کنم و بسته به نوع navigation focus را به heading یا main منطقی می‌برم. اعلان کوتاه تغییر صفحه در صورت نیاز می‌گذارم. هنگام تغییر کوچک filter نباید هر بار focus را بدزدم؛ back/forward و scroll restoration را هم بررسی می‌کنم.

**کلیدواژه‌ها:** SPA accessibility focus management document title navigation


### A11Y-10 — چطور reduced motion و responsive accessibility را رعایت می‌کنید؟

با prefers-reduced-motion انیمیشن غیرضروری را کم یا حذف می‌کنم. اندازه متن و layout را با zoom و viewport کوچک تست می‌کنم، horizontal scrolling غیرضروری نمی‌گذارم و focus indicator را حفظ می‌کنم. برای زبان فارسی از direction و CSS logical properties استفاده می‌کنم.

**کلیدواژه‌ها:** prefers-reduced-motion zoom responsive reflow RTL


### A11Y-11 — چطور ورودی کاربر را مقاوم به داده نامعتبر طراحی می‌کنید؟

constraintهای اولیه را در UI مثل required و طول ورودی می‌گذارم و با schema خطاهای فیلدی را مشخص می‌کنم. داده null، whitespace، اعداد خارج محدوده و ساختار اشتباه را کنترل می‌کنم. سرور منبع اعتبار نهایی است؛ sanitization با validation یکی نیست.

**کلیدواژه‌ها:** Input Validation runtime schema Zod sanitization edge case validation


### A11Y-12 — چگونه validation ورودی فارسی و اعداد فارسی را مدیریت می‌کنید؟

اول نیاز domain را مشخص می‌کنم. برای شماره‌ای که باید canonical باشد اعداد فارسی و عربی را به لاتین normalize می‌کنم و فاصله را طبق قرارداد حذف می‌کنم. متن نام اشخاص را بی‌دلیل دستکاری نمی‌کنم. هم client و هم backend قرارداد یکسان و تست نمونه فارسی داشته باشند.

**کلیدواژه‌ها:** Persian Farsi Arabic digits normalization unicode input RTL


### A11Y-13 — چطور فرم را در برابر کلیک دوباره و خطای شبکه مقاوم می‌کنید؟

حین ارسال وضعیت pending و پیغام مشخص نشان می‌دهم؛ submit تکراری را کنترل می‌کنم. اگر API fail شد داده واردشده را حفظ و خطای قابل اصلاح نمایش می‌دهم. خطای validation فیلد را جدا از failure شبکه مدیریت می‌کنم و برای عملیات حساس idempotency سمت سرور دارم.

**کلیدواژه‌ها:** form resilience submission dirty state double click retry validation


### A11Y-14 — چگونه Error State و Empty State را از Loading متمایز می‌کنید؟

loading هنوز نتیجه نگرفته، empty درخواست موفق با صفر آیتم است، error درخواست شکست خورده. state را جدا مدل می‌کنم تا صفحه خالی با خطا اشتباه نشود. برای empty راه اقدام، برای error retry و برای loading feedback بدون پرش چیدمان می‌گذارم.

**کلیدواژه‌ها:** UX loading empty error state skeleton fallback retry


### A11Y-15 — چگونه RTL و LTR را برای اپ فارسی و انگلیسی حفظ می‌کنید؟

dir و lang را متناسب با زبان روی html تنظیم می‌کنم و از margin-inline، padding-inline و text-align:start استفاده می‌کنم. متن mixed مثل ایمیل یا کد را با dir مناسب یا bdi جدا می‌کنم. icon جهت‌دار و جدول را در هر دو زبان و سایز صفحه تست می‌کنم.

**کلیدواژه‌ها:** RTL LTR internationalization CSS logical properties i18n


---

## PWA و Service Worker (PWA)


### PWA-01 — چطور React را به PWA با قابلیت Offline تبدیل می‌کنید؟

manifest با name، icon و start_url و سرو از HTTPS تنظیم می‌کنم. Service Worker را ثبت و app shell و فایل‌های hashدار را precache می‌کنم. برای داده API سیاست جدا و fallback آفلاین دارم. در DevTools offline و update و نصب را روی مرورگر هدف تست می‌کنم؛ معیار نصب بین مرورگرها فرق دارد.

**کلیدواژه‌ها:** PWA offline manifest Service Worker Workbox cache


### PWA-02 — چرخه حیات Service Worker چگونه است؟

در install معمولاً precache انجام می‌شود و waitUntil عمر event را برای promise لازم نگه می‌دارد. نسخه جدید ممکن است waiting بماند تا clientهای نسخه قبلی آزاد شوند. در activate cache های قدیمی خودمان را مدیریت می‌کنم. در fetch فقط درخواست‌های scope و strategy تعریف شده را respondWith می‌کنم.

**کلیدواژه‌ها:** Service Worker lifecycle install activate waiting fetch update


### PWA-03 — چه زمانی Cache First و Network First و Stale While Revalidate مناسب‌اند؟

فایل hashدار immutable را Cache First می‌گیرم. داده حساس به تازگی مثل موجودی را Network First با fallback مشخص؛ داده عمومی که کمی قدیمی بودنش اشکالی ندارد Stale While Revalidate. برای عملیات mutation معمولاً cache response ساده نمی‌گذارم؛ سیاست freshness و privacy باید روشن باشد.

**کلیدواژه‌ها:** cache strategy Cache First Network First SWR Workbox


### PWA-04 — چطور آپدیت Service Worker را بدون خراب کردن session کاربر اعمال می‌کنید؟

نسخه جدید waiting را شناسایی می‌کنم و به کاربر پیام آماده بودن update می‌دهم. پس از تایید و حفظ draft، پیام activation می‌فرستم و روی controllerchange یک‌بار reload کنترل‌شده می‌کنم. skipWaiting و clients.claim کورکورانه ممکن است HTML قدیمی با chunk جدید قاطی شود؛ سازگاری cache را در چند تب تست می‌کنم.

**کلیدواژه‌ها:** SW update waiting skipWaiting clients.claim controllerchange reload


### PWA-05 — چرا بعد از Deploy کاربر هنوز نسخه قدیمی SPA را می‌بیند؟

مشکل را از browser cache، CDN و Service Worker جدا می‌کنم. HTML را با revalidation مناسب و assetهای hashدار با cache بلندمدت سرو می‌کنم. در SW نسخه cache و strategy navigation را بررسی می‌کنم. فایل‌های version قبلی را تا زمانی که clientهای قدیمی ممکن است نیاز داشته باشند بی‌جهت حذف نمی‌کنم.

**کلیدواژه‌ها:** stale Service Worker cache index.html release asset hash CDN


### PWA-06 — چگونه Offline Mutation و Sync دوباره را طراحی می‌کنید؟

mutation آفلاین را با ID یکتا، payload لازم و status در IndexedDB queue می‌کنم و در UI pending را مشخص می‌کنم. بعد اتصال، با idempotency key و retry محدود sync می‌کنم. conflict version و داده نامعتبر را به کاربر نشان می‌دهم. Background Sync را با feature detection و fallback دستی استفاده می‌کنم.

**کلیدواژه‌ها:** Offline queue IndexedDB Background Sync idempotency conflict


### PWA-07 — چگونه از ذخیره داده خصوصی در PWA جلوگیری می‌کنید؟

در fetch handler فقط مسیرها و منابع مجاز را cache می‌کنم؛ token و پاسخ حساس را precache یا runtime cache نمی‌کنم مگر طراحی صریح امن داشته باشم. Cache Storage به طور خودکار همه محدودیت‌های HTTP cache را اعمال نمی‌کند؛ پس خودم policy را رعایت می‌کنم. logout باید cache خصوصی و queue مرتبط را حذف کند.

**کلیدواژه‌ها:** private cache Service Worker security logout tenant API no-store


### PWA-08 — فرق Cache Storage و HTTP Cache چیست؟

HTTP cache خود مرورگر بر اساس headerها رفتار می‌کند. Cache Storage API ذخیره request/response را به برنامه می‌دهد و Service Worker می‌تواند strategy اختصاصی داشته باشد. خود Cache Storage expiry خودکار عمومی برای همه entryها ندارد؛ version، TTL و cleanup باید پیاده شود.

**کلیدواژه‌ها:** Cache API HTTP cache browser cache Service Worker


### PWA-09 — چطور در PWA متوجه اتصال واقعی به اینترنت می‌شوید؟

navigator.onLine یک نشانه است و تضمین دسترسی به API نیست. fetch به endpoint مربوط و نتیجه/timeout معیار عملی بهتری است. UI وضعیت احتمالی offline، آخرین زمان sync و امکان retry نشان می‌دهد. هنگام برگشت online درخواست‌ها را کنترل‌شده دوباره اجرا می‌کنم.

**کلیدواژه‌ها:** offline online navigator.onLine connectivity fetch retry


### PWA-10 — چگونه quota و ظرفیت cache آفلاین را مدیریت می‌کنید؟

برای cache عمومی max entries و max age می‌گذارم و مصرف storage را با estimate بررسی می‌کنم. در quota failure graceful fallback دارم و داده ضروری sync‌نشده را بی‌دلیل پاک نمی‌کنم. persistence تضمین‌شده نیست و درخواست آن هم ممکن است رد شود؛ backup/sync مناسب لازم است.

**کلیدواژه‌ها:** Storage quota Cache eviction TTL LRU IndexedDB persistence


### PWA-11 — چطور Service Worker را تست و debug می‌کنید؟

در Application وضعیت install/waiting/active و Cache Storage را نگاه می‌کنم. offline، update، چند tab، cache miss و cleanup قدیمی را در مرورگر تست می‌کنم. E2E سناریوی reload در حالت offline و deployment نسخه جدید را می‌گذارم؛ فقط unregister دستی راه‌حل production نیست.

**کلیدواژه‌ها:** Chrome DevTools Application Service Workers Cache Storage offline


### PWA-12 — چطور App Shell و fallback آفلاین را طراحی می‌کنید؟

layout و assets پایه را precache می‌کنم تا صفحه بدون شبکه بالا بیاید. برای navigation معتبر fallback به shell/صفحه offline می‌دهم؛ درخواست API و asset ناموفق را با HTML پاسخ نمی‌دهم. داده قابل نمایش قبلی را با زمان تازگی و فرم‌های unsupported را واضح مشخص می‌کنم.

**کلیدواژه‌ها:** App Shell navigation fallback PWA precache offline route


---

## معماری، Registry و مقیاس‌پذیری (ARCH)


### ARCH-01 — برای یک پروژه React چند تیمی چه معماری پوشه‌ای پیشنهاد می‌کنید؟

بر اساس business feature مثل orders و users تقسیم می‌کنم، نه فقط پوشه سراسری components/hooks. هر feature UI، api، model و contract خودش را دارد؛ shared فقط چیز واقعاً مشترک است. جهت dependency و public API را با lint کنترل می‌کنم. قبل micro-frontend از modular monolith شروع می‌کنم مگر نیاز استقلال deploy وجود داشته باشد.

**کلیدواژه‌ها:** Feature based architecture scalability maintainability boundaries


### ARCH-02 — چگونه Layered Architecture و Dependency Inversion را در React اجرا می‌کنید؟

منطق domain را مستقل از React و HTTP نگه می‌دارم. use case به interface repository وابسته است و implementation fetch در لایه بیرونی inject می‌شود. UI فقط adapter و نمایش است. این مدل تست منطق را بدون شبکه ساده می‌کند، اما برای feature کوچک نباید abstraction اضافه بسازم.

**کلیدواژه‌ها:** SOLID dependency inversion domain application infrastructure dependency injection


### ARCH-03 — برای رجیستری اجزای پویا (Dynamic Component Registry) چه طرحی می‌دهید؟

registry را Map با کلید یکتا و contract تایپ‌شده تعریف می‌کنم؛ هر entry loader، metadata و version دارد. register اعتبارسنجی و سیاست duplicate مشخص دارد، unregister همان registration را پاک می‌کند. renderer از key مجاز component را lazy load می‌کند و fallback/Error Boundary دارد. UI مستقیم به implementation پلاگین وابسته نیست.

**کلیدواژه‌ها:** registry dynamic components Plugin.tsx register get unregister renderer


### ARCH-04 — چگونه subscription رجیستری را بدون نشت و رندر اضافه پیاده می‌کنید؟

registry یک Set از listenerها دارد؛ subscribe تابع cleanup برمی‌گرداند. بعد تغییر واقعی، snapshot immutable با reference جدید می‌سازم و listenerها را notify می‌کنم؛ وقتی تغییر نکرده همان snapshot را برمی‌گردانم. در React از useSyncExternalStore استفاده می‌کنم تا subscription و consistency درست باشد.

**کلیدواژه‌ها:** registry subscription subscribe unsubscribe useSyncExternalStore snapshot


### ARCH-05 — اگر دو Plugin با ID یکسان register شوند چه می‌کنید؟

سیاست را صریح تعریف می‌کنم: به طور پیش‌فرض duplicate را reject و خطای قابل تشخیص تولید می‌کنم. اگر replace مجاز است باید ownership و version کنترل شود. unregister نسخه قدیمی نباید entry تازه را پاک کند؛ token مخصوص registration برمی‌گردانم و cleanup با همان token انجام می‌شود.

**کلیدواژه‌ها:** plugin registry duplicate ID collision ownership version


### ARCH-06 — چطور lifecycle پلاگین React را مدیریت می‌کنید؟

پلاگین entry و resourceهایش را در مرحله مشخص register می‌کند و registration token یا cleanup می‌گیرد. در unload listener، timer، worker و subscription را آزاد می‌کند. خطا در init را isolate می‌کنم، mount وابسته به register شده را handle می‌کنم و API host را version می‌کنم.

**کلیدواژه‌ها:** Plugin.tsx lifecycle mount unmount register cleanup lazy


### ARCH-07 — چگونه یک Plugin نامعتبر ابتدا یا حین render کل برنامه را خراب نکند؟

قبل register contract و metadata پلاگین را بررسی می‌کنم. lazy load و render را در Suspense و Error Boundary مستقل widget قرار می‌دهم تا fallback نشان داده شود. خطاهای async را جدا catch می‌کنم. پلاگین ناشناس را صرف وجود در registry trusted نمی‌دانم؛ برای untrusted code مرز sandbox واقعی لازم است.

**کلیدواژه‌ها:** Plugin isolation Error Boundary schema validation fallback registry


### ARCH-08 — چگونه قابلیت توسعه پلاگین‌ها را بدون وابستگی به جزئیات host حفظ می‌کنید؟

host یک API محدود مثل register، navigation و eventهای تایپ‌شده expose می‌کند. پلاگین مستقیم store یا فایل داخلی host را import نمی‌کند. version سازگار و capabilityها را مشخص می‌کنم، با contract test تغییر ناسازگار را می‌گیرم و lifecycle و ownership را مستند می‌کنم.

**کلیدواژه‌ها:** plugin API contract interface versioning inversion of control


### ARCH-09 — چه زمانی Micro-Frontend را به Modular Monolith ترجیح می‌دهید؟

اگر چند تیم مستقل با domain مشخص واقعاً release جدا و ownership جدا نیاز داشته باشند micro-frontend ارزش دارد. اگر فقط پروژه بزرگ است modular monolith ساده‌تر است. MFE هزینه routing، auth، shared dependencies، observability و E2E دارد. تصمیم را با نیاز سازمانی می‌گیرم نه ترند.

**کلیدواژه‌ها:** Micro Frontend modular monolith team independent deployment


### ARCH-10 — چطور Module Federation را در React پیاده و کنترل می‌کنید؟

host و remote مرز domain و API عمومی دارند. dependencyهای مشترک مثل React را با سازگاری نسخه و singleton مناسب تنظیم می‌کنم تا نسخه ناسازگار و hook error کمتر شود. remote failure، fallback و version policy و امنیت منبع remote را تعریف می‌کنم. runtime deployment مستقل را با integration test کنترل می‌کنم.

**کلیدواژه‌ها:** Module Federation host remote singleton shared React version contract


### ARCH-11 — چگونه ارتباط بین Micro-Frontendها برقرار می‌شود؟

ترجیح می‌دهم قرارداد کوچک مثل URL، props یا event تایپ‌شده بین domainها داشته باشم. auth و layout می‌تواند توسط shell مدیریت شود. shared global store بزرگ استقلال را از بین می‌برد. eventها version، payload schema و unsubscribe دارند و جریان مهم بین تیم‌ها مستند و تست می‌شود.

**کلیدواژه‌ها:** MFE communication custom event contract URL shared state


### ARCH-12 — Monorepo و Multi-repo را چطور انتخاب می‌کنید؟

اگر چند app و library مشترک داریم و refactor هم‌زمان لازم است monorepo و workspace مناسب‌اند. اگر ownership و سطح دسترسی و انتشار کاملاً جدا باشد multi-repo ساده‌تر است. monorepo به معنی deploy یکپارچه نیست؛ dependency graph، boundary و affected CI را تعریف می‌کنم.

**کلیدواژه‌ها:** Monorepo Multirepo Nx pnpm workspaces ownership


### ARCH-13 — چطور Nx یا Turborepo زمان CI را کم می‌کنند؟

graph پروژه‌ها را می‌سازند تا taskهای مرتبط با تغییر اجرا شوند و خروجی build/test قابل cache باشد. input درست شامل source، config، lockfile و env مؤثر لازم است. task وابسته به secret یا اثر خارجی را بی‌حساب cache نمی‌کنم. زمان CI و cache hit را اندازه می‌گیرم.

**کلیدواژه‌ها:** Nx Turborepo affected build remote cache project graph


### ARCH-14 — چطور از بزرگ شدن shared layer جلوگیری می‌کنید؟

کد را فقط وقتی چند مصرف‌کننده واقعی و semantics مشترک دارد به shared منتقل می‌کنم. utility مشترک نباید feature خاص یا store domain را import کند. export عمومی محدود و owner مشخص می‌گذارم. از ruleهایی مثل module boundary و dependency graph برای enforce در CI استفاده می‌کنم.

**کلیدواژه‌ها:** shared layer dependency boundary cohesion public API


### ARCH-15 — چطور Design System را با Storybook و Bit مدیریت می‌کنید؟

Storybook محیط مستقل برای storyهای loading/error/disabled و مستند props و interaction/a11y test می‌دهد. Bit یا package داخلی برای version و توزیع component بین پروژه‌ها مناسب است. token مشترک، API سازگار و SemVer و visual regression را برای انتشار کنترل می‌کنم.

**کلیدواژه‌ها:** Storybook Bit design system tokens component docs visual test


### ARCH-16 — چگونه تغییر Breaking در library مشترک را منتشر می‌کنید؟

تغییر ناسازگار API نیاز به major version دارد. ابتدا migration guide و در صورت امکان دوره deprecation می‌دهم. CI lint/test/build و contract را اجرا می‌کند، semantic-release از commitهای استاندارد نسخه و release note می‌سازد. adoption و rollback مصرف‌کننده‌ها را هم برنامه‌ریزی می‌کنم.

**کلیدواژه‌ها:** SemVer semantic-release conventional commits breaking change


### ARCH-17 — چطور Feature Flag برای انتشار تدریجی طراحی می‌کنید؟

feature را با flag مستقل از deploy فعال می‌کنم، اول گروه کوچک و سپس با metrics و error rate گسترش می‌دهم. default امن و kill switch می‌گذارم. flag client مجوز امنیتی نیست و backend هم enforce لازم را دارد. بعد rollout کامل flag قدیمی را حذف می‌کنم تا branching دائمی نسازم.

**کلیدواژه‌ها:** Feature Flag canary rollout kill switch experiment


### ARCH-18 — چگونه ADR و C4 و Team Topology به معماری کمک می‌کنند؟

برای انتخاب مهم ADR می‌نویسم: مسئله، گزینه‌ها، تصمیم و trade-off. با C4 context سیستم و containerها و در حد نیاز componentها را تصویر می‌کنم. Team Topologies مالکیت جریان ارزش، تیم platform/enabling و تعامل تیم‌ها را روشن می‌کند. مستند باید همراه تغییر معماری update شود.

**کلیدواژه‌ها:** ADR Architecture Decision Record C4 Context Container Component Team Topology docs


### ARCH-19 — چک‌لیست Non-functional Requirements برای یک فرانت Enterprise چیست؟

شاخص‌های قابل سنجش تعریف می‌کنم: performance روی device هدف، accessibility سطح مورد توافق، security و privacy، error recovery، observability و قابلیت deploy/rollback. برای هر مورد معیار پذیرش و مسئول و روش تست مشخص می‌کنم. NFR فقط فهرست buzzword نیست و باید در CI/RUM یا review قابل بررسی باشد.

**کلیدواژه‌ها:** NFR non functional requirements performance security accessibility availability SLA maintainability


### ARCH-20 — چگونه UI را در برابر خرابی یکی از سرویس‌ها مقاوم می‌کنید؟

هر widget را با مرز loading/error مستقل می‌سازم و شکست غیرضروری را به کل صفحه سرایت نمی‌دهم. request timeout، retry محدود و fallback داده cache در صورت مجاز بودن دارم. برای خطای render از Error Boundary و برای API error handling صریح استفاده می‌کنم.

**کلیدواژه‌ها:** resilience partial failure fallback circuit breaker Error Boundary


### ARCH-21 — چگونه معماری frontend را Observability-ready می‌کنید؟

خطای client، metric عملکرد و رخداد مهم را با release، route و correlation ID ثبت می‌کنم. source map را امن به ابزار monitoring می‌دهم، نه عمومی در صورت وجود اطلاعات حساس. alert روی error rate و regressions تعریف می‌کنم. PII و secret را redact و sampling را کنترل می‌کنم.

**کلیدواژه‌ها:** observability telemetry error monitoring tracing correlation release


### ARCH-22 — چطور معماری event-driven در فرانت مزیت و ریسک دارد؟

برای ارتباط domainهای مستقل event با payload و contract کوچک کمک می‌کند coupling مستقیم کم شود. ولی flow پنهان، ترتیب و duplicate و debug سخت می‌شود. برای parent-child prop ساده بهتر است. eventها namespaced و typed هستند و subscriber cleanup دارد؛ فرآیند حیاتی را قابل trace می‌کنم.

**کلیدواژه‌ها:** Event Bus pub sub loosely coupled event-driven debugging


### ARCH-23 — چگونه یک Registry cache با ظرفیت محدود طراحی می‌کنید؟

برای هر کلید مقدار و lastAccess/expiry می‌گذارم. روی read اگر expired بود حذف یا revalidate می‌کنم؛ وقتی ظرفیت پر شد least recently used را evict می‌کنم. درخواست in-flight هم dedup می‌شود. داده user-specific را با key جدا و در logout پاک می‌کنم؛ cache بی‌سقف memory leak منطقی می‌سازد.

**کلیدواژه‌ها:** registry cache LRU TTL eviction stale invalidation


---

## راه‌اندازی، تحویل و CI/CD (DEPLOY)


### DEPLOY-01 — برای یک پروژه React قابل نصب چه مستنداتی تحویل می‌دهید؟

در README نسخه Node و package manager، دستور نصب با lockfile، فایل env.example بدون secret، اجرای local و test/build را می‌نویسم. نحوه backend/mock، routing و مشکل رایج را هم مشخص می‌کنم. روی محیط clean دستورها را اجرا می‌کنم تا setup وابسته به سیستم خودم نباشد.

**کلیدواژه‌ها:** README install setup run build env prerequisites documentation


### DEPLOY-02 — چگونه React را با Docker به شکل Production آماده می‌کنید؟

در مرحله build با Node و lockfile dependency نصب و bundle تولید می‌کنم. مرحله runtime فقط assetهای build و static server مناسب مثل Nginx دارد. SPA fallback، cache header و health check را تنظیم می‌کنم. secret را داخل image یا frontend env نمی‌گذارم؛ برای SSR runtime Node جدا لازم است.

**کلیدواژه‌ها:** Docker multi-stage build Nginx static SPA image


### DEPLOY-03 — تفاوت env زمان build و runtime در frontend چیست؟

در SPA متغیر build-time در bundle جایگزین می‌شود و تغییر محیط runtime الزاماً آن را تغییر نمی‌دهد. اگر یک artifact را چند محیط deploy می‌کنم runtime config عمومی از endpoint یا فایل config می‌خوانم و validate می‌کنم. هیچ‌کدام جای ذخیره secret نیست؛ كلاینت قابل مشاهده است.

**کلیدواژه‌ها:** build time runtime config Vite environment variable deploy


### DEPLOY-04 — چگونه pipeline CI/CD حرفه‌ای برای React طراحی می‌کنید؟

پس از checkout و نصب deterministic، lint، typecheck، unit/integration و build را اجرا می‌کنم. artifact یکسان را به staging و بعد production می‌برم و E2E smoke test دارم. release با approval/rollout متناسب، monitoring و rollback آماده است. secrets فقط در محیط CI مجاز.

**کلیدواژه‌ها:** CI/CD npm ci lint typecheck test build deploy artifact


### DEPLOY-05 — چگونه Deploy بدون خراب شدن chunkهای کاربران قدیمی انجام می‌دهید؟

assetها hashدار و immutable هستند و index.html revalidate می‌شود. اول assetهای جدید را منتشر، بعد HTML را به‌صورت اتمیک عوض می‌کنم و assetهای قدیمی را تا مدت مناسب نگه می‌دارم. برای ChunkLoadError پیام update و یک reload کنترل‌شده می‌گذارم تا loop نشود.

**کلیدواژه‌ها:** atomic deploy hashed assets ChunkLoadError rollback CDN


### DEPLOY-06 — چگونه Rollback در یک اپ React انجام می‌دهید؟

همان artifact قبلی و config سازگار را از registry دوباره deploy می‌کنم، به جای build مجدد نامطمئن. قبل deploy سلامت و error rate را baseline می‌گیرم. اگر API یا schema تغییر کرده باشد باید backward compatibility یا rollback هماهنگ داشته باشیم؛ SW و CDN هم نسخه را درست مدیریت کنند.

**کلیدواژه‌ها:** rollback release immutable artifact version monitoring feature flag


### DEPLOY-07 — چگونه کیفیت Release را با semantic-release کنترل می‌کنید؟

Conventional Commits و branch policy مشخص می‌کنم؛ fix به patch، feat سازگار به minor و breaking به major می‌رود طبق تنظیم معمول. پس از پاس شدن pipeline ابزار commit را تحلیل و tag/release note تولید می‌کند. حق انتشار محدود و dry-run برای اطمینان خوب است.

**کلیدواژه‌ها:** semantic-release SemVer conventional commits release automation CI


### DEPLOY-08 — چگونه پروژه از نظر Production Readiness بررسی می‌شود؟

به غیر از build موفق، مسیرهای اصلی، error/offline state، عملکرد، keyboard، امنیت و وابستگی‌ها را بررسی می‌کنم. نصب clean، artifact نسخه‌دار، CDN cache و rollback آماده است. RUM و error monitoring با alert و owner می‌گذارم و موارد غیرقابل قبول را release blocker تعریف می‌کنم.

**کلیدواژه‌ها:** production readiness checklist deployment NFR health security


### DEPLOY-09 — چرا npm ci برای CI بهتر از npm install معمولی است؟

npm ci از lockfile موجود نصب تمیز و قابل تکرار انجام می‌دهد و اگر lockfile با package.json ناسازگار باشد fail می‌کند. lockfile و نسخه Node/package manager را ثابت می‌کنم. cache دریافت dependency برای سرعت خوب است ولی نمی‌گذارم کیفیت نصب reproducible از بین برود.

**کلیدواژه‌ها:** npm ci lockfile deterministic install package manager


---

## سناریوهای کد و رفع باگ (CODE)


### CODE-01 — نمونه کد کوتاه برای جلوگیری از نتیجه قدیمی درخواست در useEffect چیست؟

برای هر effect یک AbortController و یک flag فعال می‌سازم. در then فقط اگر active است state را تغییر می‌دهم و در cleanup هر دو را غیرفعال می‌کنم: let active=true; const c=new AbortController(); fetch(url,{signal:c.signal}).then(r=>{if(!r.ok)throw Error(String(r.status));return r.json()}).then(d=>{if(active)setData(d)}).catch(e=>{if(active && e.name!=='AbortError')setError(e)}); return ()=>{active=false;c.abort()}; این کد داخل effect با [url] است.

**کلیدواژه‌ها:** code Race Condition AbortController cleanup latest response requestId


### CODE-02 — چطور خروجی متغیرهای var و let در loop ناهمگام را توضیح می‌دهید؟

در for(var i=0;i<3;i++) setTimeout(()=>log(i),0) هر سه خروجی 3 است چون var یک binding مشترک دارد و loop تمام شده. با let برای هر iteration binding جدا داریم و خروجی 0,1,2 است. برای callbackهای loop let ساده‌تر و مطمئن‌تر است.

**کلیدواژه‌ها:** var let closure loop setTimeout output


### CODE-03 — یک نمونه کد برای update immutable فیلد nested بنویسید.

اگر state.user.profile.name را می‌خواهم عوض کنم: setState(s=>({...s,user:{...s.user,profile:{...s.user.profile,name:'Sara'}}})). فقط مسیر تغییرکرده object جدید دارد و بخش‌های دیگر identity قبلی را حفظ می‌کنند؛ در reducer پیچیده Immer هم مناسب است.

**کلیدواژه‌ها:** setState spread structural sharing nested code


### CODE-04 — کد کوتاه برای پاک کردن interval در کامپوننت چیست؟

در effect می‌نویسم const id=setInterval(()=>setCount(c=>c+1),1000); return ()=>clearInterval(id); و dependency خالی می‌گذارم اگر چیز وابسته دیگری ندارد. functional updater جلوی stale count را می‌گیرد و cleanup در unmount interval را آزاد می‌کند.

**کلیدواژه‌ها:** setInterval useEffect clearInterval cleanup stale closure


### CODE-05 — کد کوتاه برای مهار requestId قدیمی در reducer چیست؟

برای START مقدار {status:'loading',id:a.id} می‌گذارم. در SUCCESS ابتدا if(a.id!==s.id)return s; سپس return {...s,status:'success',data:a.data};. هر درخواست ID یکتا دارد و ERROR هم guard می‌خواهد. fetch و ساخت controller خارج reducer انجام می‌شود.

**کلیدواژه‌ها:** requestId reducer concurrency stale ID code


### CODE-06 — چگونه یک تست ساده asynchronous با RTL می‌نویسید؟

بعد از render کامپوننت و mock API می‌نویسم const u=userEvent.setup(); await u.click(screen.getByRole('button',{name:'Load'})); expect(await screen.findByText('Result')).toBeInTheDocument();. برای خطا و loading تست جدا دارم و queryها را به رفتار قابل مشاهده وصل می‌کنم.

**کلیدواژه‌ها:** RTL React Testing Library findByRole userEvent code test


### CODE-07 — کد مختصر برای safe parsing داده خارجی با Zod چیست؟

const User=z.object({id:z.string(),name:z.string()}); const result=User.safeParse(raw); اگر !result.success باشد خطای قابل مدیریت برمی‌گردانم و در حالت موفق result.data را مصرف می‌کنم. اینجا raw از شبکه آمده و type assertion جای runtime check را نمی‌گیرد.

**کلیدواژه‌ها:** Zod safeParse TypeScript runtime validation schema code


### CODE-08 — چطور با useMemo جلوی محاسبه تکراری فیلتر سنگین را می‌گیرید؟

const visible=useMemo(()=>items.filter(x=>x.name.includes(q)),[items,q]); فقط وقتی items یا q تغییر کند ممکن است محاسبه دوباره لازم شود. items را immutable update می‌کنم و اگر با هر keystroke هنوز سنگین است deferred value یا worker/pagination را بررسی می‌کنم.

**کلیدواژه‌ها:** useMemo expensive filtering referential identity code


### CODE-09 — نمونه تعریف subscribe و unsubscribe در Registry چیست؟

const listeners=new Set(); function subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn)}. وقتی entry واقعاً تغییر کرد snapshot جدید می‌سازم و listeners.forEach(fn=>fn()) می‌زنم. getSnapshot باید در صورت نبود تغییر همان reference را بدهد؛ duplicate ID و cleanup ownership جدا کنترل می‌شود.

**کلیدواژه‌ها:** Set listeners registry subscribe code notify cleanup


### CODE-10 — کد کوتاه برای Cache Version در activate سرویس‌ورکر چیست؟

در activate می‌توانم e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('myapp-') && k!==CURRENT).map(k=>caches.delete(k))))); بگذارم، البته فقط اگر cacheهای قدیمی دیگر موردنیاز clientهای نسخه قبلی نباشند. Cacheهای سایر appها را حذف نمی‌کنم و update چند تب را تست می‌کنم.

**کلیدواژه‌ها:** Service Worker activate cache version waitUntil caches.delete code


### CODE-11 — چگونه fetch با timeout و cancellation را نمونه‌سازی می‌کنید؟

const c=new AbortController(); const timer=setTimeout(()=>c.abort(),5000); try {const r=await fetch(url,{signal:c.signal}); if(!r.ok)throw Error(String(r.status)); return await r.json();} finally {clearTimeout(timer)}. Error و abort را در caller جدا مدیریت می‌کنم و برای lifecycle هم controller را هماهنگ می‌کنم.

**کلیدواژه‌ها:** AbortController timeout fetch clearTimeout code


### CODE-12 — چگونه handler روی scroll را در React به شکل امن throttle می‌کنید؟

داخل effect یک handler پایدار می‌سازم: const fn=throttle(check,200); window.addEventListener('scroll',fn,{passive:true}); return ()=>{window.removeEventListener('scroll',fn);fn.cancel()};. check باید dependency درست داشته باشد؛ برای موقعیت sentinel ترجیحاً IntersectionObserver.

**کلیدواژه‌ها:** Throttle lodash scroll cleanup useEffect passive listener code


---

## React و مدیریت state (REACT)


### REACT-01 — چرا تغییر مستقیم state باعث به‌روزرسانی نادرست می‌شود؟

React برای بعضی تصمیم‌ها به identity مقدار state نگاه می‌کند. اگر object را مستقیم تغییر بدهم و همان reference را set کنم ممکن است render موردانتظار رخ ندهد و snapshotهای قبلی هم خراب شوند. از update immutable یا Immer استفاده می‌کنم و فقط مسیر تغییرکرده را کپی می‌کنم.

**کلیدواژه‌ها:** immutability state mutation Object.is render reference


### REACT-02 — چرا setState پشت‌سرهم مقدار را فقط یک واحد زیاد می‌کند؟

state در هر render یک snapshot است. دو بار setCount(count+1) با همان count قدیمی مقدار یکسان می‌فرستد. اگر update وابسته به مقدار قبلی باشد دو بار setCount(c=>c+1) می‌زنم تا هر updater ورودی مرحله قبل را بگیرد.

**کلیدواژه‌ها:** state snapshot batching functional update setCount


### REACT-03 — چه زمانی useReducer را به useState ترجیح می‌دهید؟

اگر چند state به هم وابسته‌اند و transition زیاد دارم مثل loading/success/error و reset، useReducer منطق را متمرکز و قابل تست می‌کند. actionهای مشخص تعریف می‌کنم و reducer را pure نگه می‌دارم. برای state مستقل ساده useState کافی است.

**کلیدواژه‌ها:** useReducer state machine complex state requestId actions


### REACT-04 — چطور State Machine از وضعیت نامعتبر جلوگیری می‌کند؟

به جای چند boolean مثل isLoading و isError، state را به حالت‌های idle/loading/success/error تقسیم می‌کنم. transitionهای مجاز و eventها را مشخص می‌کنم. با discriminated union و reducer می‌توانم جلوی حالت هم‌زمان success و loading ناخواسته را بگیرم؛ refresh background را اگر لازم باشد جدا مدل می‌کنم.

**کلیدواژه‌ها:** Finite State Machine discriminated union loading error success XState


### REACT-05 — چطور جلوی infinite loop در useEffect را می‌گیرید؟

اول می‌بینم effect واقعاً برای sync با سیستم بیرونی لازم است یا derived state را اشتباه در آن محاسبه کرده‌ام. dependency ناپایدار مثل object تازه و setState بی‌شرط را اصلاح می‌کنم. dependency را حذف نمی‌کنم تا warning خاموش شود؛ effect را بازطراحی یا مقدار لازم را پایدار می‌کنم.

**کلیدواژه‌ها:** useEffect dependency infinite loop exhaustive deps object


### REACT-06 — فرق useEffect و useLayoutEffect چیست؟

useLayoutEffect بعد از commit DOM و قبل از paint اجرا می‌شود و می‌تواند paint را block کند؛ برای اندازه‌گیری و اصلاح موقعیت قبل از نمایش کاربرد دارد. useEffect برای sync معمولی با شبکه، listener و subscription مناسب است و معمولاً paint را مسدود نمی‌کند. محاسبه سنگین را در layout effect نمی‌گذارم.

**کلیدواژه‌ها:** useEffect useLayoutEffect layout paint flicker


### REACT-07 — چرا useEffect در StrictMode دو بار اجرا به نظر می‌رسد؟

StrictMode در development یک چرخه اضافه setup و cleanup برای پیدا کردن effect ناسالم اجرا می‌کند. مشکل را با حذف StrictMode پنهان نمی‌کنم؛ effect را idempotent می‌کنم و cleanup درست می‌گذارم. عملیات غیر idempotent مثل خرید را در handler تعامل کاربر انجام می‌دهم نه mount effect.

**کلیدواژه‌ها:** StrictMode development double effect cleanup setup


### REACT-08 — چرا React key در لیست مهم است و index چه زمانی خطرناک است؟

key هویت sibling را بین renderها مشخص می‌کند. اگر index بگذارم و لیست reorder یا حذف شود، state داخلی ممکن است به آیتم اشتباه منتقل شود. از ID پایدار استفاده می‌کنم؛ index فقط در لیست کاملاً ثابت که reorder ندارد قابل قبول است.

**کلیدواژه‌ها:** React key reconciliation list reorder identity


### REACT-09 — چگونه Context را بدون رندر وسیع مدیریت می‌کنید؟

مصرف‌کننده Context با تغییر value رندر می‌شود حتی اگر memo باشد. context را بر اساس نوع مسئولیت و نرخ تغییر split می‌کنم و value را در صورت نیاز پایدار نگه می‌دارم. برای state پرتغییر و subscription انتخابی، store با selector یا useSyncExternalStore مناسب‌تر است.

**کلیدواژه‌ها:** Context provider value memo selectors split context


### REACT-10 — تفاوت Context و Redux Toolkit و Zustand چیست؟

Context بیشتر برای انتقال مقدار مثل theme یا session است. Redux Toolkit برای state پیچیده، predictability، middleware و devtools خوب است. Zustand سبک‌تر و دارای selector است. انتخاب من به نیاز debug، اندازه تیم و نرخ update بستگی دارد؛ server state را بی‌دلیل global client state نمی‌کنم.

**کلیدواژه‌ها:** State Management global state RTK Zustand Context selector


### REACT-11 — چرا server state را از client state جدا می‌کنید؟

داده API مالکیت سرور دارد و ممکن است stale شود، refetch و dedup و invalidate لازم دارد. TanStack Query یا RTK Query این مسائل را بهتر مدیریت می‌کند. stateهایی مثل modal باز، draft یا theme محلی یا client store هستند. کپی کل query data به Redux دو منبع حقیقت ایجاد می‌کند.

**کلیدواژه‌ها:** TanStack Query React Query cache server state client state


### REACT-12 — چطور React Suspense با Error Boundary کنار هم کار می‌کنند؟

Suspense برای subtree در حال انتظارِ منبع سازگار مثل lazy component fallback نشان می‌دهد، Error Boundary خطای render فرزند را مدیریت می‌کند. هر دو را در مرز منطقی route یا widget می‌گذارم تا خرابی یک بخش کل app را از کار نیندازد. fetch عادی در useEffect به خودی خود Suspense را فعال نمی‌کند.

**کلیدواژه‌ها:** Suspense fallback Error Boundary error loading


### REACT-13 — چرا prop drilling همیشه مشکل نیست؟

اگر props فقط از دو سه سطح رد شوند، explicit بودن خوب و قابل تست است. وقتی واسطه‌ها صرفاً pass-through هستند از composition یا Context استفاده می‌کنم. بردن همه stateها به global store وابستگی پنهان ایجاد می‌کند، پس با کمترین scope شروع می‌کنم.

**کلیدواژه‌ها:** prop drilling composition Context coupling


### REACT-14 — چگونه custom hook قابل استفاده مجدد طراحی می‌کنید؟

منطق stateful و side effect را با API کوچک به hook می‌برم، UI را جدا نگه می‌دارم. پارامتر ورودی صریح، return مشخص و cleanup مناسب می‌گذارم. hook را شرطی صدا نمی‌زنم و اشتراک hook به معنی اشتراک state بین مصرف‌کننده‌ها نیست.

**کلیدواژه‌ها:** Custom Hook Rules of Hooks reusable separation


### REACT-15 — چگونه با useSyncExternalStore به external store متصل می‌شوید؟

subscribe باید unsubscribe برگرداند و getSnapshot تا وقتی store عوض نشده reference پایدار بدهد. React با این API سازگار با rendering concurrent از snapshot بیرونی استفاده می‌کند. اگر SSR داریم getServerSnapshot مطابق داده hydration می‌دهم. snapshot تازه در هر فراخوانی می‌تواند loop بسازد.

**کلیدواژه‌ها:** useSyncExternalStore external store tearing subscribe getSnapshot


### REACT-16 — چطور فرم بزرگ با فیلدهای زیاد را بدون رندر اضافه مدیریت می‌کنید؟

برای فرم ساده controlled کافی است. برای فرم بزرگ از React Hook Form با subscription فیلدی یا uncontrolled input در صورت تناسب استفاده می‌کنم. validation را در مرحله مناسب اجرا می‌کنم و error هر فیلد را محلی نگه می‌دارم. برای ارسال، داده را سمت سرور هم validate می‌کنم.

**کلیدواژه‌ها:** Controlled Uncontrolled form React Hook Form validation performance


### REACT-17 — Derived State چیست و چرا نباید همیشه در state ذخیره شود؟

اگر total مستقیماً از items حساب می‌شود، جدا در state ذخیره کردنش خطر ناسازگاری دارد. در render محاسبه‌اش می‌کنم و اگر گران بود useMemo با dependency درست می‌گذارم. فقط داده‌ای را ذخیره می‌کنم که واقعاً مستقل یا draft قابل تغییر است.

**کلیدواژه‌ها:** derived state single source of truth useMemo


### REACT-18 — چگونه component قابل reuse با API مقیاس‌پذیر طراحی می‌کنید؟

API را با composition و slot طراحی می‌کنم تا به جای ده‌ها boolean prop، ترکیب اجزا ممکن باشد. برای component تعاملی قرارداد controlled/uncontrolled روشن می‌گذارم. state مشترک compound component را داخل context محدود مدیریت می‌کنم و accessibility و test را جزو قرارداد می‌دانم.

**کلیدواژه‌ها:** Compound Components composition render props controlled uncontrolled


### REACT-19 — چگونه React Portal برای Modal کار می‌کند؟

Portal DOM را بیرون container والد مثلاً document.body قرار می‌دهد اما component در درخت React همان فرزند است و eventهای React می‌توانند به والد React bubble شوند. برای modal مشکل clipping را کم می‌کند. focus trap، escape، restore focus و inert کردن پس‌زمینه را جدا مدیریت می‌کنم.

**کلیدواژه‌ها:** Portal createPortal event bubbling modal stacking context


---

## TypeScript پیشرفته (TS)


### TS-01 — فرق unknown و any در دریافت API چیست؟

any عملاً check را دور می‌زند. unknown مجبورم می‌کند قبل مصرف narrow یا validate کنم. داده API را unknown می‌گیرم و با schema مثل Zod یا type guard به DTO تبدیل می‌کنم. TypeScript در runtime خودش جلوی پاسخ خراب را نمی‌گیرد.

**کلیدواژه‌ها:** TypeScript unknown any runtime validation narrowing


### TS-02 — چگونه discriminated union برای نتیجه API تعریف می‌کنید؟

نوع را با property مشترک مثل status مدل می‌کنم: {status:'loading'} یا {status:'success',data:T} یا {status:'error',error:Error}. در switch بر اساس status type دقیق narrow می‌شود. برای exhaustiveness با never بررسی می‌کنم حالت جدید از قلم نیفتد.

**کلیدواژه‌ها:** union narrowing tagged union exhaustiveness never


### TS-03 — چطور Pick، Omit، Partial و Required را کاربردی استفاده می‌کنید؟

برای فرم و DTO از Pick/Omit برای انتخاب یا حذف فیلد، از Partial برای patch اختیاری و Required برای اجباری‌کردن propertyها استفاده می‌کنم. این‌ها سطحی و compile-time هستند؛ مثلاً Omit کردن password از type آن را از object واقعی حذف نمی‌کند و برای امنیت باید serialization کنترل شود.

**کلیدواژه‌ها:** Utility Types Pick Omit Partial Required DTO


### TS-04 — فرق Type و Interface چیست و کدام بهتر است؟

هر دو برای object shape خوب‌اند. interface امکان declaration merging و extends دارد؛ type برای union و mapped type انعطاف بیشتری دارد. انتخاب را با convention تیم و کاربرد می‌سنجم؛ هیچ‌کدام runtime validation انجام نمی‌دهند.

**کلیدواژه‌ها:** type interface declaration merging union intersection TypeScript


### TS-05 — چطور Generic Component برای جدول Type-safe می‌سازید؟

Table<T> را با rows:T[] و columnهایی وابسته به keyof T تعریف می‌کنم. برای renderer می‌توانم generic K extends keyof T داشته باشم تا value از نوع T[K] باشد. در نتیجه key نامعتبر در compile-time خطا می‌دهد و نیاز به any ندارم.

**کلیدواژه‌ها:** Generics keyof indexed access T K TypeScript table


### TS-06 — چرا as Type می‌تواند خطرناک باشد؟

as فقط به compiler می‌گوید به من اعتماد کن؛ داده را تبدیل یا validate نمی‌کند. اگر API ساختار غلط بدهد runtime هنوز خراب می‌شود. به جای assertion غیرضروری narrowing و safeParse استفاده می‌کنم و اگر assertion لازم باشد مرز آن را محدود و مستند می‌کنم.

**کلیدواژه‌ها:** Type Assertion cast as runtime TypeScript safe parse


### TS-07 — تفاوت satisfies با type annotation چیست؟

satisfies سازگاری expression با قرارداد را بررسی می‌کند بدون اینکه الزاماً نوع inferred خود expression را به همان annotation تبدیل کند. برای config و registry خوب است چون کلید و literal مفید باقی می‌ماند. در runtime هیچ validation اضافه نمی‌کند.

**کلیدواژه‌ها:** TypeScript satisfies literal inference annotation


### TS-08 — چگونه request و response API را در TypeScript امن‌تر می‌کنید؟

typeها را از contract قابل‌اعتماد مثل OpenAPI تولید یا تعریف می‌کنم و در boundary داده خارجی را runtime validate می‌کنم. DTO را به مدل domain map می‌کنم تا UI به ساختار خام API وابسته نشود. خطای validation و version ناسازگار را مدیریت و log غیرحساس می‌کنم.

**کلیدواژه‌ها:** DTO API schema Zod OpenAPI generated types runtime Type Safety


### TS-09 — چگونه Utility Type سفارشی با mapped و conditional type می‌سازید؟

مثلاً type Nullable<T> = {[K in keyof T]: T[K] | null} روی کلیدها map می‌شود. conditional type مثل T extends U ? X : Y بر اساس type تصمیم می‌گیرد و infer برای استخراج type مفید است. مراقب distributive conditional type روی union و پیچیدگی type-check هستم.

**کلیدواژه‌ها:** Mapped Type Conditional Type infer keyof Exclude


### TS-10 — چطور TypeScript strictNullChecks به کاهش باگ کمک می‌کند؟

strictNullChecks مجبور می‌کند null و undefined را قبل دسترسی handle کنم. optional chaining برای مسیر اختیاری و ?? برای default فقط null/undefined مناسب است؛ || مقدار معتبر ۰ یا false را هم جایگزین می‌کند. non-null assertion (!) را فقط با تضمین واقعی به کار می‌برم.

**کلیدواژه‌ها:** strict null checks optional chaining nullish coalescing undefined


### TS-11 — فرق Readonly TypeScript و Object.freeze چیست؟

Readonly جلوی assignment از طریق type را در compile-time می‌گیرد ولی object واقعی را freeze نمی‌کند. Object.freeze در runtime روی همان سطح اثر دارد، نه الزاماً nested. برای immutability state از update الگوی immutable و type درست استفاده می‌کنم.

**کلیدواژه‌ها:** Readonly readonly compile time runtime freeze


### TS-12 — چگونه type-safe action برای reducer می‌سازید؟

action را union با type literal و payload اختصاصی مثل {type:'SUCCESS',data:T} می‌سازم. switch مقدار payload را narrow می‌کند و default با assertNever حالت فراموش‌شده را نشان می‌دهد. در boundary اگر action از بیرون می‌آید validation runtime لازم است.

**کلیدواژه‌ها:** Reducer action discriminated union TypeScript exhaustive


---

## وب، شبکه و Routing (WEB)


### WEB-01 — در چه پروژه‌ای CSR، SSR یا SSG انتخاب می‌کنید؟

برای داشبورد بعد login اغلب CSR کافی است. صفحه عمومی با داده پویا و SEO ممکن است SSR بخواهد؛ صفحه محتوا با تغییر کم برای SSG مناسب است. SSR هزینه سرور و hydration دارد، SSG نیاز به rebuild/revalidation، CSR هزینه initial JS. بر اساس freshness، SEO و اندازه‌گیری تصمیم می‌گیرم.

**کلیدواژه‌ها:** CSR SSR SSG rendering SEO TTFB hydration


### WEB-02 — Hydration Mismatch چیست و چطور رفع می‌شود؟

HTML سرور باید با اولین render کلاینت سازگار باشد. Date.now، random، timezone یا window داخل render می‌تواند mismatch ایجاد کند. داده اولیه یکسان می‌فرستم یا محتوای فقط کلاینت را بعد mount نشان می‌دهم. به جای پنهان کردن warning، root cause را رفع می‌کنم.

**کلیدواژه‌ها:** hydration mismatch SSR React Date random window


### WEB-03 — فرق Prefetch و Preload و Preconnect چیست؟

preload برای منبع ضروری این صفحه است، prefetch برای درخواست احتمالی بعدی و preconnect اتصال origin مهم را زودتر آماده می‌کند. اگر همه را بی‌حساب استفاده کنم bandwidth و socket هدر می‌رود. در waterfall بررسی می‌کنم آیا منابع بحرانی واقعاً زودتر رسیده‌اند.

**کلیدواژه‌ها:** resource hints prefetch preload preconnect dns-prefetch


### WEB-04 — HTTP/2 چه مزیتی نسبت به HTTP/1.1 دارد و Server Push چطور؟

HTTP/2 چند stream را روی یک اتصال multiplex می‌کند و header compression دارد؛ برای چند منبع کمک می‌کند. Server Push را راهکار پیش‌فرض نمی‌گیرم چون پشتیبانی مرورگر محدود است و ممکن است داده اضافی بفرستد. preload مناسب و cache معنادار را با waterfall بررسی می‌کنم. HTTP/3 از QUIC استفاده می‌کند.

**کلیدواژه‌ها:** HTTP2 HTTP/2 multiplexing header compression HPACK server push HTTP3


### WEB-05 — WebSocket را چه زمانی نسبت به SSE یا polling انتخاب می‌کنید؟

برای chat یا همکاری دوطرفه WebSocket مناسب است؛ اگر فقط سرور update می‌فرستد SSE ساده‌تر است و reconnect دارد. برای تغییرات کم و غیرحساس به تأخیر polling ساده کافی است. انتخاب براساس نرخ پیام، جهت، زیرساخت و recovery است. WebSocket استاندارد backpressure خودکار دریافت ندارد.

**کلیدواژه‌ها:** WebSocket SSE Server Sent Events polling real-time full duplex


### WEB-06 — چطور Reconnect WebSocket را Production-ready می‌کنید؟

روی قطع شبکه backoff محدود با jitter می‌گذارم؛ heartbeat یا timeout برای اتصال مرده تعریف می‌کنم. بعد reconnect دوباره subscribe می‌کنم و داده ازدست‌رفته را sync می‌کنم. در unmount یا logout timer و socket را می‌بندم و سرور permission و origin را بررسی می‌کند.

**کلیدواژه‌ها:** reconnection heartbeat exponential backoff jitter subscribe WSS


### WEB-07 — چرا در SPA با refresh روی آدرس /dashboard خطای 404 می‌گیریم؟

در navigation داخلی router کلاینت مسیر را می‌شناسد ولی refresh مستقیم request به سرور می‌فرستد. برای مسیرهای معتبر SPA روی سرور fallback به index.html تنظیم می‌کنم؛ فایل asset و API باید استثنا باشند. route نامعتبر را در router و در صورت نیاز status سرور جدا handle می‌کنم.

**کلیدواژه‌ها:** SPA history fallback React Router BrowserRouter server routing


### WEB-08 — چطور Protected Route در React Router طراحی می‌کنید؟

وضعیت auth را از حالت loading جدا می‌کنم، برای کاربر ناشناس redirect به login و return path امن می‌گذارم. نقش‌ها را برای UX کنترل می‌کنم، اما backend باید هر API را مستقل authorize کند. به جای redirect loop، state session و مسیر عمومی را دقیق تعریف می‌کنم.

**کلیدواژه‌ها:** routing authentication authorization guard redirect login


### WEB-09 — چطور فیلترها و pagination را در URL نگه می‌دارید؟

filterهایی که برای reload، share و back/forward مهم‌اند در search params می‌گذارم. مقدارها را parse و validate می‌کنم و default معقول دارم. input را در صورت نیاز debounce می‌کنم و با تغییر filter صفحه را reset می‌کنم؛ اطلاعات حساس در URL قرار نمی‌دهم.

**کلیدواژه‌ها:** URL search params React Router shareable query state


### WEB-10 — چطور مسیرهای Nested با Layout مشترک پیاده می‌کنید؟

route والد layout و Outlet دارد و childها فقط محتوای بخش خودشان را render می‌کنند. برای auth و loading/error boundary می‌توان مرز مناسب در route tree گذاشت. مزیتش حذف duplication و حفظ layout بین مسیرهاست؛ outlet context را بی‌دلیل global نمی‌کنم.

**کلیدواژه‌ها:** nested route Outlet React Router layout loader


### WEB-11 — چرا preload داده همه مسیرها در SPA مناسب نیست؟

اگر همه routeها را prefetch کنم شبکه و حافظه هدر می‌رود و درخواست واقعی کند می‌شود. مسیر محتمل بعدی را بر اساس hover، focus یا intent و شرایط شبکه prefetch می‌کنم. cache key باید با داده مصرف‌کننده یکی باشد و freshness را کنترل می‌کنم.

**کلیدواژه‌ها:** route prefetch data cache speculative navigation


### WEB-12 — CORS و Same-Origin Policy چه تفاوتی دارند؟

Same-Origin Policy خواندن داده cross-origin را محدود می‌کند. CORS سازوکاری است که سرور به مرورگر اجازه دسترسی origin مشخص می‌دهد؛ مجوز عمومی API نیست. برای credential باید origin صریح و تنظیم اجازه credentials درست باشد. preflight نوعی بررسی مرورگر است؛ backend همچنان auth لازم دارد.

**کلیدواژه‌ها:** CORS SOP preflight origin credentials request security


### WEB-13 — چطور مشکل خطای CORS را از frontend حل می‌کنید؟

اول Network را بررسی می‌کنم ببینم OPTIONS یا response اصلی fail شده. تنظیم origin/method/header مجاز را سمت API یا reverse proxy هماهنگ می‌کنم. در dev proxy می‌تواند کمک کند ولی mode:no-cors پاسخ opaque می‌دهد و راه‌حل خواندن API نیست. امنیت مرورگر را غیرفعال نمی‌کنم.

**کلیدواژه‌ها:** CORS error OPTIONS preflight Access-Control-Allow-Origin proxy


### WEB-14 — چگونه Cookie، localStorage و sessionStorage را انتخاب می‌کنید؟

localStorage ماندگار و قابل دسترس JS است؛ sessionStorage در محدوده تب است. Cookie می‌تواند با HttpOnly برای JS غیرقابل خواندن و با Secure/SameSite تنظیم شود و خودکار ارسال می‌شود. برای state غیرحساس storage مناسب است؛ برای auth به مدل threat و قرارداد backend توجه می‌کنم.

**کلیدواژه‌ها:** Web Storage localStorage sessionStorage cookie HttpOnly auth


### WEB-15 — چگونه IndexedDB نسبت به localStorage برای داده حجیم مناسب‌تر است؟

localStorage synchronous و برای داده کوچک string است. IndexedDB async، ساختاریافته و transactional است و برای offline records مناسب‌تر است. schema migration، quota، failure و داده خصوصی را مدیریت می‌کنم؛ IndexedDB خودش تضمین ماندگاری دائمی ندارد.

**کلیدواژه‌ها:** IndexedDB offline storage async transaction browser quota


</div>

---

# آزمون قبلی — متن کامل فایل اصلی (OLD-01 تا OLD-10 و OLD-25 تا OLD-34)

<div dir="rtl" align="right">

# ‏سؤال‌ها و پاسخ‌های آزمون

---

## ‏سؤال ۱: در پروژه‌ای با مقیاس بالا، چگونه می‌توان با استفاده از ویژگی‌های پیشرفته ⁦ES6⁩، ساختار کد را به‌گونه‌ای بهینه کرد که قابلیت نگهداری و توسعه‌پذیری افزایش یابد؟

### ‏پاسخ پیشنهادی آزمون:

‏در پروژه‌های بزرگ، استفاده از قابلیت‌های ⁦ES6⁩ در کنار اصول معماری نرم‌افزار مانند ⁦SOLID⁩، ⁦Separation of Concerns⁩ و ⁦Modular Architecture⁩ موجب افزایش خوانایی، قابلیت تست، نگهداری و توسعه‌پذیری می‌شود.

#### ‏مهم‌ترین راهکار‌ها عبارت‌اند از:

- ‏⁦ES Modules⁩ (⁦import/export⁩): تقسیم کد به ماژول‌های مستقل و قابل استفاده مجدد، کاهش ⁦Coupling⁩ و فراهم کردن امکان ⁦Tree Shaking⁩ توسط ابزار‌های ⁦Build⁩.
- ‏⁦let⁩ و ⁦const⁩: استفاده از ⁦Block Scope⁩ و جلوگیری از تغییر ناخواسته متغیر‌ها.
- ‏⁦Arrow Functions⁩: ساده‌سازی توابع و استفاده از ⁦Lexical This⁩ در ⁦Callback⁩‌ها.
- ‏⁦Destructuring⁩: استخراج خواناتر مقادیر از ⁦Object⁩ و ⁦Array⁩.
- ‏⁦Spread⁩ و ⁦Rest Operators⁩: مدیریت آرگومان‌های متغیر و به‌روزرسانی داده‌ها به‌شکل ⁦Immutable⁩.
- ‏⁦Classes⁩: کپسوله‌سازی منطق و پیاده‌سازی الگو‌های شیءگرایی در موارد مناسب.
- ‏⁦Promises⁩: مدیریت عملیات ⁦Asynchronous⁩ و کاهش ⁦Callback Hell⁩.
- ‏⁦Map⁩، ⁦Set⁩ و ⁦Symbol⁩: مدیریت ساختار‌های داده و جلوگیری از تداخل کلید‌ها.

#### ‏برای مثال:

</div>

<div dir="ltr" align="left">

```javascript
export const updateUser = (user, name) => ({
  ...user,
  name
});
```

</div>

<div dir="rtl" align="right">

‏در این مثال تابع ⁦Pure⁩ است، داده اولیه تغییر نمی‌کند و تست‌پذیری افزایش پیدا می‌کند.

‏همچنین استفاده از ⁦TypeScript⁩، ⁦ESLint⁩، ⁦Unit Test⁩ و ⁦Code Review⁩ در کنار ⁦ES6⁩ به حفظ استاندارد کد در تیم‌های بزرگ کمک می‌کند.

‏نکته تخصصی: ⁦TypeScript Utility Types⁩ و ⁦async/await⁩ از امکانات مکمل هستند و نباید آن‌ها را مستقیماً از ویژگی‌های ⁦ES6⁩ دانست.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Modular Architecture⁩، ⁦Immutability⁩، ⁦Pure Function⁩، ⁦Loose Coupling⁩، ⁦Reusability⁩، ⁦Tree Shaking⁩، ⁦SOLID⁩

---

## ‏سؤال ۲: در چه شرایطی استفاده از ⁦Proxy⁩ در جاوااسکریپت نسبت به ⁦Object.defineProperty⁩ ارجحیت دارد و چه کاربرد‌های پیشرفته‌ای می‌توان برای آن متصور بود؟

### ‏پاسخ پیشنهادی آزمون:

‏⁦Object.defineProperty⁩ برای تعریف یا تغییر خصوصیات یک ⁦Property⁩ مشخص از طریق ⁦Property Descriptor⁩ مانند ⁦get⁩، ⁦set⁩، ⁦writable⁩ و ⁦configurable⁩ استفاده می‌شود.

‏در مقابل، ⁦Proxy⁩ یک لایه واسط بین مصرف‌کننده و ⁦Object⁩ اصلی ایجاد می‌کند و امکان کنترل عملیات مختلف روی ⁦Object⁩ را از طریق ⁦Trap⁩‌ها فراهم می‌کند.

| ‏قابلیت | ‏⁦Object.defineProperty⁩ | ‏⁦Proxy⁩ |
| ---: | ---: | ---: |
| ‏کنترل خواندن و نوشتن | ‏دارد | ‏دارد |
| ‏کنترل ⁦Property⁩‌های جدید | ‏نیازمند تعریف مجدد | ‏دارد |
| ‏کنترل حذف ⁦Property⁩ | ‏مستقیماً ندارد | ‏دارد |
| ‏کنترل فراخوانی تابع | ‏ندارد | ‏دارد |
| ‏کنترل عملیات ⁦in⁩ | ‏ندارد | ‏دارد |
| ‏پوشش داینامیک کل ⁦Object⁩ | ‏ندارد | ‏دارد |

#### ‏⁦Proxy⁩ در سناریو‌های زیر انتخاب مناسب‌تری است:

- ‏پیاده‌سازی ⁦Reactive State Management⁩.
- ‏اعتبارسنجی داینامیک داده‌ها.
- ‏⁦Logging⁩ و ⁦Auditing⁩.
- ‏⁦Lazy Initialization⁩.
- ‏کنترل دسترسی به ⁦Property⁩‌ها.
- ‏پیاده‌سازی ⁦Data Binding⁩ و مشاهده تغییرات ⁦Array⁩ و ⁦Object⁩.

</div>

<div dir="ltr" align="left">

```javascript
const user = new Proxy({}, {
  set(target, key, value, receiver) {
    if (key === 'age' && value < 0) {
      throw new Error('Invalid age');
    }

    return Reflect.set(
      target, key, value, receiver
    );
  }
});

user.age = 30;
user.age = -5; // Error
```

</div>

<div dir="rtl" align="right">

‏استفاده از ⁦Reflect⁩ باعث می‌شود عملیات اصلی ⁦Object⁩ با ⁦semantics⁩ استاندارد جاوااسکریپت انجام شود.

‏محدودیت‌های ⁦Proxy⁩ شامل ⁦Performance Overhead⁩، پیچیدگی ⁦Debugging⁩ و ضرورت رعایت ⁦Invariants⁩ زبان است. همچنین ⁦Proxy⁩ فقط عملیات انجام‌شده از طریق خودش را کنترل می‌کند و دسترسی مستقیم به ⁦Target⁩ قابل رهگیری نیست.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Interception⁩، ⁦Trap⁩، ⁦Reflect⁩، ⁦Reactivity⁩، ⁦Validation⁩، ⁦Meta Programming⁩، ⁦Property Descriptor⁩

---

## ‏سؤال ۳: یک سناریوی واقعی را توصیف کنید که در آن استفاده از ⁦Event Loop⁩ و ⁦Microtask Queue⁩ باعث بروز یک باگ پیچیده می‌شود. چگونه این مشکل را شناسایی و رفع می‌کنید؟

### ‏پاسخ پیشنهادی آزمون:

‏جاوااسکریپت در مرورگر از ⁦Event Loop⁩ برای مدیریت اجرای عملیات همگام و ناهمگام استفاده می‌کند. ابتدا کد‌های همگام در ⁦Call Stack⁩ اجرا می‌شوند. پس از پایان ⁦Task⁩ جاری، ⁦Microtask Queue⁩ تخلیه می‌شود و سپس مرورگر می‌تواند ⁦Rendering⁩ انجام دهد و به ⁦Task⁩ بعدی برسد.

- ‏⁦Promise callbacks⁩ و ⁦queueMicrotask⁩ در ⁦Microtask Queue⁩ قرار می‌گیرند.
- ‏⁦setTimeout⁩ و رویداد‌های کاربر معمولاً به‌شکل ⁦Task⁩ زمان‌بندی می‌شوند.

**‏ترتیب اجرای ⁦Event Loop⁩**

</div>

<div dir="ltr" align="left">

```text
Call Stack / Synchronous Code
          ↓
Microtask Queue
(Promise.then / queueMicrotask)
          ↓
Rendering Opportunity
(Layout / Paint)
          ↓
Next Task
(setTimeout / User Events)
```

</div>

<div dir="rtl" align="right">

‏سناریوی واقعی: در یک داشبورد ⁦React⁩، پردازش حجم زیادی از داده‌ها با ایجاد زنجیره‌ای از ⁦Promise⁩‌ها یا ⁦Microtask⁩‌های بازگشتی انجام می‌شود. با وجود ⁦Asynchronous⁩ بودن کد، صفحه هنگ می‌کند و ⁦Loading Spinner⁩ نمایش داده نمی‌شود.

‏علت این مشکل ⁦Microtask Starvation⁩ است؛ زیرا ⁦Microtask⁩‌های جدید پیش از بازگشت کنترل به مرورگر اجرا می‌شوند و ممکن است فرصت ⁦Rendering⁩ و پردازش رویداد‌های کاربر را از بین ببرند.

</div>

<div dir="ltr" align="left">

```javascript
function processData() {
  queueMicrotask(processData);
}

processData();
```

</div>

<div dir="rtl" align="right">

#### ‏روش شناسایی و رفع:

- ‏بررسی ⁦Main Thread⁩ در ⁦Chrome DevTools Performance⁩.
- ‏بررسی ⁦Call Stack⁩ و ⁦Async Stack Trace⁩.
- ‏شناسایی ⁦Microtask⁩‌های بازگشتی و پردازش‌های طولانی.
- ‏تقسیم عملیات به بخش‌های کوچک و واگذاری دوره‌ای کنترل به مرورگر.
- ‏انتقال عملیات ⁦CPU-intensive⁩ به ⁦Web Worker⁩.
- ‏حذف ⁦Promise Chain⁩‌های غیرضروری.

‏استفاده از ⁦async/await⁩ به‌تنهایی تضمین نمی‌کند که ⁦Main Thread⁩ آزاد شود.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Event Loop⁩، ⁦Call Stack⁩، ⁦Task Queue⁩، ⁦Microtask Queue⁩، ⁦Starvation⁩، ⁦Rendering⁩، ⁦Long Task⁩

---

## ‏سؤال ۴: در پروژه‌های بزرگ، چه استراتژی‌هایی برای مدیریت وابستگی‌های متقابل بین ماژول‌های جاوااسکریپت پیشنهاد می‌کنید تا از ⁦Circular Dependency⁩ جلوگیری شود؟

### ‏پاسخ پیشنهادی آزمون:

‏⁦Circular Dependency⁩ زمانی رخ می‌دهد که دو یا چند ماژول به‌صورت مستقیم یا غیرمستقیم به یکدیگر وابسته باشند.

‏برای مثال، ماژول ⁦A⁩ به ⁦B⁩ و ماژول ⁦B⁩ مجدداً به ⁦A⁩ وابسته باشد.

**‏مقایسه معماری نامناسب و معماری اصلاح‌شده**

</div>

<div dir="ltr" align="left">

```text
Circular Dependency:    A ⇄ B

Shared Module:         A     B
                        ↘   ↙
                        Shared
```

</div>

<div dir="rtl" align="right">

‏این مشکل ممکن است باعث ⁦Initialization Error⁩، دسترسی به متغیر‌های مقداردهی‌نشده، ⁦Coupling⁩ بالا و دشواری تست و نگهداری شود.

#### ‏راهکار‌های پیشنهادی:

1. ‏⁦Dependency Inversion⁩: وابستگی ماژول‌ها به ⁦Abstraction⁩ و ⁦Contract⁩ به‌جای ⁦Implementation⁩.
2. ‏⁦Shared Modules⁩: انتقال منطق مشترک به ماژول مستقل.
3. ‏⁦Dependency Injection⁩: تزریق وابستگی‌ها از بیرون.
4. ‏⁦Layered Architecture⁩: تعیین جهت مشخص و یک‌طرفه برای وابستگی بین لایه‌ها.
5. ‏⁦Event-driven Architecture⁩: کاهش وابستگی مستقیم میان ماژول‌ها در صورت نیاز.
6. ‏⁦Static Analysis⁩: استفاده از ابزار‌هایی مانند ⁦Madge⁩، ⁦dependency-cruiser⁩ و ⁦ESLint⁩ با قانون ⁦import/no-cycle⁩.
7. ‏⁦Dynamic Import⁩: در موارد مناسب برای به‌تعویق انداختن بارگذاری ماژول، نه به‌عنوان راه‌حل اصلی مشکل معماری.

‏در معماری اصولی، ⁦Dependency Graph⁩ باید تا حد امکان یک ⁦DAG⁩ یا ⁦Directed Acyclic Graph⁩ باشد.

‏در ⁦ES Modules⁩ وجود ⁦Circular Import⁩ الزاماً باعث خطا نمی‌شود؛ اما دسترسی زودهنگام به ⁦Binding⁩ مقداردهی‌نشده می‌تواند ⁦ReferenceError⁩ ایجاد کند.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦DAG⁩، ⁦Dependency Graph⁩، ⁦Dependency Inversion⁩، ⁦Dependency Injection⁩، ⁦Loose Coupling⁩، ⁦Layered Architecture⁩

---

## ‏سؤال ۵: تفاوت دقیق بین ⁦Shallow Copy⁩ و ⁦Deep Copy⁩ در ساختار‌های داده پیچیده چیست و چه خطا‌هایی ممکن است در زمان پیاده‌سازی هرکدام رخ دهد؟

### ‏پاسخ پیشنهادی آزمون:

‏در ⁦Shallow Copy⁩ فقط سطح اول ⁦Object⁩ یا ⁦Array⁩ کپی می‌شود. مقادیر ⁦Primitive⁩ به‌صورت مقدار کپی می‌شوند، اما ⁦Object⁩‌های تودرتو همچنان ⁦Reference⁩ مشترک دارند.

‏در ⁦Deep Copy⁩ ساختار‌های تودرتوی قابل کپی نیز به‌شکل مستقل بازسازی می‌شوند تا تغییر آن‌ها باعث ⁦Mutation⁩ داده اولیه نشود.

</div>

<div dir="ltr" align="left">

```javascript
const original = {
  profile: { name: 'Ali' }
};

const shallow = { ...original };
const deep = structuredClone(original);

shallow.profile.name = 'Sara';

console.log(original.profile.name);
// Sara

console.log(deep.profile.name);
// Ali
```

</div>

<div dir="rtl" align="right">

**‏نمایش تفاوت ارجاع در ⁦Shallow Copy⁩ و ⁦Deep Copy⁩**

</div>

<div dir="ltr" align="left">

```text
Original.profile ──────┐
                       ├──→ name: Sara (Shared reference)
Shallow Copy.profile ──┘

Deep Copy.profile ─────────→ name: Ali (New reference)
```

</div>

<div dir="rtl" align="right">

#### ‏روش‌های ⁦Shallow Copy⁩:

- ‏⁦Spread Operator⁩
- ‏⁦Object.assign⁩
- ‏⁦Array.slice⁩

#### ‏روش‌های ⁦Deep Copy⁩:

- ‏⁦structuredClone()⁩
- ‏⁦lodash.cloneDeep()⁩
- ‏الگوریتم ⁦Recursive⁩ با مدیریت ⁦Reference⁩‌های تکراری و ⁦Circular Reference⁩.

‏روش ⁦JSON.parse(JSON.stringify(obj))⁩ محدودیت دارد؛ زیرا ممکن است ⁦Date⁩، ⁦Map⁩، ⁦Set⁩، ⁦Function⁩، ⁦undefined⁩ و سایر داده‌های خاص را حذف یا تغییر دهد و با ⁦Circular Reference⁩ نیز خطا ایجاد کند.

‏⁦structuredClone⁩ از ساختار‌هایی مانند ⁦Map⁩، ⁦Set⁩، ⁦Date⁩ و ⁦Circular Reference⁩ پشتیبانی می‌کند، اما ⁦Function⁩، ⁦DOM Node⁩ و تمام ویژگی‌های کلاس‌های سفارشی را حفظ نمی‌کند.

‏در ⁦React⁩ معمولاً به‌جای ⁦Deep Copy⁩ کل ⁦State⁩، استفاده از ⁦Structural Sharing⁩ و کپی کردن بخش تغییرکرده داده یا استفاده از ⁦Immer⁩ بهینه‌تر است؛ زیرا ⁦Deep Copy⁩ غیرضروری مصرف ⁦CPU⁩ و حافظه را افزایش می‌دهد.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Reference⁩، ⁦Mutation⁩، ⁦Immutability⁩، ⁦Nested Object⁩، ⁦Circular Reference⁩، ⁦Structural Sharing⁩

---

## ‏سؤال ۶: در جاوااسکریپت چگونه می‌توان از ⁦Memory Leak⁩ در برنامه‌های پیچیده جلوگیری کرد؟ مثال‌هایی از سناریو‌های واقعی ارائه دهید.

### ‏پاسخ پیشنهادی آزمون:

‏⁦Memory Leak⁩ زمانی رخ می‌دهد که حافظه تخصیص‌یافته، با وجود عدم نیاز برنامه به آن، به دلیل وجود ⁦Reference⁩‌های قابل دسترسی توسط ⁦Garbage Collector⁩ آزاد نشود.

#### ‏مهم‌ترین دلایل ⁦Memory Leak⁩ عبارت‌اند از:

- ‏حذف نکردن ⁦Event Listener⁩‌ها.
- ‏پاک نکردن ⁦setInterval⁩ و ⁦setTimeout⁩.
- ‏باز ماندن ⁦WebSocket⁩‌ها و ⁦Subscription⁩‌ها.
- ‏نگهداری ⁦Reference⁩ به ⁦Detached DOM Elements⁩.
- ‏استفاده از ⁦Cache⁩‌های بدون محدودیت.
- ‏⁦Closure⁩‌هایی که ⁦Object⁩‌های بزرگ را در حافظه نگه می‌دارند.
- ‏نگهداری غیرضروری داده‌ها در ⁦Global State⁩.

‏در ⁦React⁩ باید منابع ایجاد‌شده در ⁦useEffect⁩ با ⁦Cleanup Function⁩ آزاد شوند.

</div>

<div dir="ltr" align="left">

```javascript
useEffect(() => {
  const handleResize = () => {
    console.log(window.innerWidth);
  };

  window.addEventListener(
    'resize', handleResize
  );

  return () => {
    window.removeEventListener(
      'resize', handleResize
    );
  };
}, []);
```

</div>

<div dir="rtl" align="right">

‏برای جلوگیری از ادامه درخواست‌های شبکه غیرضروری می‌توان از ⁦AbortController⁩ استفاده کرد. همچنین برای ⁦Cache⁩ می‌توان ⁦TTL⁩، ⁦LRU⁩ و محدودیت ظرفیت در نظر گرفت و در موارد مناسب از ⁦WeakMap⁩ برای نگهداری ⁦Metadata⁩ وابسته به ⁦Object⁩ استفاده کرد.

#### ‏روش شناسایی:

- ‏⁦Chrome DevTools Memory⁩.
- ‏⁦Heap Snapshot⁩.
- ‏⁦Allocation Timeline⁩.
- ‏بررسی ⁦Retaining Path⁩ و ⁦Detached DOM⁩.
- ‏مقایسه حافظه قبل و بعد از چندین بار ⁦Mount⁩ و ⁦Unmount⁩ کامپوننت.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Garbage Collection⁩، ⁦Reachability⁩، ⁦Cleanup⁩، ⁦WeakMap⁩، ⁦Heap Snapshot⁩، ⁦Retained Memory⁩، ⁦AbortController⁩

---

## ‏سؤال ۷: در چه شرایطی استفاده از تابع ⁦Throttle⁩ نسبت به ⁦Debounce⁩ در بهینه‌سازی عملکرد برنامه ارجحیت دارد؟ یک مثال عملی ذکر کنید.

### ‏پاسخ پیشنهادی آزمون:

‏⁦Throttle⁩ و ⁦Debounce⁩ دو تکنیک برای کنترل نرخ اجرای توابع پرتکرار و کاهش هزینه پردازشی هستند.

- ‏⁦Throttle⁩: یک تابع را در بازه‌های زمانی مشخص حداکثر با نرخ تعیین‌شده اجرا می‌کند، حتی اگر رویداد‌ها به‌صورت مداوم رخ دهند.
- ‏⁦Debounce⁩: اجرای تابع را تا زمانی که رویداد‌ها برای مدت مشخصی متوقف شوند به‌تعویق می‌اندازد.

**‏⁦Throttle⁩ در طول دریافت رویداد‌ها اجرا می‌شود؛ ⁦Debounce⁩ پس از وقفه در دریافت رویداد‌ها.**

</div>

<div dir="ltr" align="left">

```text
Events:    |  |  | |  |  |  |  |  ─────
Throttle:  |       |        |     ─────
Debounce:  ──────────────────────── | ─
```

</div>

<div dir="rtl" align="right">

| ‏⁦Throttle⁩ | ‏⁦Debounce⁩ |
| ---: | ---: |
| ‏⁦Scroll Tracking⁩ | ‏⁦Search Input⁩ |
| ‏⁦Mouse Move⁩ | ‏⁦Form Validation⁩ |
| ‏⁦Drag and Drop⁩ | ‏⁦Auto Save⁩ |
| ‏نمایش موقعیت لحظه‌ای | ‏ارسال درخواست پس از توقف تایپ |

‏مثال عملی: در ⁦Infinite Scroll⁩ باید وضعیت ⁦Scroll⁩ کاربر به‌صورت مستمر بررسی شود. ⁦Debounce⁩ ممکن است بررسی را تا توقف ⁦Scroll⁩ به‌تعویق بیندازد، اما ⁦Throttle⁩ امکان بررسی موقعیت کاربر را در فواصل منظم فراهم می‌کند.

</div>

<div dir="ltr" align="left">

```javascript
const handleScroll = throttle(() => {
  checkScrollPosition();
}, 200);

window.addEventListener(
  'scroll', handleScroll
);
```

</div>

<div dir="rtl" align="right">

‏در این مثال از تابع ⁦throttle⁩ مانند پیاده‌سازی ⁦Lodash⁩ استفاده شده است.

‏برای عملیات وابسته به نمایش تصویری می‌توان از ⁦requestAnimationFrame⁩ نیز استفاده کرد. انتخاب بازه زمانی باید بر اساس نیاز ⁦UX⁩ و ⁦Performance⁩ انجام شود.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Rate Limiting⁩، ⁦Event Handling⁩، ⁦Leading⁩، ⁦Trailing⁩، ⁦High-frequency Events⁩، ⁦Performance⁩

---

## ‏سؤال ۸: در پروژه‌ای با بار پردازشی بالا، چگونه می‌توان با استفاده از ⁦Web Worker⁩‌ها عملیات سنگین را بدون بلاک شدن ⁦UI⁩ اجرا کرد؟

### ‏پاسخ پیشنهادی آزمون:

‏جاوااسکریپت در ⁦Main Thread⁩ مرورگر علاوه بر اجرای کد، وظایفی مانند پردازش رویداد‌های کاربر و ⁦Rendering⁩ را تحت تأثیر قرار می‌دهد. عملیات ⁦CPU-intensive⁩ مانند پردازش تصاویر، تحلیل داده‌های حجیم یا محاسبات پیچیده می‌توانند موجب ایجاد ⁦Long Task⁩ و کاهش ⁦Responsiveness⁩ شوند.

‏⁦Web Worker⁩ امکان اجرای کد جاوااسکریپت در محیط اجرایی جداگانه از ⁦Main Thread⁩ را فراهم می‌کند.

**‏ارتباط بین ⁦Main Thread⁩ و ⁦Worker⁩ از طریق ⁦postMessage⁩ انجام می‌شود.**

</div>

<div dir="ltr" align="left">

```text
Main Thread                     Web Worker
- React UI          Messages    - Heavy Computation
- User Events       ←───────→   - Data Processing
- Rendering
```

</div>

<div dir="rtl" align="right">

#### ‏نمونه پیاده‌سازی:

#### ‏فایل ⁦worker.js⁩:

</div>

<div dir="ltr" align="left">

```javascript
self.onmessage = ({ data }) => {
  const result = data.reduce(
    (sum, item) => sum + item, 0
  );

  self.postMessage(result);
};
```

</div>

<div dir="rtl" align="right">

#### ‏فایل اصلی:

</div>

<div dir="ltr" align="left">

```javascript
const worker = new Worker(
  new URL('./worker.js', import.meta.url),
  { type: 'module' }
);

worker.postMessage([10, 20, 30]);

worker.onmessage = ({ data }) => {
  console.log(data); // 60
};
```

</div>

<div dir="rtl" align="right">

‏در ⁦Web Worker⁩ دسترسی مستقیم به ⁦DOM⁩ وجود ندارد. ارتباط از طریق ⁦postMessage⁩ و ⁦Structured Clone⁩ برقرار می‌شود.

‏برای داده‌های حجیم می‌توان از ⁦Transferable Objects⁩ مانند ⁦ArrayBuffer⁩ برای انتقال مالکیت حافظه و کاهش هزینه کپی استفاده کرد.

‏در پروژه‌های بزرگ، استفاده از ⁦Worker Pool⁩، مدیریت خطا، خاتمه ⁦Worker⁩ با ⁦terminate()⁩ و بررسی هزینه ⁦Serialization⁩ نیز ضروری است.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Main Thread⁩، ⁦CPU-intensive⁩، ⁦Multithreading⁩، ⁦postMessage⁩، ⁦Transferable Objects⁩، ⁦Worker Pool⁩

---

## ‏سؤال ۹: در چه شرایطی استفاده از ⁦Symbol⁩ به‌عنوان کلید شیء مزیت دارد و چه کاربرد‌های امنیتی یا معماری برای آن متصور است؟

### ‏پاسخ پیشنهادی آزمون:

‏⁦Symbol⁩ یک نوع داده ⁦Primitive⁩ معرفی‌شده در ⁦ES6⁩ است که امکان تولید شناسه‌های منحصربه‌فرد را فراهم می‌کند.

‏برخلاف ⁦String⁩، دو ⁦Symbol⁩ با ⁦Description⁩ یکسان که جداگانه ایجاد شده‌اند، برابر نیستند.

</div>

<div dir="ltr" align="left">

```javascript
const a = Symbol('id');
const b = Symbol('id');

console.log(a === b); // false
```

</div>

<div dir="rtl" align="right">

#### ‏کاربرد‌های ⁦Symbol⁩:

- ‏جلوگیری از ⁦Naming Collision⁩ در ⁦Object⁩‌ها.
- ‏تعریف ⁦Metadata⁩ در ⁦Library⁩‌ها و ⁦Framework⁩‌ها.
- ‏پیاده‌سازی ⁦Plugin Architecture⁩.
- ‏تعریف ⁦Property⁩‌های داخلی با احتمال کمتر تداخل.
- ‏پیاده‌سازی ⁦Protocol⁩‌های استاندارد زبان با ⁦Well-known Symbols⁩ مانند ⁦Symbol.iterator⁩.

</div>

<div dir="ltr" align="left">

```javascript
const INTERNAL_ID = Symbol('internalId');

const user = {
  name: 'Ali',
  [INTERNAL_ID]: 123
};

console.log(Object.keys(user));
// ['name']
```

</div>

<div dir="rtl" align="right">

‏ویژگی‌هایی که کلید ⁦Symbol⁩ دارند معمولاً در ⁦Object.keys⁩، حلقه ⁦for...in⁩ و ⁦JSON Serialization⁩ ظاهر نمی‌شوند؛ اما با ⁦Object.getOwnPropertySymbols()⁩ یا ⁦Reflect.ownKeys()⁩ قابل شناسایی هستند.

‏بنابراین ⁦Symbol⁩ برای جلوگیری از تداخل و ⁦Weak Encapsulation⁩ مناسب است، اما مکانیزم امنیتی واقعی برای حفاظت از داده‌های حساس نیست. برای ⁦Private State⁩ واقعی‌تر می‌توان از ⁦Private Class Fields⁩ مانند ⁦#field⁩ یا ⁦Closure⁩ استفاده کرد.

‏همچنین ⁦Symbol.for()⁩ برخلاف ⁦Symbol()⁩ از یک ⁦Registry⁩ مشترک استفاده می‌کند.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Unique Identifier⁩، ⁦Naming Collision⁩، ⁦Metadata⁩، ⁦Encapsulation⁩، ⁦Well-known Symbols⁩، ⁦Global Registry⁩

---

## ‏سؤال ۱۰: در پروژه‌های بزرگ، چگونه می‌توان با استفاده از ⁦Proxy⁩ و ⁦Reflect⁩ رفتار‌های پیشرفته‌ای مانند ⁦Data Binding⁩ یا ⁦Validation⁩ را پیاده‌سازی کرد؟ نمونه کد ارائه دهید.

### ‏پاسخ پیشنهادی آزمون:

‏از ⁦Proxy⁩ می‌توان برای ⁦Intercept⁩ کردن عملیات خواندن، نوشتن و حذف ⁦Property⁩‌های ⁦Object⁩ استفاده کرد. ⁦Reflect⁩ نیز اجرای استاندارد عملیات اصلی ⁦Object⁩ را فراهم می‌کند.

‏ترکیب این دو ابزار امکان پیاده‌سازی ⁦Reactive Data Binding⁩، ⁦Validation⁩، ⁦Change Tracking⁩، ⁦Logging⁩ و ⁦State Management⁩ را به‌صورت متمرکز فراهم می‌کند.

</div>

<div dir="ltr" align="left">

```javascript
const state = new Proxy(
  { age: 20 },
  {
    get(target, key, receiver) {
      return Reflect.get(
        target, key, receiver
      );
    },

    set(target, key, value, receiver) {
      if (
        key === 'age' &&
        (!Number.isInteger(value) ||
          value < 0)
      ) {
        throw new Error('Invalid age');
      }

      const oldValue = Reflect.get(
        target, key, receiver
      );

      const success = Reflect.set(
        target, key, value, receiver
      );

      if (
        success &&
        !Object.is(oldValue, value)
      ) {
        console.log('State changed:', key);
      }

      return success;
    }
  }
);

state.age = 30;
// State changed: age

state.age = -1;
// Error: Invalid age
```

</div>

<div dir="rtl" align="right">

‏در این مثال قبل از تغییر ⁦State⁩، اعتبارسنجی انجام می‌شود و پس از موفقیت عملیات، تغییر داده قابل شناسایی است.

‏در یک سیستم ⁦Reactive⁩ پیشرفته می‌توان با استفاده از الگوی ⁦Observer⁩ یا ⁦Pub/Sub⁩، ⁦Subscriber⁩‌ها را پس از تغییر ⁦State⁩ مطلع کرد.

‏برای مدیریت ⁦Object⁩‌های تودرتو باید ⁦Nested Object⁩‌ها نیز ⁦Proxy⁩ شوند؛ زیرا ⁦Proxy⁩ به‌صورت پیش‌فرض ⁦Deep Reactive⁩ نیست.

‏در ⁦React⁩ این مکانیزم باید با سیستم ⁦Rendering⁩ هماهنگ شود؛ زیرا تغییر ⁦Proxy⁩ به‌تنهایی باعث ⁦Re-render⁩ کامپوننت ⁦React⁩ نمی‌شود و به یک ⁦Subscription⁩ مانند ⁦useSyncExternalStore⁩ یا ابزار ⁦State Management⁩ نیاز دارد.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Meta Programming⁩، ⁦Reflect API⁩، ⁦Observer Pattern⁩، ⁦Reactive State⁩، ⁦Validation⁩، ⁦Interception⁩، ⁦Pub/Sub⁩

---

# ‏بخش دوم: ⁦Web Fundamentals⁩

---

## ‏سؤال ۲۵: در معماری وب مدرن، چگونه می‌توان با استفاده از ⁦Service Worker⁩‌ها قابلیت ⁦Offline⁩ و ⁦Cache⁩ پیشرفته را در برنامه‌های ⁦React⁩ پیاده‌سازی کرد؟

### ‏پاسخ پیشنهادی آزمون:

‏⁦Service Worker⁩ یک ⁦Script⁩ مستقل از ⁦Main Thread⁩ است که به‌عنوان واسط قابل برنامه‌ریزی بین مرورگر و شبکه عمل می‌کند و می‌تواند درخواست‌های شبکه را ⁦Intercept⁩ کرده و با استفاده از ⁦Cache API⁩ پاسخ دهد.

‏از این قابلیت برای پیاده‌سازی ⁦Progressive Web App⁩ یا ⁦PWA⁩، پشتیبانی ⁦Offline⁩، کاهش ⁦Latency⁩ و مدیریت ⁦Cache⁩ استفاده می‌شود.

#### ‏چرخه حیات ⁦Service Worker⁩:

**‏مراحل چرخه حیات**

</div>

<div dir="ltr" align="left">

```text
Registration → Install → Activate → Fetch
```

</div>

<div dir="rtl" align="right">

- ‏⁦Registration⁩: ثبت ⁦Service Worker⁩
- ‏⁦Install⁩: ذخیره منابع اولیه در ⁦Cache⁩
- ‏⁦Activate⁩: مدیریت نسخه و حذف ⁦Cache⁩ قدیمی
- ‏⁦Fetch⁩: رهگیری درخواست‌های شبکه

#### ‏استراتژی‌های ⁦Cache⁩:

| ‏استراتژی | ‏کاربرد مناسب |
| ---: | ---: |
| ‏⁦Cache First⁩ | ‏فایل‌های ⁦JS⁩، ⁦CSS⁩ و تصاویر نسخه‌دار |
| ‏⁦Network First⁩ | ‏داده‌هایی که باید نسبتاً به‌روز باشند |
| ‏⁦Stale While Revalidate⁩ | ‏محتوا با امکان نمایش موقت نسخه قبلی |
| ‏⁦Network Only⁩ | ‏درخواست‌های حساس و عملیات غیرقابل ⁦Cache⁩ |
| ‏⁦Cache Only⁩ | ‏منابع از قبل ذخیره‌شده |

‏در پروژه ⁦React⁩ می‌توان از ⁦Workbox⁩ یا ⁦Vite PWA⁩ برای ⁦Precache⁩ کردن ⁦App Shell⁩ و مدیریت ⁦Runtime Caching⁩ استفاده کرد.

‏برای عملیات آفلاین نیز می‌توان درخواست‌ها را در ⁦IndexedDB⁩ ذخیره و پس از اتصال مجدد با ⁦Background Sync⁩ یا مکانیزم ⁦Retry⁩ مناسب ارسال کرد.

#### ‏نکات مهم معماری:

- ‏استفاده از ⁦HTTPS⁩، به‌جز محیط توسعه مجاز مانند ⁦localhost⁩.
- ‏مدیریت ⁦Cache Versioning⁩ و ⁦Cache Invalidation⁩.
- ‏تعریف ⁦Offline Fallback Page⁩.
- ‏جلوگیری از ⁦Cache⁩ ناخواسته اطلاعات حساس کاربران.
- ‏مدیریت به‌روزرسانی ⁦Service Worker⁩ و هماهنگی نسخه منابع.

‏این معماری موجب افزایش ⁦Reliability⁩، بهبود سرعت بارگذاری مجدد و کاهش وابستگی به کیفیت شبکه می‌شود.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦PWA⁩، ⁦Cache API⁩، ⁦App Shell⁩، ⁦Precache⁩، ⁦Runtime Caching⁩، ⁦Background Sync⁩، ⁦IndexedDB⁩

---

## ‏سؤال ۲۶: در پروژه‌های ⁦SPA⁩، چگونه می‌توان با استفاده از ⁦Prefetch⁩ و ⁦Preconnect⁩ سرعت بارگذاری منابع را بهینه کرد؟

### ‏پاسخ پیشنهادی آزمون:

‏⁦Prefetch⁩ و ⁦Preconnect⁩ از ⁦Resource Hint⁩‌های مرورگر برای کاهش زمان بارگذاری و بهبود ⁦Performance⁩ هستند.

‏⁦Preconnect⁩ باعث می‌شود مرورگر قبل از نیاز واقعی به یک ⁦Resource⁩، مراحل برقراری ارتباط با ⁦Origin⁩ مقصد مانند ⁦DNS Lookup⁩، ⁦TCP Handshake⁩ و ⁦TLS Negotiation⁩ را آغاز کند.

</div>

<div dir="ltr" align="left">

```html
<link
  rel="preconnect"
  href="https://api.example.com"
/>
```

</div>

<div dir="rtl" align="right">

‏⁦Prefetch⁩ به مرورگر پیشنهاد می‌کند منابعی را که احتمالاً در آینده مورد نیاز خواهند بود، با اولویت پایین‌تر پیشاپیش دریافت کند.

</div>

<div dir="ltr" align="left">

```html
<link
  rel="prefetch"
  href="/dashboard.js"
  as="script"
/>
```

</div>

<div dir="rtl" align="right">

| ‏تکنیک | ‏هدف |
| ---: | ---: |
| ‏⁦DNS Prefetch⁩ | ‏حل زودهنگام ⁦DNS⁩ |
| ‏⁦Preconnect⁩ | ‏برقراری زودهنگام اتصال |
| ‏⁦Prefetch⁩ | ‏دریافت منابع مورد نیاز آینده |
| ‏⁦Preload⁩ | ‏دریافت زودهنگام منابع مهم صفحه جاری |
| ‏⁦Modulepreload⁩ | ‏بارگذاری پیشاپیش ماژول‌های جاوااسکریپت |

‏در ⁦React SPA⁩ می‌توان با ⁦Route-based Code Splitting⁩، منابع مربوط به مسیر‌های احتمالی بعدی را هنگام ⁦Hover⁩، ⁦Focus⁩ یا زمان بیکاری مرورگر ⁦Prefetch⁩ کرد.

‏همچنین برای ⁦API⁩، ⁦CDN⁩ یا ⁦Font Provider⁩‌های مهم از ⁦Preconnect⁩ استفاده می‌شود.

‏استفاده بیش از حد از این تکنیک‌ها ممکن است باعث مصرف پهنای باند، رقابت منابع غیرضروری با ⁦Critical Resources⁩ و ایجاد اتصال‌های بلااستفاده شود. ⁦Resource Hint⁩‌ها پیشنهاد به مرورگر هستند و اجرای آن‌ها همیشه تضمین‌شده نیست.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Resource Hints⁩، ⁦DNS Lookup⁩، ⁦TLS⁩، ⁦Network Latency⁩، ⁦Code Splitting⁩، ⁦Critical Resources⁩، ⁦LCP⁩

---

## ‏سؤال ۲۷: در معماری وب، تفاوت دقیق بین ⁦CSR⁩، ⁦SSR⁩ و ⁦SSG⁩ چیست و چه تأثیری بر عملکرد و ⁦SEO⁩ دارند؟

### ‏پاسخ پیشنهادی آزمون:

‏⁦CSR⁩، ⁦SSR⁩ و ⁦SSG⁩ سه استراتژی متفاوت برای تولید و ارائه ⁦HTML⁩ به کاربر هستند.

**‏مقایسه مسیر‌های تولید محتوا**

</div>

<div dir="ltr" align="left">

```text
CSR (Client-Side Rendering):
Server → HTML + JS → Browser Render

SSR (Server-Side Rendering):
Server Render → Ready HTML → Hydration

SSG (Static Site Generation):
Build Time → Static HTML / CDN → Browser
```

</div>

<div dir="rtl" align="right">

| ‏ویژگی | ‏⁦CSR⁩ | ‏⁦SSR⁩ | ‏⁦SSG⁩ |
| ---: | ---: | ---: | ---: |
| ‏زمان تولید ⁦HTML⁩ محتوا | ‏⁦Runtime⁩ مرورگر | ‏⁦Runtime⁩ سرور | ‏⁦Build Time⁩ |
| ‏بارگذاری اولیه | ‏وابسته به ⁦JS⁩ | ‏معمولاً بهتر | ‏معمولاً سریع |
| ‏⁦SEO⁩ | ‏نیازمند اجرای ⁦JS⁩ برای محتوای اصلی | ‏مناسب | ‏مناسب |
| ‏بار پردازشی سرور | ‏کم | ‏بیشتر | ‏بسیار کم هنگام درخواست |
| ‏تازگی داده | ‏داینامیک | ‏داینامیک | ‏وابسته به ⁦Build⁩ یا بازتولید |
| ‏کاربرد | ‏پنل و داشبورد | ‏صفحات داینامیک عمومی | ‏وبلاگ و مستندات |

‏⁦CSR⁩: مرورگر پس از دریافت ⁦JavaScript⁩، ⁦UI⁩ را تولید می‌کند. برای داشبورد‌های تعاملی و برنامه‌های پشت ⁦Login⁩ مناسب است؛ اما ممکن است بارگذاری اولیه محتوا به‌دلیل دانلود و اجرای ⁦JavaScript⁩ کندتر باشد.

‏⁦SSR⁩: ⁦HTML⁩ در سرور هنگام درخواست تولید می‌شود و سپس ⁦React⁩ با ⁦Hydration⁩ تعاملات سمت کاربر را فعال می‌کند. برای صفحات عمومی دارای اطلاعات داینامیک و نیازمند ⁦SEO⁩ مناسب است.

‏⁦SSG⁩: ⁦HTML⁩ در زمان ⁦Build⁩ تولید و به‌صورت ⁦Static Asset⁩ از ⁦CDN⁩ ارائه می‌شود. برای محتوایی با تغییرات کمتر مناسب است.

‏در معماری ⁦Hybrid⁩ می‌توان بر اساس نیاز هر ⁦Route⁩ از استراتژی متفاوت استفاده کرد. قابلیت ⁦ISR⁩ در فریمورک‌هایی مانند ⁦Next.js⁩ امکان بازتولید صفحات استاتیک را نیز فراهم می‌کند.

‏انتخاب معماری باید بر اساس ⁦Core Web Vitals⁩، ⁦TTFB⁩، ⁦LCP⁩، ⁦INP⁩، ⁦Data Freshness⁩، هزینه سرور و الزامات ⁦SEO⁩ انجام شود. ⁦SSR⁩ و ⁦SSG⁩ قابلیت ⁦Crawl⁩ کردن محتوا را بهبود می‌دهند، اما تضمین‌کننده رتبه بهتر ⁦SEO⁩ نیستند.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Hydration⁩، ⁦ISR⁩، ⁦CDN⁩، ⁦SEO⁩، ⁦TTFB⁩، ⁦Core Web Vitals⁩، ⁦Hybrid Rendering⁩

---

## ‏سؤال ۲۸: در پروژه‌های مبتنی بر ⁦React⁩، چگونه می‌توان با استفاده از ⁦HTTP/2⁩ و ⁦Server Push⁩ سرعت بارگذاری را افزایش داد؟

### ‏پاسخ پیشنهادی آزمون:

‏⁦HTTP/2⁩ با استفاده از ⁦Binary Framing⁩، ⁦Multiplexing⁩ و ⁦Header Compression⁩ باعث کاهش ⁦Network Overhead⁩ و بهبود انتقال هم‌زمان منابع می‌شود.

#### ‏مهم‌ترین مزایای ⁦HTTP/2⁩ عبارت‌اند از:

- ‏⁦Multiplexing⁩: انتقال چندین درخواست و پاسخ هم‌زمان روی یک اتصال.
- ‏⁦HPACK⁩: فشرده‌سازی ⁦Header⁩‌های ⁦HTTP⁩.
- ‏⁦Connection Reuse⁩: کاهش نیاز به ایجاد اتصال‌های متعدد.
- ‏⁦Stream Prioritization⁩: امکان اولویت‌بندی جریان‌های داده، در صورت پشتیبانی زیرساخت.

‏⁦Server Push⁩ در طراحی اولیه ⁦HTTP/2⁩ به سرور اجازه می‌داد منابع ضروری مانند ⁦CSS⁩ و ⁦JavaScript⁩ را قبل از درخواست صریح مرورگر ارسال کند تا تعداد رفت‌وبرگشت‌های شبکه کاهش پیدا کند.

‏نکته بسیار مهم در سطح ⁦Expert⁩: پشتیبانی ⁦Server Push⁩ در مرورگر‌هایی مانند ⁦Chrome⁩ حذف یا غیرفعال شده است؛ زیرا در عمل می‌توانست باعث دانلود غیرضروری منابع موجود در ⁦Cache⁩ و حتی کاهش ⁦Performance⁩ شود. بنابراین در معماری مدرن استفاده از ⁦HTTP/2⁩ همراه با ⁦Preload⁩ و ⁦103 Early Hints⁩ توصیه می‌شود.

</div>

<div dir="ltr" align="left">

```http
HTTP/1.1 103 Early Hints
Link: </main.css>; rel=preload; as=style
```

</div>

<div dir="rtl" align="right">

‏برای پروژه ⁦React⁩ می‌توان ⁦HTTP/2⁩ را روی ⁦Web Server⁩ یا ⁦CDN⁩ فعال کرد و همراه با ⁦Code Splitting⁩، ⁦Brotli Compression⁩، ⁦Cache-Control⁩ و بهینه‌سازی ⁦Critical Assets⁩ به کاهش زمان بارگذاری رسید.

‏⁦HTTP/2⁩ مشکل ⁦Head-of-Line Blocking⁩ در سطح ⁦TCP⁩ را کاملاً برطرف نمی‌کند و ⁦HTTP/3⁩ با استفاده از ⁦QUIC⁩ در این زمینه مزایای بیشتری دارد.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Multiplexing⁩، ⁦HPACK⁩، ⁦Binary Framing⁩، ⁦Server Push⁩، ⁦Early Hints⁩، ⁦Preload⁩، ⁦QUIC⁩

---

## ‏سؤال ۲۹: در چه شرایطی استفاده از ⁦WebSocket⁩ نسبت به ⁦HTTP⁩ برای ارتباط بلادرنگ در برنامه‌های ⁦React⁩ توصیه می‌شود؟

### ‏پاسخ پیشنهادی آزمون:

‏⁦WebSocket⁩ پروتکلی برای ایجاد ارتباط پایدار، بلادرنگ و دوطرفه یا ⁦Full-Duplex⁩ بین ⁦Client⁩ و ⁦Server⁩ است.

‏در ⁦HTTP⁩ معمولی ارتباط عموماً به‌شکل ⁦Request-Response⁩ انجام می‌شود، اما ⁦WebSocket⁩ به ⁦Client⁩ و ⁦Server⁩ اجازه می‌دهد پس از برقراری اتصال، به‌صورت مستقل برای یکدیگر پیام ارسال کنند.

**‏ارتباط ⁦HTTP Request⁩ / ⁦Response⁩**

</div>

<div dir="ltr" align="left">

```text
Client                      Server
       ── Request ────────→
       ←─ Response ────────
       ── Request ────────→
       ←─ Response ────────
```

</div>

<div dir="rtl" align="right">

‏⁦Full-Duplex⁩ – ⁦WebSocket⁩

**‏⁦WebSocket⁩: ارسال مستقل پیام در هر دو جهت روی یک اتصال پایدار**

</div>

<div dir="ltr" align="left">

```text
Client                      Server
       ──── Handshake ────→
       ──────────────────→
       ←──────────────────
       ←──────────────────
       ──────────────────→
```

</div>

<div dir="rtl" align="right">

#### ‏⁦WebSocket⁩ برای موارد زیر مناسب است:

- ‏پیام‌رسان‌ها و ⁦Chat Application⁩.
- ‏اعلان‌های لحظه‌ای دوطرفه.
- ‏سامانه‌های معاملاتی و داشبورد‌های ⁦Real-time⁩.
- ‏بازی‌های آنلاین.
- ‏⁦Collaborative Editing⁩.
- ‏ردیابی وضعیت سفارش یا موقعیت لحظه‌ای.

‏در ⁦React⁩ می‌توان اتصال را در یک ⁦Custom Hook⁩، ⁦Service⁩ یا ⁦Context⁩ مدیریت کرد و هنگام ⁦Unmount⁩ آن را بست.

#### ‏نکات مهم در محیط ⁦Production⁩:

- ‏⁦Reconnection⁩ با ⁦Exponential Backoff⁩ و ⁦Jitter⁩.
- ‏⁦Heartbeat⁩ برای تشخیص قطع اتصال.
- ‏⁦Authentication⁩، ⁦Authorization⁩ و بررسی ⁦Origin⁩.
- ‏استفاده از ⁦WSS⁩ برای ارتباط رمزنگاری‌شده.
- ‏کنترل نرخ پیام و ⁦Queue Management⁩.
- ‏مدیریت ⁦Resubscription⁩ و بازیابی داده پس از قطع اتصال.

‏⁦WebSocket⁩ برای ⁦CRUD⁩ معمولی یا درخواست‌های کم‌تعداد ضروری نیست. در ارتباط یک‌طرفه از ⁦Server⁩ به ⁦Client⁩، استفاده از ⁦SSE⁩ نیز می‌تواند ساده‌تر باشد.

‏⁦WebSocket⁩ استاندارد مرورگر مکانیزم داخلی ⁦Backpressure⁩ ندارد؛ بنابراین پیام‌های پرتعداد باید به‌درستی مدیریت شوند.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Full-Duplex⁩، ⁦Persistent Connection⁩، ⁦Real-time⁩، ⁦Reconnection⁩، ⁦Heartbeat⁩، ⁦SSE⁩، ⁦Backpressure⁩

---

# ‏بخش سوم: ⁦React Ecosystem⁩

---

## ‏سؤال ۳۰: در پروژه‌های بزرگ ⁦React⁩ چگونه می‌توان با استفاده از ابزار‌های ⁦Ecosystem⁩ مانند ⁦Storybook⁩ و ⁦Bit⁩ کامپوننت‌ها را مدیریت و توسعه داد؟

### ‏پاسخ پیشنهادی آزمون:

‏در پروژه‌های بزرگ ⁦React⁩، ایجاد ⁦Component-driven Development⁩ و ⁦Design System⁩ مشترک موجب افزایش ⁦Reusability⁩، ⁦Consistency⁩، ⁦Testability⁩ و همکاری بین تیم‌ها می‌شود.

‏⁦Storybook⁩ محیطی مستقل از ⁦Application⁩ برای توسعه، مستندسازی و تست کامپوننت‌ها فراهم می‌کند.

#### ‏قابلیت‌های ⁦Storybook⁩:

- ‏توسعه کامپوننت در ⁦Isolation⁩.
- ‏تعریف ⁦Story⁩ برای وضعیت‌های مختلف مانند ⁦Loading⁩، ⁦Error⁩، ⁦Disabled⁩ و ⁦Success⁩.
- ‏مستندسازی ⁦Props⁩ و ⁦Component API⁩.
- ‏تست ⁦Interaction⁩ و ⁦Accessibility⁩.
- ‏⁦Visual Regression Testing⁩ با ابزار‌های مکمل.
- ‏تسهیل همکاری تیم ⁦Design⁩ و ⁦Development⁩.

‏⁦Bit⁩ برای مدیریت کامپوننت‌ها به‌عنوان واحد‌های مستقل، استفاده مجدد میان پروژه‌ها و مدیریت ⁦Dependency⁩ و ⁦Versioning⁩ آن‌ها کاربرد دارد.

#### ‏قابلیت‌های ⁦Bit⁩:

- ‏⁦Independent Component Versioning⁩.
- ‏مدیریت وابستگی کامپوننت‌ها.
- ‏انتشار و اشتراک‌گذاری کامپوننت‌ها بین پروژه‌ها.
- ‏ایجاد ⁦Build⁩ و ⁦Test Environment⁩.
- ‏کاهش ⁦Code Duplication⁩.

**‏⁦Design System⁩ مشترک و ابزار‌های مدیریت کامپوننت**

</div>

<div dir="ltr" align="left">

```text
         Shared Design System
       Design Tokens + React Components
                  ↓
     Bit                         Storybook
     Versioning / Distribution   Development / Docs / Tests
                  ↓
  Application A  |  Application B  |  Application C
```

</div>

<div dir="rtl" align="right">

‏بهتر است ⁦Design Token⁩‌ها، استاندارد ⁦Accessibility⁩، ⁦Semantic Versioning⁩ و ⁦CI/CD⁩ برای تست و انتشار کامپوننت‌ها تعریف شوند.

‏در این معماری، ⁦Storybook⁩ عمدتاً برای توسعه، مستندسازی و تست و ⁦Bit⁩ برای مدیریت چرخه حیات، وابستگی‌ها و توزیع کامپوننت‌ها استفاده می‌شود.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Design System⁩، ⁦Component-driven Development⁩، ⁦Component Isolation⁩، ⁦Visual Regression⁩، ⁦Versioning⁩، ⁦Reusability⁩

---

## ‏سؤال ۳۱: در چه شرایطی استفاده از ⁦Monorepo⁩ نسبت به ⁦Multi-repo⁩ در پروژه‌های ⁦React⁩ توصیه می‌شود و چه مزایا و معایبی دارد؟

### ‏پاسخ پیشنهادی آزمون:

‏⁦Monorepo⁩ معماری مدیریت ⁦Source Code⁩ است که در آن چند ⁦Application⁩، ⁦Library⁩ و ⁦Package⁩ مرتبط در یک ⁦Repository⁩ نگهداری می‌شوند.

‏در ⁦Multi-repo⁩ هر پروژه یا ⁦Package⁩ معمولاً ⁦Repository⁩ مستقلی دارد.

**‏مقایسه ⁦Monorepo⁩ و ⁦Multi-repo⁩**

</div>

<div dir="ltr" align="left">

```text
Monorepo                    Multi-repo
Repository                  App A repository
├── App A                   App B repository
├── App B                   UI Library repository
├── UI Library              Shared Utils repository
└── Shared Utils
```

</div>

<div dir="rtl" align="right">

#### ‏⁦Monorepo⁩ در شرایط زیر توصیه می‌شود:

- ‏چند ⁦Application⁩ دارای کد و کامپوننت‌های مشترک باشند.
- ‏تیم‌ها نیاز به هماهنگی و ⁦Refactoring⁩ هم‌زمان داشته باشند.
- ‏⁦Design System⁩ و استاندارد‌های فنی مشترک وجود داشته باشد.
- ‏تغییرات بین چند ⁦Package⁩ نیازمند ⁦Atomic Commit⁩ باشند.

#### ‏مزایا:

- ‏کاهش ⁦Code Duplication⁩.
- ‏اشتراک‌گذاری ساده ⁦Library⁩‌ها.
- ‏هماهنگی ⁦Dependency⁩‌ها و ⁦Tooling⁩.
- ‏⁦Refactoring⁩ یکپارچه.
- ‏استانداردسازی ⁦Build⁩، ⁦Test⁩ و ⁦Lint⁩.
- ‏افزایش هماهنگی تیم‌ها.

#### ‏معایب:

- ‏پیچیدگی ⁦CI/CD⁩ در مقیاس بالا.
- ‏احتمال افزایش زمان ⁦Build⁩ بدون ⁦Caching⁩ مناسب.
- ‏چالش کنترل دسترسی در سطح پروژه.
- ‏افزایش اندازه ⁦Repository⁩.
- ‏احتمال ایجاد وابستگی‌های غیرمجاز میان ⁦Package⁩‌ها.

‏برای رفع این مشکلات می‌توان از ⁦Nx⁩، ⁦Turborepo⁩ و ابزار‌های ⁦Workspace⁩ مانند ⁦pnpm⁩ استفاده کرد و با ⁦Dependency Graph⁩، ⁦Affected Build⁩، ⁦Remote Caching⁩ و ⁦Module Boundary Rules⁩ عملکرد و معماری را کنترل کرد.

‏⁦Multi-repo⁩ زمانی مناسب‌تر است که پروژه‌ها مالکیت، چرخه انتشار یا سیاست‌های دسترسی کاملاً مستقل داشته باشند.

‏نکته: ⁦Monorepo⁩ به‌معنی ⁦Monolithic Application⁩ یا ⁦Deployment⁩ یکپارچه نیست و پروژه‌های درون آن می‌توانند مستقل ⁦Deploy⁩ شوند.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Monorepo⁩، ⁦Atomic Commit⁩، ⁦Shared Libraries⁩، ⁦Dependency Graph⁩، ⁦Affected Build⁩، ⁦Remote Caching⁩، ⁦Independent Deployment⁩

---

## ‏سؤال ۳۲: در معماری پروژه‌های ⁦React⁩ چگونه می‌توان با استفاده از ابزار‌هایی مانند ⁦Lerna⁩ یا ⁦Nx⁩ مدیریت بسته‌های چندگانه را بهینه کرد؟

### ‏پاسخ پیشنهادی آزمون:

‏در پروژه‌های بزرگ ⁦React⁩ که شامل چند ⁦Application⁩ و ⁦Package⁩ مشترک هستند، ابزار‌هایی مانند ⁦Lerna⁩ و ⁦Nx⁩ برای مدیریت ⁦Monorepo⁩، وابستگی‌ها، ⁦Build⁩، ⁦Test⁩ و ⁦Versioning⁩ استفاده می‌شوند.

‏⁦Lerna⁩ عمدتاً برای مدیریت مجموعه ⁦Package⁩‌ها، اجرای ⁦Task⁩‌ها، ⁦Versioning⁩ و انتشار ⁦Package⁩‌ها کاربرد دارد.

- ‏⁦Fixed⁩ یا ⁦Independent Versioning⁩.
- ‏انتشار ⁦Package⁩‌ها در ⁦Registry⁩.
- ‏اجرای ⁦Script⁩‌ها روی چند ⁦Package⁩.
- ‏مدیریت فرایند ⁦Release⁩.

#### ‏⁦Nx⁩ علاوه بر مدیریت ⁦Task⁩‌ها، قابلیت‌های پیشرفته‌ای برای معماری ⁦Monorepo⁩ و ⁦Performance⁩ فراهم می‌کند:

- ‏⁦Project Graph⁩ و ⁦Dependency Graph⁩.
- ‏⁦Task Orchestration⁩.
- ‏⁦Affected Commands⁩.
- ‏⁦Local⁩ و ⁦Remote Caching⁩.
- ‏⁦Parallel Execution⁩.
- ‏⁦Generators⁩ و ⁦Module Boundary Enforcement⁩.

#### ‏نمونه ساختار پروژه:

</div>

<div dir="ltr" align="left">

```text
apps/
  admin/
  customer/

libs/
  ui/
  auth/
  utils/
```

</div>

<div dir="rtl" align="right">

‏برای مثال اگر فقط کتابخانه ⁦ui⁩ تغییر کند، ⁦Nx⁩ می‌تواند پروژه‌های وابسته به آن را شناسایی کرده و صرفاً ⁦Task⁩‌های تحت تأثیر را اجرا کند.

</div>

<div dir="ltr" align="left">

```bash
npx nx affected -t lint test build
```

</div>

<div dir="rtl" align="right">

‏این روش باعث کاهش زمان ⁦CI/CD⁩، جلوگیری از ⁦Build⁩‌های غیرضروری و افزایش سرعت توسعه می‌شود.

‏در معماری مدرن، مدیریت نصب و ⁦Link⁩ کردن وابستگی‌های ⁦Package⁩‌ها معمولاً توسط ⁦npm⁩، ⁦Yarn⁩ یا ⁦pnpm Workspaces⁩ انجام می‌شود و ⁦Lerna⁩ مدرن نیز از ⁦Nx⁩ برای اجرای بهینه ⁦Task⁩‌ها بهره می‌برد.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Task Orchestration⁩، ⁦Affected Projects⁩، ⁦Remote Cache⁩، ⁦Independent Versioning⁩، ⁦Workspaces⁩، ⁦Dependency Graph⁩

---

## ‏سؤال ۳۳: در پروژه‌های ⁦React⁩ چگونه می‌توان با استفاده از ابزار‌های مدیریت نسخه مانند ⁦semantic-release⁩ انتشار خودکار و کنترل‌شده را پیاده‌سازی کرد؟

### ‏پاسخ پیشنهادی آزمون:

‏⁦semantic-release⁩ ابزاری برای خودکارسازی فرایند ⁦Release⁩ بر اساس ⁦Git Commit History⁩ و ⁦Semantic Versioning⁩ است.

#### ‏در ⁦Semantic Versioning⁩ یا ⁦SemVer⁩ شماره نسخه از سه بخش تشکیل شده است:

**‏نمونه ⁦Semantic Versioning⁩**

</div>

<div dir="ltr" align="left">

```text
MAJOR . MINOR . PATCH
  2   .   4   .   1

MAJOR: Breaking Change
MINOR: New Feature
PATCH: Bug Fix
```

</div>

<div dir="rtl" align="right">

#### ‏با استفاده از ⁦Conventional Commits⁩ تغییرات پروژه قابل تحلیل می‌شوند:

| ‏نوع ⁦Commit⁩ | ‏تغییر نسخه | ‏مثال |
| ---: | ---: | ---: |
| ‏⁦fix⁩ | ‏⁦Patch⁩ | ‏رفع باگ |
| ‏⁦feat⁩ | ‏⁦Minor⁩ | ‏قابلیت جدید سازگار |
| ‏⁦BREAKING CHANGE⁩ | ‏⁦Major⁩ | ‏تغییر ناسازگار ⁦API⁩ |

#### ‏فرایند پیاده‌سازی:

1. ‏تعریف استاندارد ⁦Conventional Commits⁩.
2. ‏استفاده از ⁦Commitlint⁩ برای اعتبارسنجی ⁦Commit⁩‌ها.
3. ‏پیکربندی ⁦semantic-release⁩ و ⁦Release Branch⁩‌ها.
4. ‏اجرای ⁦Lint⁩، ⁦Unit Test⁩، ⁦Integration Test⁩ و ⁦Build⁩ در ⁦CI/CD⁩.
5. ‏اجرای ⁦semantic-release⁩ پس از موفقیت تمام تست‌ها.
6. ‏تحلیل ⁦Commit⁩‌ها و تعیین نسخه جدید.
7. ‏تولید ⁦Release Notes⁩ و ⁦Git Tag⁩.
8. ‏انتشار ⁦Package⁩ یا ⁦Release⁩ با ⁦Plugin⁩‌های مناسب.

**‏چرخه انتشار خودکار**

</div>

<div dir="ltr" align="left">

```text
Merge Pull Request
        ↓
Lint / Test / Build
        ↓
Analyze Commits
        ↓
Calculate Version
        ↓
Generate Release Notes
        ↓
Tag & Publish
```

</div>

<div dir="rtl" align="right">

‏برای انتشار کنترل‌شده باید ⁦Branch Protection⁩، مدیریت ⁦CI Secrets⁩، محدود کردن دسترسی انتشار و در صورت نیاز ⁦Pre-release Channel⁩‌ها مانند ⁦beta⁩ یا ⁦next⁩ در نظر گرفته شوند.

‏همچنین برای آزمایش پیکربندی می‌توان از ⁦Dry Run⁩ استفاده کرد. تولید فایل ⁦CHANGELOG⁩ در صورت نیاز با ⁦Plugin⁩ مربوطه انجام می‌شود.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Semantic Versioning⁩، ⁦Conventional Commits⁩، ⁦Release Automation⁩، ⁦CI/CD⁩، ⁦Git Tag⁩، ⁦Release Notes⁩، ⁦Pre-release⁩

---

## ‏سؤال ۳۴: در چه شرایطی استفاده از ⁦Micro-Frontend⁩‌ها در پروژه‌های ⁦React⁩ توصیه می‌شود و چه چالش‌هایی دارد؟

### ‏پاسخ پیشنهادی آزمون:

‏⁦Micro-Frontend⁩ یک الگوی معماری است که در آن ⁦Frontend⁩ بزرگ به بخش‌های کوچک‌تر، مستقل و مبتنی بر ⁦Business Domain⁩ تقسیم می‌شود. هر بخش می‌تواند توسط تیمی مستقل توسعه، تست، ⁦Build⁩ و ⁦Deploy⁩ شود.

#### ‏این معماری زمانی توصیه می‌شود که:

- ‏پروژه در مقیاس ⁦Enterprise⁩ باشد.
- ‏چند تیم مستقل روی ⁦Business Domain⁩‌های مختلف کار کنند.
- ‏بخش‌های سیستم چرخه توسعه و انتشار متفاوت داشته باشند.
- ‏نیاز به ⁦Independent Deployment⁩ وجود داشته باشد.
- ‏⁦Monolithic Frontend⁩ موجب افزایش ⁦Coupling⁩ و کاهش سرعت توسعه شده باشد.
- ‏مهاجرت تدریجی از سیستم قدیمی به معماری جدید مورد نیاز باشد.

**‏ساختار معماری ⁦Micro-Frontend⁩**

</div>

<div dir="ltr" align="left">

```text
           Application Shell / Host
        Routing · Authentication · Layout
                      ↓
Orders (Team A)   Payment (Team B)   Products (Team C)
Independent Deploy  Independent Deploy  Independent Deploy
                      ↓
        Shared Design System & Contracts
```

</div>

<div dir="rtl" align="right">

#### ‏مزایا:

- ‏استقلال تیم‌ها و افزایش سرعت توسعه.
- ‏⁦Independent Build⁩ و ⁦Deployment⁩.
- ‏کاهش ⁦Coupling⁩ میان ⁦Business Domain⁩‌ها.
- ‏مقیاس‌پذیری فرآیند توسعه.
- ‏امکان مهاجرت تدریجی.
- ‏محدود کردن دامنه تأثیر خطا با ⁦Isolation⁩ مناسب.

#### ‏روش‌های پیاده‌سازی:

- ‏⁦Module Federation⁩.
- ‏⁦single-spa⁩.
- ‏⁦Build-time Integration⁩.
- ‏⁦Runtime Composition⁩.
- ‏⁦Route-based Composition⁩.

#### ‏چالش‌های اصلی:

- ‏مدیریت ⁦Authentication⁩ و ⁦Authorization⁩ مشترک.
- ‏هماهنگی ⁦Routing⁩ و ⁦Navigation⁩.
- ‏مدیریت ⁦Shared State⁩ و ارتباط بین ⁦Micro-Frontend⁩‌ها.
- ‏جلوگیری از ⁦Dependency Duplication⁩، خصوصاً ⁦React⁩.
- ‏حفظ ⁦UI/UX⁩ و ⁦Design System⁩ یکپارچه.
- ‏⁦Version Compatibility⁩.
- ‏پیچیدگی ⁦Integration Testing⁩ و ⁦E2E Testing⁩.
- ‏مدیریت ⁦CI/CD⁩، ⁦Observability⁩ و ⁦Error Handling⁩.
- ‏احتمال افزایش ⁦Bundle Size⁩ و افت ⁦Performance⁩.

‏برای کاهش این مشکلات باید ⁦Interface Contract⁩‌های مشخص، ⁦Shared Design System⁩، محدودیت وابستگی‌ها، ⁦Event-based Communication⁩ در موارد مناسب و مدیریت ⁦Shared Dependencies⁩ تعریف شوند.

‏در ⁦Module Federation⁩ برای مواردی مثل ⁦React⁩ و ⁦React DOM⁩ می‌توان پیکربندی ⁦Singleton⁩ را در نظر گرفت تا از بارگذاری نسخه‌های ناسازگار جلوگیری شود.

‏⁦Micro-Frontend⁩ برای پروژه‌های کوچک یا تیم‌های محدود لزوماً مناسب نیست؛ زیرا پیچیدگی زیرساختی و عملیاتی آن ممکن است بیشتر از مزایای آن باشد.

**‏کلیدواژه‌های نمره‌آور:** ‏⁦Domain-driven Architecture⁩، ⁦Independent Deployment⁩، ⁦Module Federation⁩، ⁦Runtime Composition⁩، ⁦Shared Dependencies⁩، ⁦Loose Coupling⁩، ⁦Design System⁩

</div>

