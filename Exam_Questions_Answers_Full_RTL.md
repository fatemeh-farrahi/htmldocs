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
