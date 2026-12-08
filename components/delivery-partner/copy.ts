import type { Lang } from "./types";

/**
 * Copy for the shell and the earnings estimate (Flow A), in English and Arabic.
 * NOTE FOR NATIVE REVIEW: the Arabic strings are kept simple on purpose and
 * have not been checked by a native speaker yet. Please review before sharing.
 *
 * Arabic review (editorial pass by a non-native editor; still needs a native,
 * ideally UAE restaurant/F&B, reviewer):
 * - Terminology unified: payout = دفعة (one transfer) / مستحقات (the tab and
 *   "when you get paid"), replacing المدفوعات which reads as "payments made";
 *   commission = العمولة / نسبة العمولة; trade licence = رخصة تجارية;
 *   concept = تصوّر, prototype = النموذج; "Unsolicited" = بمبادرة ذاتية.
 * - Grammar: weekly line rebuilt so no noun has to agree with a variable number
 *   (was ${orders} طلباً); nominative الموظفون after the colon; لا حاجة إلى.
 * - Meaning: weekly line now says "يبقى لك" (what you keep), matching the
 *   English, instead of "يصلك"; "yet" restored (في هذه المرحلة); marketing help
 *   now says it stays 0 unless you pick one; not-counted list matches English.
 * - Fluency: حوالي -> نحو, في الأسبوع -> أسبوعياً, smoother joins.
 * - Keys, code structure and Western digits unchanged.
 * Digits stay Western (0 to 9) in both languages.
 */
export function ui(lang: Lang) {
  const ar = lang === "ar";
  return {
    banner: ar
      ? "تصوّر مقترح لتجربة المستخدم بمبادرة ذاتية · غير تابع لأي منصة توصيل · بيانات تجريبية"
      : "Unsolicited UX concept · Not affiliated with any delivery platform · Sample data",
    brand: ar ? "تصوّر شريك التوصيل" : "Delivery partner concept",
    languageLabel: ar ? "اللغة" : "Language",
    sections: ar ? "الأقسام" : "Sections",
    tabs: {
      estimate: ar ? "التقدير" : "Estimate",
      signup: ar ? "التسجيل" : "Sign up",
      payouts: ar ? "المستحقات" : "Payouts",
      customer: ar ? "واجهة العميل" : "Customer view",
    },
    englishOnly: ar
      ? "هذه الشاشة متاحة بالإنجليزية فقط في هذا النموذج، أما التقدير فمتاح بالعربية."
      : "",
    backToEstimate: ar ? "العودة إلى التقدير" : "Back to the estimate",

    hint: ar
      ? "ابدأ من هنا: قدّر أرباحك، ثم ابدأ التسجيل، ثم انتقل إلى اليوم 20 في المستحقات."
      : "Start here: estimate your earnings, start signup, then jump to Day 20 in Payouts.",
    jumpDay20: ar ? "انتقل إلى اليوم 20" : "Jump to Day 20",
    kicker: ar ? "للمطاعم في دبي" : "For restaurants in Dubai",
    title: ar ? "اعرف أرباحك قبل أن تنضم" : "Know what you'll earn before you join",
    lede: ar
      ? "أربعة أسئلة فقط، ولا حاجة إلى رخصة تجارية أو بريد إلكتروني في هذه المرحلة. سنوضح لك ما يبقى لك من كل 100 درهم من الطلبات، ومتى تصلك أموالك."
      : "Four questions. No trade licence or email needed yet. We'll show what you keep from every AED 100 of orders, and when the money reaches you.",

    yourRestaurant: ar ? "مطعمك" : "Your restaurant",
    area: ar ? "المنطقة" : "Area",
    cuisine: ar ? "نوع المطبخ" : "Cuisine",
    aov: ar ? "متوسط قيمة الطلب" : "Average order value",
    aovHelp: ar ? "ما ينفقه العميل عادةً في الطلب الواحد." : "What a customer usually spends on one order.",
    orders: ar ? "عدد الطلبات المتوقع أسبوعياً" : "Expected orders a week",
    ordersHelp: ar ? "يكفي تقدير تقريبي، ويمكنك تغييره في أي وقت." : "A rough guess is fine. You can change it any time.",
    perWeek: ar ? "أسبوعياً" : "a week",
    marketing: ar ? "تسويق اختياري" : "Optional marketing",
    marketingHelp: ar
      ? "إعلانات تختار شراءها. تبقى القيمة 0 ما لم تختر أحدها."
      : "Ads you choose to buy. Set to 0 unless you pick one.",
    none: ar ? "بدون" : "None",
    areaCuisineNote: ar
      ? "لا تؤثر المنطقة ونوع المطبخ في النسب ضمن هذا التصوّر، وسننقلهما إلى خطوة التسجيل."
      : "Area and cuisine don't change the rates in this concept. We carry them into signup.",

    resultLabel: ar ? "من كل 100 درهم من الطلبات، يبقى لك" : "From every AED 100 of orders, you keep",
    to: ar ? "إلى" : "to",
    about: ar ? "نحو" : "about",
    rangeWhy: ar
      ? "يعود هذا النطاق إلى نطاق نسبة العمولة، ويحدّد عقدك الرقم النهائي."
      : "The range comes from the commission range. Your contract sets the final number.",
    weekly: (orders: string, aov: string, low: string, high: string) =>
      ar
        ? `إذا بلغت طلباتك ${orders} أسبوعياً بمتوسط ${aov} للطلب، يبقى لك من ${low} إلى ${high} أسبوعياً.`
        : `At ${orders} orders a week of ${aov}, that's ${low} to ${high} a week.`,
    beforeCosts: ar
      ? "هذا قبل احتساب تكاليفك الخاصة: الطعام والتغليف والموظفون والإيجار."
      : "That's before your own costs: food, packaging, staff and rent.",
    whereGoes: ar ? "كيف تتوزع كل 100 درهم (عند أعلى نسبة عمولة)" : "Where AED 100 goes (at the higher commission)",
    youKeep: ar ? "يبقى لك" : "You keep",
    commission: ar ? "العمولة" : "Commission",
    paymentFee: ar ? "رسوم الدفع" : "Payment fee",
    vat: ar ? "ضريبة القيمة المضافة" : "VAT",
    marketingShort: ar ? "التسويق" : "Marketing",

    illustrative: ar ? "نسب توضيحية، وليست من عقد حقيقي" : "Illustrative rates, not a real contract",
    assumptions: ar ? "الافتراضات المستخدمة" : "Assumptions used",
    aCommission: ar ? "العمولة على قيمة الطلب" : "Commission on order value",
    aPayment: ar ? "رسوم الدفع بالبطاقة" : "Card payment fee",
    aPaymentValue: (p: string, fixed: string) => (ar ? `${p} + ${fixed} لكل طلب` : `${p} + ${fixed} per order`),
    aVat: ar ? "ضريبة القيمة المضافة على رسوم المنصة" : "VAT on platform charges",
    aMarketing: ar ? "التسويق" : "Marketing",
    aMarketingZero: ar ? "0% (لم تختر أي تسويق)" : "0% (you haven't picked any)",
    aNotIncluded: ar ? "غير محتسب: تكاليف الطعام، والتوصيل الذي تتولاه بنفسك، والخصومات التي تختار تقديمها." : "Not counted: food costs, your own delivery, discounts you choose to run.",
    aSource: ar
      ? "هذه أرقام افتراضية لتوضيح الفكرة، ولم تُؤخذ من أي منصة."
      : "These are placeholder numbers to explain the idea. They are not taken from any platform.",

    payoutTitle: ar ? "متى تصلك مستحقاتك" : "When you get paid",
    payoutLine: ar
      ? "تصلك أول دفعة بعد نحو 45 يوماً من بدء البيع، ثم دفعة كل أسبوعين."
      : "Your first payout arrives about 45 days after you go live, then every 2 weeks.",
    payoutPlan: ar
      ? "خطّط لتغطية تكاليف نحو 6 أسابيع قبل وصول أول دفعة."
      : "Plan to cover about 6 weeks of costs before the first payout.",
    tlLive: ar ? "بدء البيع" : "Go live",
    tlDay: (n: number) => (ar ? `اليوم ${n}` : `Day ${n}`),
    tlFirst: ar ? "أول دفعة" : "First payout",
    tlEvery: ar ? "ثم كل أسبوعين" : "Then every 2 weeks",

    start: ar ? "ابدأ التسجيل" : "Start signup",
    startHelp: ar
      ? "سننقل المنطقة ونوع المطبخ. تتضمن الخطوة الأولى أربعة حقول فقط."
      : "We'll carry over your area and cuisine. Step 1 is four fields.",
    reset: ar ? "إعادة الضبط" : "Reset",
    carried: "Your area and cuisine are filled in from the estimate.",
  };
}

export type Copy = ReturnType<typeof ui>;
