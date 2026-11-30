from fields import *
use_repo("tw-thawq")
KEYS = {"thawq-quiz": "20bfc4a1-b40d-5ec1-a801-ee29b036b45f", "thawq-box": "13fa4ee9-e242-5028-903e-733dd652b018",
        "thawq-budget": "ae604775-a1c4-55fb-a70f-96d28d2e5c1c", "thawq-shipping": "80989276-8edf-514d-8529-b4cf488a2fcc"}
STEPS = [("1", "السؤال الأول"), ("2", "السؤال الثاني"), ("3", "السؤال الثالث")]
PRICE = [("any", "بدون تأثير على السعر"), ("low", "يفضّل الأقل سعراً"), ("mid", "يفضّل السعر المتوسط"), ("high", "يفضّل الأعلى قيمة")]
SORT = [("any", "بدون تأثير على الترتيب"), ("rating", "الأعلى تقييماً"), ("sales", "الأكثر مبيعاً"), ("offer", "عليه خصم")]
def O(step, icon, label, price="any", sort="any"): return {"step": OPTV(STEPS, step), "icon": ICONV(icon), "label": label, "price": OPTV(PRICE, price), "sort": OPTV(SORT, sort)}
OPTS = [O("1", "user", "لنفسي"), O("1", "gift", "هدية لشخص غالي", sort="rating"), O("1", "heart", "لمناسبة خاصة", price="high"),
        O("2", "sparkle", "فخم ومميز", price="high"), O("2", "leaf", "بسيط وعملي", price="mid"), O("2", "star", "الأكثر طلباً", sort="sales"),
        O("3", "wallet", "اقتصادي", price="low"), O("3", "tag", "يهمني العرض", sort="offer"), O("3", "medal", "الجودة أولاً", sort="rating")]
quiz = dict(title="ذوق · مساعد الاختيار", icon="sicon-magic-wand", name="thawq-quiz", fields=HEAD("مساعد الاختيار", "محتار؟ نختار معك في 3 خطوات", "جاوب على 3 أسئلة سريعة ونرشّح لك الأنسب من منتجاتنا") + [
    T("q1", "السؤال الأول", "لمين تتسوّق اليوم؟", mx=80), T("q2", "السؤال الثاني", "وش الطابع اللي يعجبك؟", mx=80), T("q3", "السؤال الثالث", "وش أهم شيء عندك؟", mx=80),
    COLL("options", "الخيارات (كل خيار يتبع سؤالاً ويؤثر على الترشيح)", [RADIO("step", "يتبع أي سؤال", STEPS), ICON("icon", "الأيقونة", "check"), T("label", "نص الخيار", "خيار جديد", mx=40),
         RADIO("price", "تأثيره على السعر", PRICE), RADIO("sort", "تأثيره على الترتيب", SORT), PROD("products", "منتجات يرشّحها هذا الخيار (اختياري)", mx=6)], OPTS, mx=15, item="خيار"),
    RADIO("auto_source", "🤖 مصدر المنتجات عند عدم ربط منتجات بالخيارات", SOURCES), NUM("results", "عدد النتائج", 4, 1, 8),
    SW("show_match", "إظهار نسبة التطابق على كل منتج", True), SW("show_why", "إظهار سبب الترشيح", True), T("result_title", "عنوان النتائج", "اخترنا لك هذي", mx=60),
    T("restart", "نص زر البدء من جديد", "ابدأ من جديد", mx=30)] + DESIGN(theme="midnight", align="center"))
box = dict(title="ذوق · صمّم صندوقك", icon="sicon-gift", name="thawq-box", fields=HEAD("صمّم صندوقك", "اختر قطعك ونجهّز لك الصندوق", "اختر العدد اللي يناسبك من المنتجات ونجهّزها لك في صندوق واحد") + SRC("best_selling", 8, 24) + [
    NUM("size", "عدد القطع في الصندوق", 3, 2, 8), T("reward", "مكافأة اكتمال الصندوق", "مثال: اكتب مكافأة الصندوق هنا", mx=60),
    T("coupon", "كود الخصم من كوبونات سلة (اختياري، يطبّق تلقائياً)", ml=False, mx=30, ph="BOX10"), SW("gift_note", "خانة بطاقة إهداء مع الصندوق", True),
    T("note_placeholder", "نص خانة الإهداء", "اكتب رسالة الإهداء (اختياري)", mx=60), T("button", "نص زر الإضافة", "أضف الصندوق للسلة", mx=30),
    RADIO("box_style", "شكل الصندوق", [("kraft", "كرافت طبيعي"), ("luxury", "فاخر داكن"), ("pastel", "ناعم")])] + DESIGN(theme="ivory"))
BANDS = [{"label": "أقل من 100", "min": 0, "max": 100}, {"label": "100 – 250", "min": 100, "max": 250}, {"label": "250 – 500", "min": 250, "max": 500}, {"label": "أكثر من 500", "min": 500, "max": 0}]
budget = dict(title="ذوق · حسب ميزانيتك", icon="sicon-wallet", name="thawq-budget", fields=HEAD("حسب ميزانيتك", "تسوّق على قد ميزانيتك", "اختر الميزانية ونعرض لك أفضل المنتجات ضمنها") + SRC("best_selling", 8, 30)[:3] + [
    RADIO("mode", "طريقة اختيار الميزانية", [("chips", "أزرار فئات سعرية"), ("slider", "شريط سحب للمبلغ")]),
    COLL("bands", "الفئات السعرية (أقصى 0 = بلا حد أعلى)", [T("label", "اسم الفئة", "فئة جديدة", mx=30), INT("min", "من (ر.س)", 0), INT("max", "إلى (ر.س)", 0)], BANDS, mx=6, item="فئة"),
    NUM("slider_max", "أقصى مبلغ في شريط السحب", 1000, 100, 10000), RADIO("sort", "ترتيب النتائج", [("best", "الأنسب للميزانية"), ("low", "الأقل سعراً"), ("high", "الأعلى سعراً")]),
    T("empty", "نص عند عدم وجود منتجات", "ما فيه منتجات ضمن هذي الميزانية حالياً، جرّب فئة ثانية", mx=100)] + DESIGN())
ship = dict(title="ذوق · شريط الشحن المجاني", icon="sicon-shipping", name="thawq-shipping", fields=[
    INT("threshold", "مبلغ الشحن المجاني (ر.س)", 200), T("msg", "الرسالة ({gap} = المبلغ المتبقي)", "مثال: باقي لك {gap} وتحصل على شحن مجاني", mx=80),
    T("done", "رسالة عند الوصول", "مثال: مبروك! وصلت لمبلغ الشحن المجاني", mx=80), T("empty", "رسالة والسلة فاضية", "مثال: الشحن مجاني للطلبات فوق {amount} (عدّل المبلغ من الإعدادات)", mx=80),
    ICON("icon", "الأيقونة", "truck"), T("button", "نص الزر", "أكمل التسوّق", mx=30), URL("link", "رابط الزر"),
    RADIO("position", "مكان الشريط", [("inline", "داخل الصفحة"), ("top", "مثبت أعلى الشاشة"), ("bottom", "مثبت أسفل الشاشة")]),
    RADIO("style", "الشكل", [("road", "طريق وشاحنة متحركة"), ("bar", "شريط تقدّم بسيط")]), SW("confetti", "احتفال عند الوصول", True),
    SW("dismiss", "زر إغلاق للزائر", True)] + DESIGN(theme="accent"))
build("tw-thawq", {"ar": "ذوق — عناصر التسوّق الموجّه", "en": "Thawq — Guided Shopping Components"},
      {"ar": "4 عناصر تساعد العميل يختار ويزيد سلته: مساعد اختيار بثلاثة أسئلة يرشّح من منتجاتك مع نسبة التطابق، صمّم صندوقك مع خصم وبطاقة إهداء، تسوّق حسب الميزانية بفئات أو شريط سحب، وشريط شحن مجاني حي يتابع السلة. كل الأيقونات رسومات SVG وكل النصوص قابلة للتعديل.",
       "en": "4 components that guide shoppers and grow the cart: a 3-question product finder with match scores, a build-your-box with discount and gift note, shop-by-budget with chips or a slider, and a live free-shipping bar. All icons are SVG and every text is editable."},
      [quiz, box, budget, ship], repo="tw-thawq", keys=KEYS, tpl="b1304b67-96f7-5e57-8000-7e32742730ab")
