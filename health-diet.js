/* پرهیز غذایی — به زبان دری ساده با نام‌های افغانستانی، سه‌زبانه
   FOODS: کلید → [آیکون، دری، پښتو، English]
   DIETS: هر مرض سه فهرست دارد: avoid (ممنوع)، limit (به‌اندازه و در صورت ضرورت)، eat (توصیه‌شده)
   برای اضافه کردن غذا: اول در FOODS تعریف کنید، بعد کلید آن را در فهرست مرض بنویسید. */
window.FOODS = {
 naan:["🫓","نان تنوری","تنوري ډوډۍ","Naan bread"], naan_jo:["🌾","نان جو","د اوربشو ډوډۍ","Barley bread"], naan_kamel:["🍞","نان گندم کامل (سبوس‌دار)","بشپړه غنمي ډوډۍ (له سبوس سره)","Whole-wheat bread"], naan_khoshk:["🍞","نان خشک","وچه ډوډۍ","Dry bread"],
 rice:["🍚","برنج","وریجې","Rice"], qabuli:["🍛","قابلی پلو","قابلي پلاو","Qabuli palaw"], shola:["🥣","شوله","شوله","Shola (rice and beans)"], jawari:["🌽","جواری","جوار","Corn"], kolcha:["🍪","کلچه","کلچه","Kolcha (cookie)"],
 bolani:["🥟","بولانی","بولاني","Bolani (stuffed flatbread)"], mantu:["🥟","منتو","منتو","Mantu (dumplings)"], ashak:["🥟","آشک","اشک","Aushak (dumplings)"], sambosa:["🥟","سمبوسه","سمبوسه","Sambosa"], pakora:["🍟","پکوره","پکوړه","Pakora"],
 kabab:["🍢","کباب","کباب","Kebab"], qorma:["🍲","قورمه","قورمه","Qorma (meat stew)"], shorba:["🥣","شوربا","شوروا","Shorba (soup)"], aush:["🍜","آش","اش","Aush (noodle soup)"], koofta:["🍲","کوفته","کوفته","Koofta (meatballs)"],
 jalebi:["🍬","جلبی","جلبي","Jalebi"], firni:["🍮","فرنی","فیرني","Firni (milk pudding)"], halwa:["🍮","حلوا","حلوا","Halwa"], bastani:["🍨","بستنی","اېسکریم","Ice cream"], cake:["🍰","کیک","کیک","Cake"], shirini:["🍬","شیرینی","خواږه","Sweets"],
 qand:["🍬","قند (شکر)","بوره","Sugar"], asal:["🍯","عسل","شاتو","Honey"], chai_shirin:["🍵","چای شیرین","خوږ چای","Sweet tea"],
 shir:["🥛","شیر","شیدې","Milk"], mast:["🥣","ماست","ماستۀ","Yogurt"], dogh:["🥤","دوغ","دوغ","Dugh (yogurt drink)"], chaka:["🥣","چکه","چکه (غوړ شوی ماستۀ)","Chaka (strained yogurt)"], panir:["🧀","پنیر","پنیر","Cheese"], qaimaq:["🥛","قیماق","قیماق","Qaimaq (cream)"],
 maska:["🧈","مسکه","مسکه","Butter"], roghan_zard:["🧈","روغن زرد","ژېړ غوړي","Ghee"], roghan_mayeh:["🫗","روغن مایع","مایع غوړي","Liquid oil"], donba:["🧈","دنبه","دنبه","Fat-tail"], qurut:["🥣","قروت","قروت","Qurut (dried yogurt)"],
 gosfand:["🥩","گوشت گوسفند","د پسه غوښه","Mutton / lamb"], gaw:["🥩","گوشت گاو","د غوا غوښه","Beef"], murgh:["🍗","گوشت مرغ","چرګ","Chicken"], mahi:["🐟","ماهی","کب","Fish"], tokhm:["🥚","تخم","هګۍ","Eggs"], zardi_tokhm:["🥚","زردی تخم","د هګۍ ژېړ","Egg yolk"], jigar:["🍖","جگر و دل","جګر او زړه","Liver and organ meat"],
 lobia:["🫘","لوبیا","لوبیا","Beans"], mash:["🫘","ماش","ماش","Mung beans"], nakhod:["🫘","نخود","نخود","Chickpeas"], adas:["🫘","عدس","عدس","Lentils"],
 badam:["🌰","بادام","بادام","Almonds"], pista:["🥜","پسته","پسته","Pistachios"], charmaghz:["🌰","چارمغز","چارمغز","Walnuts"], kishmish:["🍇","کشمش و مویز","کشمش او مویز","Raisins"], anjir:["🍈","انجیر","انځر","Figs"], toot_khoshk:["🫐","توت خشک","وچ توت","Dried mulberries"], alubokhara:["🍑","آلوبخارا","الوبخارا","Dried plums"], khorma:["🌴","خرما","خرما","Dates"],
 kachalu:["🥔","کچالو","کچالو","Potato"], zardak:["🥕","زردک","ګازر","Carrot"], palak:["🥬","پالک","پالک","Spinach (palak)"], shibit:["🌿","شبت","شبت","Dill"], gashniz:["🌿","گشنیز","ګشنیز","Coriander"], nana:["🌿","نعناع","پودینه","Mint"],
 roomi:["🍅","رومی بادنجان","رومي بادنجان","Tomato"], badenjan:["🍆","بادنجان سیاه","تور بادنجان","Eggplant"], kadu:["🎃","کدو","کدو","Pumpkin"], badrang:["🥒","بادرنگ","بادرنګ","Cucumber"], piaz:["🧅","پیاز","پیاز","Onion"], seer:["🧄","سیر","سیر","Garlic"],
 karam:["🥬","کرم","کرم (ګوبی)","Cabbage"], gulpi:["🥦","گلپی","ګلپی","Cauliflower"], shalgham:["🟣","شلغم","شلغم","Turnip"], moli:["⚪","مولی","مولۍ","Radish"], chughondar:["🔴","چغندر","چغندر","Beetroot"], bamya:["🥒","بامیه","بامیه","Okra"], kahu:["🥬","کاهو","کاهو","Lettuce"], salad:["🥗","سلاد","سلاد","Salad"],
 morch:["🌶️","مرچ","مرچ","Chili / pepper"], namak:["🧂","نمک","مالګه","Salt"], achar:["🥫","اچار","اچار","Pickles"], torshi:["🥫","ترشی","ترشي","Sour pickled food"],
 sib:["🍎","سیب","مڼه","Apple"], nak:["🍐","ناک","ناک","Pear"], angur:["🍇","انگور","انګور","Grapes"], tarbooz:["🍉","تربوز","تربوز","Watermelon"], kharbooza:["🍈","خربوزه","خربوزه","Melon"], shaftalu:["🍑","شفتالو","شفتالو","Peach"], zardalu:["🍑","زردآلو","زردالو","Apricot"], alubalu:["🍒","آلوبالو","الوبالو","Sour cherry"],
 anar:["🔴","انار","انار","Pomegranate"], maltah:["🍊","مالته","مالټه","Orange"], limu:["🍋","لیمو","لیمو","Lemon"], narenj:["🍊","نارنج","نارنج","Sour orange"], kela:["🍌","کیله","کیله","Banana"], toot:["🫐","توت تازه","تازه توت","Fresh mulberries"], behi:["🍐","بهی","بهي","Quince"],
 chai_siyah:["🍵","چای تیز","تېز چای","Strong tea"], chai_sabz:["🍵","چای سبز","شین چای","Green tea"], qahwa:["☕","قهوه","قهوه","Coffee"], noshaba:["🥤","نوشابه","نوشابه","Soda"], sharbat:["🧃","شربت","شربت","Sweet drinks"], water:["💧","آب زیاد","ډېرې اوبه","Plenty of water"], ab_jush:["💧","آب جوش‌شده","جوش شوې اوبه","Boiled water"], ors:["💧","محلول ORS","ORS محلول","ORS solution"],
 fast_food:["🍔","غذای آماده","چټک خواړه","Fast food"], chips:["🍟","چپس","چپس","Chips"], konserw:["🥫","غذای کنسروی","کنسرو شوي خواړه","Canned food"], chocolate:["🍫","چاکلیت","چاکلېټ","Chocolate"], biscuit:["🍪","بسکویت","بسکټ","Biscuits"],
 sigar:["🚬","سگرت","سګرټ","Cigarettes"], naswar:["🚬","ناس","ناس","Naswar"], alcohol:["🍺","الکول","الکول","Alcohol"]
};

/* [آیکون، نام، نصیحت، avoid[], limit[], eat[]] */
const Y = (icon, name, tip, avoid, limit, eat) => ({ icon, name, tip, avoid, limit, eat });
const W = (s) => s.trim().split(/\s+/);

window.DIETS = [
Y("🔥","تکلیف معده و زخم معده","غذا را کم‌کم، ۵ تا ۶ بار در روز و ترجیحاً پخته یا آب‌پز بخورید. شب دیر نخورید و بعد از غذا فوراً نخوابید.",
 W("morch achar torshi limu narenj pakora sambosa bolani kabab qorma qabuli jalebi shirini donba roghan_zard chai_siyah qahwa noshaba fast_food chips konserw sigar naswar alcohol"),
 W("naan panir dogh qaimaq lobia nakhod piaz seer roomi gosfand gaw tarbooz kharbooza anar angur shir mantu ashak"),
 W("rice shorba mast kachalu kela kadu tokhm naan_khoshk sib zardak palak murgh mahi adas shola chai_sabz ab_jush firni")),
Y("💓","فشار بلند خون","نمک را کم کنید؛ در یک روز کمتر از یک قاشق چایخوری. سگرت نکشید و روزانه پیاده‌روی کنید.",
 W("namak achar torshi panir chips konserw fast_food pakora sambosa donba roghan_zard maska qaimaq jigar kabab qorma chai_siyah qahwa noshaba sigar naswar alcohol"),
 W("gosfand gaw naan rice qabuli bolani mantu ashak tokhm shir asal qand shirini kolcha aush"),
 W("kela sib palak zardak roomi seer lobia mast mahi maltah kadu badrang gashniz shibit adas mash nakhod anar angur naan_jo naan_kamel roghan_mayeh charmaghz badam kahu salad chai_sabz water")),
Y("🩸","شکر (دیابت)","غذا را در وقت معین و به مقدار کم بخورید. میوه را کم و بعد از غذا بخورید. روزانه پیاده‌روی کنید.",
 W("qand chai_shirin shirini jalebi halwa firni cake bastani noshaba sharbat asal khorma kolcha chocolate biscuit fast_food chips sambosa pakora donba roghan_zard sigar naswar alcohol"),
 W("rice qabuli naan bolani mantu ashak kachalu angur tarbooz kharbooza kela anjir kishmish alubokhara maltah anar shaftalu zardalu toot shola jawari aush gosfand gaw qorma kabab shir badam zardak"),
 W("lobia mash nakhod adas palak badrang kadu karam gulpi kahu salad bamya badenjan piaz seer shibit gashniz nana mahi murgh tokhm dogh mast chaka naan_jo naan_kamel sib nak limu chai_sabz water charmaghz pista")),
Y("🫘","تکلیف گرده","غذای شما را داکتر مطابق مرحله مرض تعیین می‌کند. بدون مشوره داکتر مقدار آب و غذا را تغییر ندهید.",
 W("namak achar torshi konserw chips fast_food pakora sambosa donba roghan_zard jigar qaimaq panir noshaba sharbat qahwa chai_siyah chocolate biscuit alcohol sigar naswar"),
 W("kela roomi kachalu maltah khorma anjir kishmish alubokhara toot_khoshk badam pista charmaghz lobia mash nakhod adas gosfand gaw murgh mahi tokhm shir mast dogh palak"),
 W("sib angur nak badrang kadu karam gulpi kahu salad piaz seer shibit gashniz nana limu behi rice naan naan_khoshk")),
Y("🟡","تکلیف جگر","غذای سبک و کم‌چرب بخورید. از دوای محلی و دوای بدون نسخه دوری کنید.",
 W("alcohol donba roghan_zard maska qaimaq jigar pakora sambosa bolani kabab qorma qabuli jalebi halwa shirini cake noshaba sharbat fast_food chips konserw namak achar morch sigar naswar"),
 W("gosfand gaw tokhm panir shir mantu ashak kolcha naan rice asal qand chai_siyah khorma lobia nakhod"),
 W("palak zardak sib maltah murgh mahi mast dogh kadu adas mash badrang kahu salad karam gulpi chughondar roomi limu anar angur nak behi shorba naan_jo naan_kamel roghan_mayeh water chai_sabz")),
Y("🧈","چربی بلند خون","روغن مایع را کم استعمال کنید و هر روز پیاده‌روی کنید. تحلیل را هر ۶ ماه تکرار کنید.",
 W("donba roghan_zard maska qaimaq zardi_tokhm jigar pakora sambosa bolani kabab qorma qabuli kolcha cake jalebi halwa bastani shirini noshaba fast_food chips konserw sigar naswar alcohol"),
 W("gosfand gaw tokhm panir shir mantu ashak rice naan asal qand badam pista kishmish khorma roghan_mayeh chai_siyah"),
 W("mahi lobia mash nakhod adas naan_jo naan_kamel jawari seer piaz palak zardak sib anar angur nak maltah limu badrang kadu karam gulpi kahu salad roomi mast dogh murgh shorba chai_sabz charmaghz")),
Y("❤️","مرض قلبی","نمک و چربی را کم کنید. سگرت را ترک کنید. هر روز پیاده‌روی سبک داشته باشید.",
 W("namak achar torshi konserw chips fast_food donba roghan_zard maska qaimaq jigar zardi_tokhm pakora sambosa bolani kabab qorma qabuli jalebi shirini noshaba sigar naswar alcohol chai_siyah qahwa"),
 W("gosfand gaw tokhm panir shir rice naan kolcha asal qand badam pista kishmish khorma mantu ashak roghan_mayeh"),
 W("mahi lobia mash nakhod adas naan_jo naan_kamel seer piaz palak zardak sib anar angur nak maltah limu badrang kadu karam gulpi kahu salad roomi mast dogh murgh shorba chai_sabz charmaghz kela water")),
Y("🪨","سنگ گرده","روزانه ۲ تا ۳ لیتر آب بنوشید. نمک را کم کنید.",
 W("namak achar torshi konserw chips fast_food noshaba sharbat chocolate jigar pakora sambosa sigar naswar alcohol chai_siyah qahwa"),
 W("palak chughondar badam pista charmaghz gosfand gaw murgh tokhm mahi shir panir qaimaq anjir kishmish"),
 W("water tarbooz kharbooza badrang limu narenj maltah sib angur nak behi anar dogh mast kahu karam gulpi kadu piaz seer zardak rice naan kela shorba")),
Y("🚽","قبضیت","آب زیاد بنوشید و هر روز پیاده‌روی کنید. به حاجت بی‌توجهی نکنید.",
 W("fast_food chips biscuit cake chocolate jalebi pakora sambosa bolani noshaba konserw sigar naswar donba kolcha shirini"),
 W("rice qabuli naan panir gaw gosfand chai_siyah kachalu kela shir tokhm"),
 W("water naan_jo naan_kamel palak zardak sib nak alubokhara anjir toot_khoshk kishmish lobia mash nakhod adas mast dogh kadu badrang karam gulpi kahu salad bamya badam charmaghz tarbooz kharbooza maltah shaftalu zardalu")),
Y("🥀","کم‌خونی","غذای آهن‌دار را همراه مالته یا رومی بادنجان بخورید تا آهن بهتر جذب شود. بعد از غذا چای ننوشید.",
 W("chai_siyah qahwa noshaba fast_food chips konserw biscuit cake chocolate shirini sigar naswar alcohol pakora sambosa jalebi sharbat"),
 W("shir mast panir dogh qand chai_sabz naan_kamel"),
 W("jigar gosfand gaw murgh mahi tokhm palak adas mash lobia nakhod kishmish toot_khoshk alubokhara khorma anjir anar maltah limu roomi sib chughondar zardak kadu charmaghz badam pista shibit gashniz nana")),
Y("🦶","نقرس","آب زیاد بنوشید و وزن را کم کنید.",
 W("jigar qorma kabab alcohol noshaba sharbat halwa jalebi shirini fast_food chips konserw pakora sambosa donba roghan_zard sigar naswar"),
 W("gosfand gaw murgh mahi lobia mash nakhod adas palak tokhm qaimaq panir asal qand khorma kishmish shir rice naan"),
 W("water mast dogh chaka sib nak alubalu anar maltah limu badrang kadu karam gulpi kahu salad roomi piaz seer zardak naan_jo naan_kamel kachalu chai_sabz")),
Y("⚖️","چاقی","غذا را کم و منظم بخورید. شیرینی و نوشابه را قطع کنید. روزانه ۴۰ دقیقه پیاده‌روی کنید.",
 W("noshaba sharbat qand shirini jalebi halwa firni cake bastani chocolate biscuit fast_food chips pakora sambosa bolani donba roghan_zard maska qaimaq qabuli chai_shirin kolcha konserw alcohol sigar"),
 W("naan rice kachalu mantu ashak aush qorma kabab gosfand gaw tokhm panir shir kishmish khorma anjir angur kela asal badam pista charmaghz roghan_mayeh shola jawari"),
 W("palak badrang kadu karam gulpi kahu salad bamya badenjan roomi zardak chughondar shalgham moli piaz seer shibit gashniz nana lobia mash nakhod adas mast dogh chaka murgh mahi naan_jo naan_kamel sib nak maltah limu anar chai_sabz water shorba")),
Y("🦴","پوکی استخوان","هر روز ۱۵ دقیقه زیر آفتاب باشید و ورزش سبک کنید.",
 W("noshaba sharbat chai_siyah qahwa namak fast_food chips konserw sigar naswar alcohol chocolate biscuit cake jalebi shirini qand pakora sambosa achar"),
 W("gosfand gaw murgh naan_kamel rice asal kolcha qaimaq tokhm"),
 W("shir mast dogh chaka panir qurut mahi palak kahu karam gulpi bamya lobia mash nakhod adas badam charmaghz pista toot_khoshk anjir kishmish maltah limu sib zardalu kadu zardak shibit gashniz")),
Y("💧","اسهال","آب جوش‌شده و محلول ORS (نمک و شکر) زیاد بدهید. اگر مایعات پایین نمی‌رود به شفاخانه بیایید.",
 W("morch achar torshi pakora sambosa bolani kabab qorma qabuli jalebi shirini noshaba sharbat konserw fast_food chips donba roghan_zard shir qaimaq salad kahu badrang tarbooz kharbooza alubokhara anjir qahwa chai_siyah alcohol sigar naswar"),
 W("lobia nakhod mash adas piaz seer naan gosfand gaw palak dogh mast"),
 W("ors ab_jush rice shorba kela kachalu zardak sib naan_khoshk murgh mahi tokhm kadu chai_sabz behi")),
Y("🤰","دوران حاملگی","غذای متنوع و پخته بخورید. شیر را بجوشانید و همه ترکاری و میوه را خوب بشویید.",
 W("alcohol sigar naswar qahwa noshaba sharbat fast_food chips konserw morch achar torshi pakora sambosa jalebi shirini"),
 W("jigar mahi chai_siyah chai_sabz qand asal panir qaimaq donba roghan_zard kolcha naan rice qabuli nakhod lobia piaz seer"),
 W("shir mast dogh chaka qurut palak kahu karam gulpi zardak kadu roomi badrang salad murgh gosfand gaw tokhm adas mash maltah limu sib nak anar angur kishmish anjir toot_khoshk alubokhara badam charmaghz pista naan_jo naan_kamel roghan_mayeh water"))
];

/* ===================== افزوده‌ها: غذاها و نوشیدنی‌های بیشتر، ۵ پرهیز تازه، منابع ===================== */
Object.assign(window.FOODS, {
 haleem:["🥣","حلیم","حلیم","Haleem (wheat and meat porridge)"], kadu_borani:["🎃","کدو بورانی","بورانی کدو","Kadu borani (pumpkin with yogurt)"], badenjan_borani:["🍆","بادنجان بورانی","بادنجان بورانی","Badenjan borani (eggplant with yogurt)"],
 kala_pacha:["🍖","کله‌پاچه","کله پاچه","Kala pacha (head and trotters)"], chapli:["🍢","چپلی کباب","چپلي کباب","Chapli kebab"],
 lobia_sabz:["🫛","لوبیای سبز","شین لوبیا","Green beans"], piazcha:["🧅","پیازچه","شنه پیاز","Spring onion"], sabzi:["🌿","سبزی تازه","تازه سبزي","Fresh herbs"], aluchah:["🍑","آلوچه","الوچه","Plum"], gilas:["🍒","گیلاس","ګیلاس","Cherry"],
 soy:["🫘","سویا","سویا","Soy"], iodized_salt:["🧂","نمک ایودین‌دار","ایودین لرونکې مالګه","Iodized salt"],
 rutf:["🥜","غذای تقویتی آماده (RUTF) مطابق نسخه","د نسخې سره سم چمتو ځواکمن خواړه (RUTF)","Ready-to-use therapeutic food (RUTF), as prescribed"], super_cereal:["🌾","آرد گندم و سویا (غذای تقویتی)","د غنمو او سویا اوړه (ځواکمن خواړه)","Wheat-soya blend (fortified food)"],
 shir_chai:["🍵","شیرچای","شیدې چای","Milk tea"], juice:["🧃","آب میوهٔ تازه","د تازه میوې اوبه","Fresh fruit juice"], juice_pack:["🧃","آب میوهٔ بسته‌بندی (جوس)","بسته بندي شوې د میوې اوبه","Packaged fruit juice"], energy:["🥤","نوشابهٔ انرژی‌زا","انرژي زا نوشابه","Energy drink"], ab_limu:["🍋","آب لیمو","د لیمو اوبه","Lemon water"], milk_raw:["🥛","شیر نجوشانده","نه جوش شوې شیدې","Unboiled milk"]
});
/* آیکون دوم کوچک برای شناخت بهتر غذاهای افغانی */
window.FOOD_SEC = { qabuli:"🥕", bolani:"🥬", mantu:"🍅", ashak:"🌿", shola:"🫘", qurut:"⚪", chaka:"🥛", qorma:"🥩", haleem:"🌾", kadu_borani:"🥣", badenjan_borani:"🥣", shorba:"🥕", aush:"🫘", koofta:"🥩", kala_pacha:"🦴", kolcha:"🥜", jalebi:"🟠", firni:"🥛", naan_jo:"🌾", naan_kamel:"🌾", pakora:"🧅", sambosa:"🥩", rutf:"🥛", super_cereal:"🫘" };
/* نوشیدنی‌ها */
window.DRINKS = ["chai_siyah","chai_sabz","chai_shirin","shir_chai","qahwa","noshaba","sharbat","energy","juice","juice_pack","ab_limu","dogh","shir","milk_raw","water","ab_jush","ors","alcohol"];

/* پنج پرهیز تازه (جمعاً ۲۰) */
window.DIETS.push(
Y("😵","فشار پایین خون","مایعات کافی بنوشید، غذا را منظم بخورید و از جا آهسته برخیزید. نمک را فقط مطابق مشوره داکتر زیاد کنید.",
 W("alcohol sigar naswar noshaba energy sharbat jalebi halwa fast_food chips konserw"),
 W("namak chai_siyah qahwa chai_shirin rice qabuli naan bolani kabab qorma kachalu qand shirini gaw panir maska roghan_zard"),
 W("water ors shorba mast dogh shir tokhm murgh gosfand mahi adas lobia mash nakhod palak kadu zardak chughondar kishmish khorma anjir anar maltah limu sib nak badam pista charmaghz naan_kamel naan_jo juice")),
Y("🎈","نفخ و گاز شکم","غذا را آهسته و کم‌کم بخورید، خوب بجوید و از نوشابه دوری کنید.",
 W("noshaba energy sharbat chips fast_food pakora sambosa bolani kabab qorma qabuli jalebi shirini donba roghan_zard sigar naswar alcohol qahwa chai_siyah konserw morch achar"),
 W("lobia nakhod mash adas karam gulpi piaz seer shir panir qaimaq dogh tarbooz kharbooza angur sib anjir alubokhara naan_kamel naan rice tokhm badenjan roomi"),
 W("water chai_sabz mast chaka nana shibit gashniz zardak kadu kela murgh mahi shorba kachalu naan_khoshk behi zardalu shaftalu kahu ab_jush")),
Y("🦋","کم‌کاری تایرایید","نمک ایودین‌دار استفاده کنید. دوای تایرایید را ناشتا و منظم بخورید و مقدار آن را فقط داکتر تغییر بدهد.",
 W("fast_food chips konserw noshaba energy sharbat pakora sambosa donba roghan_zard alcohol sigar naswar jalebi halwa shirini cake biscuit chocolate"),
 W("soy karam gulpi shalgham moli badam pista charmaghz shir panir qaimaq chai_siyah qahwa naan_kamel rice naan qand asal khorma gosfand gaw"),
 W("iodized_salt mahi tokhm mast dogh chaka murgh adas mash nakhod palak zardak kadu roomi badrang sib nak anar angur maltah limu anjir kishmish toot_khoshk alubokhara kachalu naan_jo water chai_sabz kahu salad piaz seer shibit gashniz nana jawari")),
Y("🍼","کم‌وزنی و سوءتغذیه","طفل یا مادری که شدیداً لاغر است باید در مرکز صحی معاینه و با غذای تقویتی تداوی شود. غذای انرژی‌دار و متنوع، کم‌کم و چندبار در روز بدهید.",
 W("sigar naswar alcohol noshaba energy sharbat chips fast_food konserw biscuit"),
 W("chai_siyah qahwa chai_shirin qand shirini jalebi halwa cake chocolate pakora sambosa bolani donba roghan_zard qaimaq maska achar morch naan rice qabuli kolcha"),
 W("shir mast dogh chaka qurut panir tokhm gosfand gaw murgh mahi jigar lobia mash nakhod adas shola haleem shorba aush firni kachalu kadu zardak palak roomi badam pista charmaghz kishmish khorma anjir toot_khoshk alubokhara anar maltah sib kela naan_kamel naan_jo jawari roghan_mayeh asal rutf super_cereal water ab_jush juice")),
Y("🤱","دوران شیردهی","مادر شیرده غذای بیشتر و متنوع و مایعات زیاد لازم دارد. طفل تا شش ماهگی فقط شیر مادر بخورد و بعد از آن همراه با غذای مناسب تا دو سالگی ادامه یابد.",
 W("alcohol sigar naswar energy noshaba sharbat fast_food chips konserw morch achar torshi pakora sambosa jalebi"),
 W("chai_siyah chai_sabz qahwa qand shirini asal kolcha cake biscuit chocolate maska qaimaq donba roghan_zard piaz seer karam gulpi lobia nakhod mahi jigar"),
 W("shir mast dogh chaka qurut panir tokhm gosfand gaw murgh adas mash palak kahu zardak kadu roomi badrang salad maltah limu sib nak anar angur kishmish anjir toot_khoshk alubokhara khorma badam charmaghz pista naan_jo naan_kamel rice shorba shola roghan_mayeh water ab_jush juice haleem"))
);

/* اضافه کردن غذاها/نوشیدنی‌های تازه به پرهیزهای قبلی (هر کلید فقط در یک فهرست) */
(function(){
 var ADD = {
  0:{avoid:"kala_pacha chapli energy juice_pack",limit:"shir_chai juice haleem",eat:"lobia_sabz"},
  1:{avoid:"kala_pacha chapli energy juice_pack",limit:"shir_chai juice haleem kadu_borani",eat:"lobia_sabz sabzi ab_limu"},
  2:{avoid:"energy juice_pack kala_pacha chapli",limit:"shir_chai juice haleem kadu_borani badenjan_borani",eat:"lobia_sabz sabzi ab_limu piazcha"},
  3:{avoid:"energy juice_pack kala_pacha chapli",limit:"shir_chai juice haleem lobia_sabz",eat:"sabzi piazcha ab_limu"},
  4:{avoid:"energy juice_pack kala_pacha chapli",limit:"shir_chai juice haleem kadu_borani",eat:"lobia_sabz sabzi ab_limu piazcha"},
  5:{avoid:"kala_pacha chapli energy juice_pack",limit:"shir_chai juice haleem",eat:"lobia_sabz sabzi ab_limu piazcha"},
  6:{avoid:"kala_pacha chapli energy juice_pack",limit:"shir_chai juice haleem",eat:"lobia_sabz sabzi ab_limu"},
  7:{avoid:"energy juice_pack kala_pacha",limit:"shir_chai haleem juice",eat:"ab_limu sabzi lobia_sabz"},
  8:{avoid:"energy juice_pack kala_pacha chapli",limit:"shir_chai haleem",eat:"juice lobia_sabz sabzi ab_limu"},
  9:{avoid:"energy juice_pack",limit:"shir_chai chapli",eat:"sabzi lobia_sabz juice ab_limu haleem"},
  10:{avoid:"kala_pacha chapli energy juice_pack",limit:"shir_chai haleem juice",eat:"lobia_sabz sabzi ab_limu"},
  11:{avoid:"energy juice_pack kala_pacha chapli",limit:"shir_chai juice haleem kadu_borani",eat:"lobia_sabz sabzi ab_limu piazcha"},
  12:{avoid:"energy juice_pack kala_pacha",limit:"shir_chai haleem",eat:"sabzi lobia_sabz juice ab_limu"},
  13:{avoid:"energy juice_pack kala_pacha chapli",limit:"shir_chai juice haleem lobia_sabz",eat:"gilas"},
  14:{avoid:"energy juice_pack kala_pacha milk_raw",limit:"shir_chai juice haleem",eat:"sabzi lobia_sabz ab_limu"}
 };
 window.DIETS.forEach(function(d,i){
  var a = ADD[i]; if (!a) return;
  ["avoid","limit","eat"].forEach(function(c){
   (a[c]||"").split(" ").filter(Boolean).forEach(function(k){
    if (d.avoid.indexOf(k)<0 && d.limit.indexOf(k)<0 && d.eat.indexOf(k)<0) d[c].push(k);
   });
  });
 });
})();

/* نام‌های نمایش (دری با معادل انگلیسی) */
(function(){
 var N = ["تکلیف معده (Gastritis / Ulcer)","تکلیف فشار بلند (Hypertension)","تکلیف مرض شکر (Diabetes)","تکلیف گرده (Kidney disease)","تکلیف جگر (Liver disease)","تکلیف چربی خون (High cholesterol)","تکلیف قلب (Heart disease)","تکلیف سنگ گرده (Kidney stones)","تکلیف قبضیت (Constipation)","تکلیف کم‌خونی (Anemia)","تکلیف نقرس (Gout)","تکلیف چاقی (Obesity)","تکلیف پوکی استخوان (Osteoporosis)","تکلیف اسهال (Diarrhea)","دوران حاملگی (Pregnancy)","تکلیف فشار پایین (Low blood pressure)","تکلیف نفخ و گاز شکم (Bloating)","تکلیف کم‌کاری تایرایید (Hypothyroidism)","تکلیف کم‌وزنی و سوءتغذیه (Malnutrition)","دوران شیردهی (Breastfeeding)"];
 window.DIETS.forEach(function(d,i){ d.name = N[i]; });
})();

/* ===================== منابع معتبر ===================== */
window.DIET_SOURCES = {
 W1:{ org:"WHO", orgFa:"سازمان جهانی صحت", orgEn:"World Health Organization", titleFa:"تغذیه سالم", titleEn:"Healthy diet", url:"https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
 W2:{ org:"WHO", orgFa:"سازمان جهانی صحت", orgEn:"World Health Organization", titleFa:"کاهش مصرف نمک (سودیم)", titleEn:"Salt / sodium reduction", url:"https://www.who.int/news-room/fact-sheets/detail/salt-reduction" },
 W3:{ org:"WHO", orgFa:"سازمان جهانی صحت", orgEn:"World Health Organization", titleFa:"فشار بلند خون", titleEn:"Hypertension", url:"https://www.who.int/news-room/fact-sheets/detail/hypertension" },
 W4:{ org:"WHO", orgFa:"سازمان جهانی صحت", orgEn:"World Health Organization", titleFa:"مرض شکر (دیابت)", titleEn:"Diabetes", url:"https://www.who.int/news-room/fact-sheets/detail/diabetes" },
 W5:{ org:"WHO", orgFa:"سازمان جهانی صحت", orgEn:"World Health Organization", titleFa:"چاقی و وزن زیاد", titleEn:"Obesity and overweight", url:"https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight" },
 W6:{ org:"WHO", orgFa:"سازمان جهانی صحت", orgEn:"World Health Organization", titleFa:"کم‌خونی", titleEn:"Anaemia", url:"https://www.who.int/news-room/fact-sheets/detail/anaemia" },
 W7:{ org:"WHO", orgFa:"سازمان جهانی صحت", orgEn:"World Health Organization", titleFa:"اسهال", titleEn:"Diarrhoeal disease", url:"https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease" },
 W8:{ org:"WHO", orgFa:"سازمان جهانی صحت", orgEn:"World Health Organization", titleFa:"سوءتغذیه", titleEn:"Malnutrition", url:"https://www.who.int/news-room/fact-sheets/detail/malnutrition" },
 W9:{ org:"WHO", orgFa:"سازمان جهانی صحت", orgEn:"World Health Organization", titleFa:"تغذیه نوزاد و طفل خُرد", titleEn:"Infant and young child feeding", url:"https://www.who.int/news-room/fact-sheets/detail/infant-and-young-child-feeding" },
 F1:{ org:"WFP", orgFa:"برنامه جهانی غذا", orgEn:"World Food Programme", titleFa:"برنامهٔ تغذیه در افغانستان", titleEn:"WFP in Afghanistan", url:"https://www.wfp.org/countries/Afghanistan" },
 F2:{ org:"WFP", orgFa:"برنامه جهانی غذا", orgEn:"World Food Programme", titleFa:"تحلیل شکاف مواد مغذی در افغانستان", titleEn:"Fill the Nutrient Gap – Afghanistan", url:"https://docs.wfp.org/api/documents/WFP-0000132370/download" },
 N1:{ org:"NIDDK", orgFa:"مؤسسهٔ ملی دیابت و امراض هاضمه و گرده (امریکا)", orgEn:"National Institute of Diabetes and Digestive and Kidney Diseases (NIH, USA)", titleFa:"غذای سالم در مرض مزمن گرده", titleEn:"Healthy eating for adults with chronic kidney disease", url:"https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/healthy-eating-adults-chronic-kidney-disease" }
};
(function(){
 var M = [["W1"],["W1","W2","W3"],["W1","W4"],["N1","W2"],["W1"],["W1"],["W1","W2"],["W1","W2"],["W1"],["W6","W1"],["W1"],["W5","W1"],["W1"],["W7"],["W1","W9"],["W1"],["W1"],["W1","W2"],["W8","F1","F2"],["W9","W1","F1"]];
 window.DIETS.forEach(function(d,i){ d.src = M[i] || ["W1"]; });
})();
