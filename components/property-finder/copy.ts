import type { Budget, ContactAnswer, Lang, Reason, Timing } from "./types";

export function ui(lang: Lang) {
  const ar = lang === "ar";
  return {
    concept: ar
      ? "مفهوم تجربة مستخدم غير مطلوب · غير تابع لـ Property Finder"
      : "Unsolicited UX concept · Not affiliated with Property Finder",
    languageLabel: ar ? "اللغة" : "Language",
    roleLabel: ar ? "وضع العرض" : "View",
    seeker: ar ? "عرض الباحث" : "Seeker view",
    agent: ar ? "عرض الوسيط" : "Agent view",
    brand: "Property Finder",
    rentDubai: ar ? "شقق للإيجار في دبي" : "Apartments for rent in Dubai",
    rentIn: (place: string) => (ar ? `شقق للإيجار في ${place}` : `Apartments for rent in ${place}`),
    searchLabel: ar ? "البحث عن مدينة أو مجتمع أو مبنى" : "Search by city, community, or building",
    searchPlaceholder: ar ? "مدينة أو مجتمع أو مبنى" : "City, community or building",
    clearSearch: ar ? "مسح البحث" : "Clear search",
    allAreas: ar ? "كل المناطق" : "All areas",
    verifiedOnly: ar ? "موثّق فقط" : "Verified only",
    confirmedWeek: ar ? "تم التأكيد هذا الأسبوع" : "Confirmed this week",
    superAgent: ar ? "وكيل مميز" : "SuperAgent",
    sortLabel: ar ? "الترتيب" : "Sort",
    sortConfirmed: ar ? "الأحدث تأكيداً" : "Recently confirmed",
    sortPrice: ar ? "السعر" : "Price",
    paidTitle: ar ? "إعلانات مدفوعة" : "Spotlight · Paid placement",
    paidHelp: ar
      ? "تبقى الإعلانات المدفوعة في هذا الشريط، ولا تختلط بالمنازل التي تم تأكيدها مؤخراً."
      : "Paid ads stay in this tray. They are not mixed into recently confirmed homes.",
    organicTitle: ar ? "تم تأكيدها مؤخراً" : "Recently confirmed",
    organicHelp: ar
      ? "منازل أكّد الوسيط أنها ما زالت متاحة، الأحدث تأكيداً أولاً."
      : "Homes an agent confirmed are still free, newest confirmation first.",
    organicPriceTitle: ar ? "عقارات أخرى، حسب السعر" : "Other homes, by price",
    organicPriceHelp: ar
      ? "المنازل نفسها، الأقل إيجاراً سنوياً أولاً. الإعلانات المدفوعة تبقى في الشريط أعلاه."
      : "The same homes, lowest yearly rent first. Paid placements stay in the tray above.",
    badgeVerified: ar ? "موثّق" : "Verified",
    badgeSuper: ar ? "وكيل مميز" : "SUPERAGENT",
    badgePaid: ar ? "مدفوع" : "Spotlight",
    badgePremium: ar ? "مميّز" : "Premium",
    floorPlan: ar ? "مخطط الطابق" : "Floor plan",
    call: ar ? "اتصل" : "Call",
    whatsapp: ar ? "واتساب" : "WhatsApp",
    enquireWa: ar ? "استفسر عبر واتساب" : "Enquire on WhatsApp",
    report: ar ? "الإبلاغ عن الإعلان" : "Report listing",
    backToSearch: ar ? "الرجوع إلى البحث" : "Back to search",
    illustration: ar ? "رسم توضيحي" : "Illustration",
    photoPrev: ar ? "الصورة السابقة" : "Previous photo",
    photoNext: ar ? "الصورة التالية" : "Next photo",
    photoCount: (i: number, n: number) => (ar ? `صورة ${i} من ${n}` : `Photo ${i} of ${n}`),
    openListing: (building: string, ref: string) =>
      ar ? `فتح ${building}، ${ref}` : `Open ${building}, ${ref}`,
    priceDrop: (n: number) =>
      ar ? `أقل بـ ${n}% من السعر السابق` : `${n}% under the previous ask`,
    trustAndLicence: ar ? "الثقة والرخصة" : "Trust & licence",
    licenceTitle: ar ? "الرخصة والتصريح" : "Licence & permit",
    brokerLicence: ar ? "رخصة المكتب العقاري" : "Broker licence",
    agentLicence: ar ? "رخصة الوسيط العقاري" : "Agent licence",
    permit: ar ? "رقم التصريح" : "Listing permit",
    listedWord: ar ? "تاريخ الإدراج" : "Listed",
    confirmedWord: ar ? "تم تأكيد التوفر" : "Confirmed available",
    propertyDetails: ar ? "تفاصيل العقار" : "Property details",
    bedrooms: ar ? "غرف النوم" : "Bedrooms",
    bathrooms: ar ? "دورات المياه" : "Bathrooms",
    area: ar ? "المساحة" : "Area",
    furnishing: ar ? "التأثيث" : "Furnishing",
    furnished: ar ? "مفروش" : "Furnished",
    unfurnished: ar ? "غير مفروش" : "Unfurnished",
    cheques: ar ? "عدد الشيكات" : "Number of cheques",
    availableFrom: ar ? "متاح من" : "Available from",
    propertyType: ar ? "نوع العقار" : "Property type",
    apartment: ar ? "شقة" : "Apartment",
    parking: ar ? "موقف سيارات" : "Parking",
    parkingYes: ar ? "متوفر" : "Included",
    parkingNo: ar ? "غير متوفر" : "Not included",
    trustVerifiedTitle: ar ? "ماذا يعني «موثّق»" : "What Verified means",
    trustSuperTitle: ar ? "ماذا يعني «وكيل مميز»" : "What SuperAgent means",
    checkedOn: (date: string) => (ar ? `فُحص في ${date}` : `Checked ${date}`),
    reviewedOn: (date: string) => (ar ? `رُوجعت الحالة في ${date}` : `Status reviewed ${date}`),
    whatChecked: ar ? "ما الذي فُحص" : "What was checked",
    whatNot: ar ? "ما الذي لا يضمنه" : "What it does not guarantee",
    verifiedChecks: ar
      ? [
          "رخصة المكتب العقاري للمعلن سارية.",
          "رقم التصريح يطابق هذا الإعلان.",
          "رُوجعت الصور مقابل نوع الوحدة في التصريح.",
        ]
      : [
          "The advertiser's broker licence is active.",
          "The permit number matches this listing.",
          "Photos were reviewed against the permitted unit type.",
        ],
    verifiedNot: ar
      ? [
          "أن الوحدة ما زالت متاحة اليوم.",
          "أنك ستُعرض عليك هذا السعر.",
          "أن الصور لهذه الوحدة تحديداً اليوم.",
        ]
      : [
          "That the unit is still available today.",
          "That you will be offered this price.",
          "That the photos are of this exact unit today.",
        ],
    superChecks: ar
      ? [
          "اكتمل التحقق من هوية الوسيط.",
          "معدل الرد خلال آخر 90 يوماً.",
          "سجل دقة الإعلانات في تلك الفترة.",
        ]
      : [
          "The agent's identity check is complete.",
          "Reply rate over the last 90 days.",
          "Listing accuracy over that same period.",
        ],
    superNot: ar
      ? ["أن هذه الوحدة متاحة.", "أن السعر المعلن سيُحترم."]
      : ["That this unit is available.", "That the advertised price will be honoured."],
    close: ar ? "إغلاق" : "Close",
    enquireTitleWa: ar ? "ثبّت الوحدة قبل واتساب" : "Lock the unit before WhatsApp",
    enquireTitleCall: ar ? "ثبّت الوحدة قبل الاتصال" : "Lock the unit before the call",
    enquireLede: ar
      ? "لن تغادر الصفحة قبل أن تُثبَّت الوحدة والمرجع والسعر المعلن."
      : "You stay on the page long enough to lock the unit, the reference, and the advertised price.",
    moveIn: ar ? "موعد الانتقال" : "Move-in timing",
    budget: ar ? "تناسب الميزانية" : "Budget match",
    optional: ar ? "اختياري" : "Optional",
    timings: {
      asap: ar ? "في أقرب وقت" : "ASAP",
      d30: ar ? "خلال 30 يوماً" : "Within 30 days",
      m3: ar ? "من شهر إلى 3 أشهر" : "1–3 months",
      flex: ar ? "مرن" : "Flexible",
    } as Record<Timing, string>,
    budgets: {
      ok: ar ? "هذا السعر مناسب" : "This price works",
      lower: ar ? "أحتاج سعراً أقل" : "Need it lower",
      fees: ar ? "أحتاج معرفة الرسوم" : "Need to see fees",
    } as Record<Budget, string>,
    lockWa: ar ? "تثبيت التفاصيل وفتح واتساب" : "Lock details & open WhatsApp",
    lockCall: ar ? "تثبيت التفاصيل والاتصال" : "Lock details & call",
    liveNoteWa: ar
      ? "في المنتج الفعلي سيفتح واتساب بهذه الرسالة. يبقى هذا النموذج هنا لتسجّل ما قاله الوسيط."
      : "A live product would open WhatsApp with this message. This prototype stays here so you can record what the agent said.",
    liveNoteCall: ar
      ? "في المنتج الفعلي سيبدأ الاتصال مع هذه الملاحظة. يبقى هذا النموذج هنا لتسجّل ما قاله الوسيط."
      : "A live product would place the call and attach this note. This prototype stays here so you can record what the agent said.",
    messageTitle: ar ? "الرسالة التي ستُرسل" : "Message that will be sent",
    editDetails: ar ? "تعديل التفاصيل" : "Edit details",
    checkQuestion: (ref: string, price: string) =>
      ar
        ? `هل أكّد الوسيط أن الوحدة ${ref} متاحة بسعر ${price} درهم؟`
        : `Did the agent confirm Unit ${ref} is available at AED ${price}?`,
    answers: {
      yes: ar ? "نعم" : "Yes",
      gone: ar ? "الوحدة لم تعد متاحة" : "Unit was gone",
      higher: ar ? "السعر كان أعلى" : "Price was higher",
      noreply: ar ? "لا رد" : "No reply",
    } as Record<ContactAnswer, string>,
    checkThanks: ar ? "تم التسجيل. هذا يغلق حلقة الثقة." : "Recorded. This closes the trust loop.",
    checkReportHint: ar ? "يمكنك الإبلاغ عن الإعلان بدون حساب." : "You can report the listing without an account.",
    checkReport: ar ? "الإبلاغ عن هذا الإعلان" : "Report this listing",
    reportTitle: ar ? "الإبلاغ عن هذا الإعلان" : "Report this listing",
    reportLede: ar ? "بدون تسجيل دخول، وبدون رقم واتساب." : "No login and no WhatsApp number.",
    reasons: {
      gone: ar ? "الوحدة لم تعد متاحة" : "Unit no longer available",
      price: ar ? "السعر المعلن غير صحيح" : "Advertised price was wrong",
      photos: ar ? "الصور لا تطابق الواقع" : "Photos don't match",
      silent: ar ? "الوسيط لم يرد" : "Agent didn't respond",
    } as Record<Reason, string>,
    noteLabel: ar ? "ملاحظة من سطر واحد، اختيارية" : "One-line note, optional",
    notePlaceholder: ar ? "مثال: طلب الوسيط سعراً أعلى للوحدة نفسها" : "Example: the agent asked more for the same unit",
    submitReport: ar ? "إرسال البلاغ" : "Submit report",
    chooseReason: ar ? "اختر سبباً للإرسال." : "Choose a reason to send the report.",
    reportReceived: ar ? "تم استلام البلاغ" : "Report received",
    reportBody: ar
      ? "تم إبلاغ الوسيط. أمامه 24 ساعة لتأكيد الوحدة قبل أن يُوقف الإعلان."
      : "The agent has been notified. They have 24 hours to confirm the unit before the listing pauses.",
    reportStatus: ar ? "حالة البلاغ" : "Report status",
    trackReceived: ar ? "تم الاستلام" : "Received",
    trackNotified: ar ? "تم إبلاغ الوسيط (24 ساعة للتأكيد)" : "Agent notified (24h to confirm)",
    trackPausedIf: ar ? "يُوقف الإعلان إذا لم يُؤكَّد" : "Listing paused if unconfirmed",
    trackPausedDone: ar ? "تم إيقاف الإعلان وإخفاؤه من البحث" : "Listing paused and hidden from search",
    trackConfirmed: ar ? "أكّد الوسيط أن الوحدة ما زالت متاحة بالسعر المعلن" : "Agent confirmed it is still at the advertised price",
    yourCheck: ar ? "تسجيلك بعد التواصل" : "Your post-contact check",
    agentTitle: ar ? "إعلاناتك هذا الأسبوع" : "Your listings this week",
    agentLede: ar
      ? "نقرة واحدة تُبقي الإعلان الصحيح ظاهراً. إذا لم تؤكد، يتوقف الإعلان القديم من تلقاء نفسه."
      : "One tap keeps a true listing visible. If you don't confirm, a stale ad pauses on its own.",
    agentWho: ar ? "لينا حداد · نورثلاين للتأجير" : "Lina Haddad · Northline Leasing",
    statLine: (due: number, flagged: number, fresh: number, removed: number) =>
      ar
        ? `${due} بانتظار التأكيد · ${flagged} مبلغ عنها · ${fresh} مؤكدة حديثاً${removed ? ` · ${removed} أُزيلت` : ""}`
        : `${due} due for confirmation · ${flagged} flagged · ${fresh} fresh${removed ? ` · ${removed} removed` : ""}`,
    statusDue: ar ? "مستحق هذا الأسبوع" : "Due for weekly confirmation",
    statusFlag: ar ? "أبلغ عنه باحث" : "Flagged by a seeker",
    statusFresh: ar ? "تم التأكيد حديثاً" : "Confirmed fresh",
    statusRented: ar ? "أُزيل من البحث" : "Removed from search",
    statusPaused: ar ? "موقوف ومخفي من البحث" : "Paused, hidden from search",
    seekerSaid: ar ? "قال الباحث" : "Seeker reported",
    still: ar ? "ما زال متاحاً" : "Still available",
    markRented: ar ? "تم التأجير / البيع" : "Mark rented / sold",
    respond: ar ? "الرد على البلاغ" : "Respond to flag",
    undo: ar ? "تراجع" : "Undo",
    viewSeeker: ar ? "عرض كما يراه الباحث" : "View as seeker",
    warningSpotlight: (phrase: string) =>
      ar
        ? `لم يُؤكَّد منذ ${phrase} — يتوقف تلقائياً خلال 48 ساعة ويفقد تعزيز الإعلان المدفوع`
        : `Not confirmed in ${phrase} — auto-pauses in 48h and loses Spotlight boost`,
    warningPlain: (phrase: string) =>
      ar
        ? `لم يُؤكَّد منذ ${phrase} — يتوقف تلقائياً خلال 48 ساعة`
        : `Not confirmed in ${phrase} — auto-pauses in 48h`,
    flagTitle: ar ? "الرد على بلاغ باحث" : "Respond to a seeker report",
    flagLede: (reason: string) => (ar ? `قال الباحث: ${reason}` : `The seeker said: ${reason}`),
    flagConfirm: ar ? "ما زال متاحاً بالسعر المعلن" : "Still available at the advertised price",
    flagPause: ar ? "إيقاف — السعر يحتاج تصحيحاً" : "Pause — the price needs a correction",
    flagGone: ar ? "الوحدة لم تعد متاحة" : "Unit is gone",
    flagFoot: ar ? "سيظهر التحديث فوراً في عرض الباحث." : "The seeker view updates immediately.",
    emptyTitle: ar ? "لا توجد عقارات تطابق هذه التصفية" : "No homes match these filters",
    emptyBody: ar ? "امسح التصفية لترى القائمة كاملة." : "Clear the filters to see the full list.",
    clearFilters: ar ? "مسح التصفية" : "Clear filters",
    noOrganic: ar
      ? "لا توجد منازل أخرى ضمن هذه التصفية. الإعلانات المدفوعة أعلاه ليست نتائج مؤكدة حديثاً."
      : "No other homes match. Paid placements above are not recently confirmed results.",
    removedBanner: ar
      ? "أُزيل هذا الإعلان من البحث. الوسيط علّمه مؤجراً أو مباعاً."
      : "Removed from search. The agent marked it rented or sold.",
    pausedBanner: ar
      ? "هذا الإعلان موقوف ومخفي من البحث إلى أن يُصحَّح السعر."
      : "Paused and hidden from search until the price is corrected.",
    floorCaption: ar ? "مخطط توضيحي، وليس مسحاً هندسياً." : "A schematic, not a measured survey.",
    rooms: {
      living: ar ? "المعيشة" : "Living",
      bed: ar ? "النوم" : "Bedroom",
      kitchen: ar ? "المطبخ" : "Kitchen",
      bath: ar ? "الحمّام" : "Bath",
      balcony: ar ? "الشرفة" : "Balcony",
    },
    toasts: {
      still: ar ? "يرى الباحثون الآن: تم تأكيد التوفر الآن." : "Seekers now see: Confirmed available just now.",
      rented: ar ? "أُزيل الإعلان من بحث الباحثين." : "Removed from seeker search.",
      undo: ar ? "عاد الإعلان إلى البحث." : "Listing is back in search.",
      flagConfirm: ar ? "أكّدت السعر المعلن. يرى الباحثون: الآن." : "You confirmed the advertised price. Seekers see: just now.",
      flagPause: ar ? "تم إيقاف الإعلان وإخفاؤه من البحث." : "Listing paused and hidden from search.",
      flagGone: ar ? "عُلّم مؤجراً أو مباعاً وأُزيل من البحث." : "Marked rented or sold and removed from search.",
    },
    languages: ar ? "اللغات" : "Languages",
    yearly: ar ? "درهم سنوياً" : "yearly",
    perYear: ar ? "درهم / سنة" : "/ yr",
    aed: ar ? "درهم" : "AED",
    refWord: ar ? "المرجع" : "Ref",
  };
}

export type Copy = ReturnType<typeof ui>;

export function enquiryMessage(opts: {
  lang: Lang;
  ref: string;
  building: string;
  price: string;
  timing: string | null;
  budget: string | null;
}): string {
  if (opts.lang === "en") {
    const lines = [
      `Hello, I'm enquiring about unit ${opts.ref} at ${opts.building}.`,
      `Advertised price: AED ${opts.price} per year.`,
    ];
    if (opts.timing) lines.push(`Move-in: ${opts.timing}.`);
    if (opts.budget) lines.push(`Budget: ${opts.budget}.`);
    lines.push("Please confirm this exact unit is still available at this price.");
    return lines.join("\n");
  }
  const lines = [
    `مرحباً، أستفسر عن الوحدة ${opts.ref} في ${opts.building}.`,
    `السعر المعلن: ${opts.price} درهم سنوياً.`,
  ];
  if (opts.timing) lines.push(`موعد الانتقال: ${opts.timing}.`);
  if (opts.budget) lines.push(`الميزانية: ${opts.budget}.`);
  lines.push("يرجى تأكيد أن هذه الوحدة تحديداً ما زالت متاحة بهذا السعر.");
  return lines.join("\n");
}
