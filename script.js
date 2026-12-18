/* ==========================================================
   HELEN COSMETICS — shared script (all pages)
   1. Translations   2. Language switcher   3. Mobile menu
   4. Scroll reveal  5. Product details dialog   6. Contact form
   ========================================================== */
(function () {
  "use strict";

  /* 1. TRANSLATIONS ----------------------------------------
     Each key is used in the HTML via data-i18n="key".
     Also supported: data-i18n-alt, data-i18n-aria, data-i18n-title. */
  var T = {
    en: {
      "nav.home": "Home", "nav.about": "About Us", "nav.best": "Best Sellers", "nav.contact": "Contact Us",
      "lang.btn": "العربية", "lang.aria": "Switch language to Arabic", "menu.aria": "Toggle menu", "skip": "Skip to main content",
      "logo.alt": "HELEN COSMETICS logo",

      "title.home": "HELEN COSMETICS | Beauty, Makeup and Fragrance",
      "title.about": "About Us | HELEN COSMETICS",
      "title.contact": "Contact Us | HELEN COSMETICS",

      "hero.h1": "Beauty that feels like you",
      "hero.p": "HELEN COSMETICS brings together makeup and fragrance picks chosen for soft colour, easy wear and everyday confidence.",
      "hero.cta": "Shop now", "hero.cta2": "About us",
      "hero.alt1": "Pink fluted perfume bottle with a golden cap beside its pink box",
      "hero.alt2": "Revolution makeup palette with fifteen warm shades",

      "intro.h2": "Welcome to HELEN COSMETICS",
      "intro.p1": "We are a cosmetics store that shares beauty finds on Instagram and here on our website. Every product is picked for its colour, finish and how easy it is to wear.",
      "intro.p2": "Browse our best sellers below, then message us on Instagram to ask about shades, availability and ordering.",

      "best.h2": "Best sellers", "best.p": "Four favourites from our collection, from a soft pink fragrance to warm makeup shades.",
      "btn.details": "View details",

      "p1.name": "Pink Perfume", "p1.desc": "A soft pink fragrance in a fluted bottle with a golden cap, packed in a matching pink box.",
      "p1.alt": "Pink Perfume bottle with a golden cap beside its pink gift box",
      "p2.name": "Long Stay Liquid Matte Lipstick", "p2.desc": "Shade 01. A liquid lipstick with a smooth matte finish in a soft rosy nude.",
      "p2.alt": "Long Stay Liquid Matte Lipstick in shade 01 with a black cap",
      "p3.name": "Revolution Makeup Palette", "p3.desc": "Fifteen shades in warm reds, corals and rosy browns, with both matte and shimmer finishes.",
      "p3.alt": "Revolution makeup palette with fifteen warm red and brown shades",
      "p4.name": "Balm Desert Blush & Bronzer", "p4.desc": "A sandy-brown blush and bronzer in a compact with a mirror, for a warm, natural-looking glow.",
      "p4.alt": "Balm Desert blush and bronzer compact, open to show the mirror and powder",

      "hl.h2": "The HELEN shopping experience",
      "hl.1.h": "Chosen with care", "hl.1.p": "A focused selection of makeup and fragrance, so you spend less time scrolling and more time finding what suits you.",
      "hl.2.h": "Easy to browse", "hl.2.p": "Clear product photos and short descriptions help you compare shades and styles at a glance.",
      "hl.3.h": "Talk to us", "hl.3.p": "Message HELEN on Instagram with any question about products, shades or ordering.",

      "modal.close": "Close", "modal.price": "Price: to be added by the store",
      "modal.ask": "Ask about this product on Instagram",

      "f.tag": "Makeup and fragrance, chosen with care.", "f.links": "Explore", "f.contact": "Contact",
      "f.insta": "Instagram: @helen_no.1", "f.addr": "Address: Babylon, Hilla, Al-Jamia Street, Toot Frees branch", "f.phone": "Phone:",
      "f.rights": "© 2026 HELEN COSMETICS. All rights reserved.",

      "about.h1": "About HELEN COSMETICS",
      "about.lead": "A beauty store built around soft colour, simple choices and a warm welcome.",
      "about.intro.h": "Who we are",
      "about.intro.p1": "HELEN COSMETICS is a cosmetics store that presents makeup and fragrance products through its Instagram page and this website.",
      "about.intro.p2": "Our aim is to make beauty shopping feel clear and friendly: good photos, honest descriptions and a direct way to ask us questions.",
      "about.img.alt": "Revolution makeup palette displayed on a white background",
      "about.ind.h": "The beauty industry",
      "about.ind.p1": "Cosmetics are about more than appearance. Makeup and fragrance let people express their style, try new looks and feel more like themselves.",
      "about.ind.p2": "With so many brands and shades available, shoppers value stores that choose carefully and explain products simply. That is the approach we follow.",
      "about.id.h": "Our store and shopping experience",
      "about.id.p1": "Our collection includes lip colour, eye shades, blush and bronzer, and fragrance. Each product has its own photo and description so you know what to expect.",
      "about.id.p2": "When you are ready to order or want advice on a shade, message us on Instagram.",
      "vision.h": "Our Vision",
      "vision.p": "To be a trusted beauty destination where every customer feels confident, welcome and inspired to enjoy her own style.",
      "mission.h": "Our Mission",
      "mission.p": "To offer a carefully chosen range of cosmetics and fragrance, present it clearly, and support every customer with friendly, honest service.",
      "values.h": "Our values and goals",
      "val.1.h": "Quality in selection", "val.1.p": "We choose products for their colour, finish and wear.",
      "val.2.h": "Honesty", "val.2.p": "We describe products as they are and never overpromise.",
      "val.3.h": "Elegance", "val.3.p": "We keep the experience simple, beautiful and easy to enjoy.",
      "val.4.h": "Care for customers", "val.4.p": "We answer questions with patience and respect.",

      "contact.h1": "Contact us",
      "contact.lead": "Have a question about a product, a shade or an order? Send us a message or reach us on Instagram.",
      "form.name": "Full name", "form.email": "Email address", "form.subject": "Subject", "form.message": "Message",
      "form.submit": "Send message",
      "err.name": "Please enter your full name.", "err.email": "Please enter a valid email address, like name@example.com.",
      "err.subject": "Please enter a subject.", "err.message": "Please write a message of at least 10 characters.",
      "form.ok": "Thank you! Your message is ready. This demo form does not send email yet, so please also message us on Instagram.",
      "info.insta.h": "Instagram", "info.insta.p": "Message us on Instagram:",
      "info.addr.h": "Address", "info.addr.p": "Babylon, Hilla, Al-Jamia Street, Toot Frees branch",
      "info.phone.h": "Phone", "info.phone.p": "07704771535"
    },

    ar: {
      "nav.home": "الرئيسية", "nav.about": "من نحن", "nav.best": "الأكثر مبيعاً", "nav.contact": "اتصلي بنا",
      "lang.btn": "English", "lang.aria": "تغيير اللغة إلى الإنجليزية", "menu.aria": "فتح وإغلاق القائمة", "skip": "تخطي إلى المحتوى الرئيسي",
      "logo.alt": "شعار هيلين كوزمتكس",

      "title.home": "هيلين كوزمتكس | الجمال والمكياج والعطور",
      "title.about": "من نحن | هيلين كوزمتكس",
      "title.contact": "اتصلي بنا | هيلين كوزمتكس",

      "hero.h1": "جمالٌ يشبهكِ",
      "hero.p": "تقدّم لكِ هيلين كوزمتكس مجموعة مختارة من المكياج والعطور بألوان هادئة وسهلة الاستخدام تمنحكِ الثقة كل يوم.",
      "hero.cta": "تسوّقي الآن", "hero.cta2": "تعرّفي علينا",
      "hero.alt1": "زجاجة عطر وردية بغطاء ذهبي بجانب علبتها الوردية",
      "hero.alt2": "باليت مكياج ريفولوشن بخمسة عشر لوناً دافئاً",

      "intro.h2": "أهلاً بكِ في هيلين كوزمتكس",
      "intro.p1": "نحن متجر مستحضرات تجميل نعرض منتجاتنا على إنستغرام وعلى هذا الموقع. نختار كل منتج بعناية من حيث اللون والملمس وسهولة الاستخدام.",
      "intro.p2": "تصفّحي الأكثر مبيعاً أدناه، ثم راسلينا على إنستغرام للسؤال عن الدرجات والتوفر وطريقة الطلب.",

      "best.h2": "الأكثر مبيعاً", "best.p": "أربعة منتجات مفضلة من مجموعتنا، من عطر وردي ناعم إلى درجات مكياج دافئة.",
      "btn.details": "عرض التفاصيل",

      "p1.name": "عطر وردي (Pink Perfume)", "p1.desc": "عطر وردي ناعم في زجاجة مضلعة بغطاء ذهبي، داخل علبة وردية متناسقة.",
      "p1.alt": "زجاجة عطر وردي بغطاء ذهبي بجانب علبة الهدية الوردية",
      "p2.name": "أحمر شفاه سائل مطفي طويل الثبات", "p2.desc": "الدرجة 01. أحمر شفاه سائل بلمسة نهائية مطفية ناعمة بلون نيود وردي هادئ.",
      "p2.alt": "أحمر شفاه سائل مطفي طويل الثبات بالدرجة 01 بغطاء أسود",
      "p3.name": "باليت مكياج ريفولوشن", "p3.desc": "خمسة عشر لوناً من الأحمر والمرجاني والبني الوردي الدافئ، بلمسات مطفية ولامعة.",
      "p3.alt": "باليت مكياج ريفولوشن بخمسة عشر لوناً دافئاً بين الأحمر والبني",
      "p4.name": "بلام ديزرت بلاشر وبرونزر", "p4.desc": "بلاشر وبرونزر بلون بني رملي في علبة بمرآة، لإطلالة دافئة وطبيعية.",
      "p4.alt": "علبة بلام ديزرت للبلاشر والبرونزر مفتوحة تُظهر المرآة والبودرة",

      "hl.h2": "تجربة التسوّق مع هيلين",
      "hl.1.h": "اختيار بعناية", "hl.1.p": "مجموعة مركّزة من المكياج والعطور، لتوفّري وقتكِ وتجدي ما يناسبكِ بسهولة.",
      "hl.2.h": "سهولة التصفّح", "hl.2.p": "صور واضحة ووصف مختصر لكل منتج يساعدكِ على مقارنة الدرجات والأنماط بنظرة واحدة.",
      "hl.3.h": "تواصلي معنا", "hl.3.p": "راسلي هيلين على إنستغرام لأي سؤال عن المنتجات أو الدرجات أو الطلب.",

      "modal.close": "إغلاق", "modal.price": "السعر: يضيفه المتجر لاحقاً",
      "modal.ask": "اسألي عن هذا المنتج على إنستغرام",

      "f.tag": "مكياج وعطور مختارة بعناية.", "f.links": "تصفّحي", "f.contact": "تواصل",
      "f.insta": "إنستغرام: @helen_no.1", "f.addr": "العنوان: بابل - الحلة - شارع الجمعية - فرع توت فريس", "f.phone": "الهاتف:",
      "f.rights": "© 2026 هيلين كوزمتكس. جميع الحقوق محفوظة.",

      "about.h1": "عن هيلين كوزمتكس",
      "about.lead": "متجر جمال يقوم على الألوان الهادئة والاختيارات البسيطة والترحيب الدافئ.",
      "about.intro.h": "من نحن",
      "about.intro.p1": "هيلين كوزمتكس متجر مستحضرات تجميل يعرض منتجات المكياج والعطور عبر صفحته على إنستغرام وعبر هذا الموقع.",
      "about.intro.p2": "هدفنا أن يكون التسوّق للجمال واضحاً وودّياً: صور جيدة، ووصف صادق، وطريقة مباشرة لطرح أسئلتكِ علينا.",
      "about.img.alt": "باليت مكياج ريفولوشن على خلفية بيضاء",
      "about.ind.h": "عالم الجمال",
      "about.ind.p1": "مستحضرات التجميل أكثر من مجرد مظهر. فالمكياج والعطور يساعدان على التعبير عن الذوق الشخصي وتجربة إطلالات جديدة والشعور بالراحة مع الذات.",
      "about.ind.p2": "ومع كثرة العلامات التجارية والدرجات، تقدّر المتسوّقات المتاجر التي تنتقي بعناية وتشرح منتجاتها ببساطة، وهذا هو نهجنا.",
      "about.id.h": "متجرنا وتجربة التسوّق",
      "about.id.p1": "تضم مجموعتنا ألوان الشفاه وظلال العيون والبلاشر والبرونزر والعطور. لكل منتج صورته ووصفه حتى تعرفي ما تتوقعين.",
      "about.id.p2": "عندما تكونين جاهزة للطلب أو تحتاجين نصيحة بخصوص درجة لون، راسلينا على إنستغرام.",
      "vision.h": "رؤيتنا",
      "vision.p": "أن نكون وجهة جمال موثوقة تشعر فيها كل عميلة بالثقة والترحيب، وتستمتع بأسلوبها الخاص.",
      "mission.h": "رسالتنا",
      "mission.p": "تقديم مجموعة مختارة بعناية من مستحضرات التجميل والعطور، وعرضها بوضوح، ودعم كل عميلة بخدمة ودودة وصادقة.",
      "values.h": "قيمنا وأهدافنا",
      "val.1.h": "جودة الاختيار", "val.1.p": "نختار المنتجات بحسب لونها وملمسها وثباتها.",
      "val.2.h": "الصدق", "val.2.p": "نصف المنتجات كما هي دون مبالغة.",
      "val.3.h": "الأناقة", "val.3.p": "نحافظ على تجربة بسيطة وجميلة وسهلة.",
      "val.4.h": "العناية بالعميلات", "val.4.p": "نجيب عن الأسئلة بصبر واحترام.",

      "contact.h1": "اتصلي بنا",
      "contact.lead": "هل لديكِ سؤال عن منتج أو درجة لون أو طلب؟ أرسلي لنا رسالة أو راسلينا على إنستغرام.",
      "form.name": "الاسم الكامل", "form.email": "البريد الإلكتروني", "form.subject": "الموضوع", "form.message": "الرسالة",
      "form.submit": "إرسال الرسالة",
      "err.name": "يرجى إدخال اسمكِ الكامل.", "err.email": "يرجى إدخال بريد إلكتروني صحيح، مثل name@example.com.",
      "err.subject": "يرجى إدخال الموضوع.", "err.message": "يرجى كتابة رسالة لا تقل عن 10 أحرف.",
      "form.ok": "شكراً لكِ! رسالتكِ جاهزة. هذا النموذج تجريبي ولا يرسل بريداً حالياً، لذا يرجى مراسلتنا أيضاً على إنستغرام.",
      "info.insta.h": "إنستغرام", "info.insta.p": "راسلينا على إنستغرام:",
      "info.addr.h": "العنوان", "info.addr.p": "بابل - الحلة - شارع الجمعية - فرع توت فريس",
      "info.phone.h": "الهاتف", "info.phone.p": "07704771535"
    }
  };

  var STORE_KEY = "helen-lang";
  var lang = "en";
  try { lang = localStorage.getItem(STORE_KEY) || "en"; } catch (e) { /* storage blocked: use default */ }
  if (!T[lang]) lang = "en";

  function t(key) { return (T[lang] && T[lang][key]) || T.en[key] || key; }

  /* 2. LANGUAGE SWITCHER ----------------------------------- */
  function applyLanguage() {
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) { el.alt = t(el.getAttribute("data-i18n-alt")); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });

    var page = document.body.getAttribute("data-page");
    if (page) document.title = t("title." + page);

    // Refresh text of any open dialog and visible form errors
    if (currentProduct) fillDialog(currentProduct);
    document.querySelectorAll(".error-msg[data-err]").forEach(function (el) {
      if (el.textContent) el.textContent = t(el.getAttribute("data-err"));
    });
    var ok = document.getElementById("form-status");
    if (ok && !ok.hidden) ok.textContent = t("form.ok");
  }

  function setLanguage(next) {
    lang = next;
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* ignore */ }
    applyLanguage();
  }

  var langBtn = document.getElementById("lang-toggle");
  if (langBtn) langBtn.addEventListener("click", function () { setLanguage(lang === "en" ? "ar" : "en"); });

  /* 3. MOBILE MENU ----------------------------------------- */
  var menuBtn = document.getElementById("menu-toggle");
  var nav = document.getElementById("main-nav");
  function setMenu(open) {
    if (!menuBtn || !nav) return;
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 860) setMenu(false); });
  }

  /* 4. SCROLL REVEAL (light, one-time fade-in) ------------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* 5. PRODUCT DETAILS DIALOG ------------------------------ */
  var dialog = document.getElementById("product-dialog");
  var currentProduct = null;
  var lastTrigger = null;

  function fillDialog(id) {
    var img = document.getElementById("dialog-img");
    img.src = img.getAttribute("data-src-" + id);
    img.alt = t(id + ".alt");
    document.getElementById("dialog-name").textContent = t(id + ".name");
    document.getElementById("dialog-desc").textContent = t(id + ".desc");
  }
  if (dialog) {
    document.querySelectorAll("[data-product]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentProduct = btn.getAttribute("data-product");
        lastTrigger = btn;
        fillDialog(currentProduct);
        if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", "");
      });
    });
    function closeDialog() {
      if (typeof dialog.close === "function") dialog.close(); else dialog.removeAttribute("open");
    }
    document.getElementById("dialog-close").addEventListener("click", closeDialog);
    dialog.addEventListener("click", function (e) { if (e.target === dialog) closeDialog(); }); // click on backdrop
    dialog.addEventListener("close", function () { currentProduct = null; if (lastTrigger) lastTrigger.focus(); });
  }

  /* 6. CONTACT FORM VALIDATION ----------------------------- */
  var form = document.getElementById("contact-form");
  if (form) {
    var rules = {
      name: function (v) { return v.trim().length >= 2; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
      subject: function (v) { return v.trim().length >= 2; },
      message: function (v) { return v.trim().length >= 10; }
    };
    function check(field) {
      var input = form.elements[field];
      var wrap = input.closest(".field");
      var msg = wrap.querySelector(".error-msg");
      var valid = rules[field](input.value);
      wrap.classList.toggle("invalid", !valid);
      input.setAttribute("aria-invalid", String(!valid));
      msg.textContent = valid ? "" : t("err." + field);
      return valid;
    }
    Object.keys(rules).forEach(function (f) {
      form.elements[f].addEventListener("blur", function () { check(f); });
      form.elements[f].addEventListener("input", function () { if (form.elements[f].closest(".field").classList.contains("invalid")) check(f); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("form-status");
      var allValid = true, firstBad = null;
      Object.keys(rules).forEach(function (f) {
        if (!check(f)) { allValid = false; if (!firstBad) firstBad = form.elements[f]; }
      });
      if (!allValid) { status.hidden = true; firstBad.focus(); return; }
      // No server is connected: see README.txt to connect a form service.
      status.textContent = t("form.ok");
      status.hidden = false;
      form.reset();
    });
  }

  /* Init */
  applyLanguage();
})();
