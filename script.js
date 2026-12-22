/* ==========================================================================
   Busenur Hasdemir — Interactive Portfolio Script
   Works seamlessly on both file:// (double-click) and http(s):// (GitHub Pages)
   ========================================================================== */

(function () {
  "use strict";

  const translations = {
    tr: {
      pageTitle: "Busenur Hasdemir — Yazılım Mühendisliği Portfolyosu",
      "nav.about": "Hakkımda",
      "nav.projects": "Projeler",
      "nav.skills": "Yetkinlikler",
      "nav.education": "Yolculuk",
      "nav.contact": "İletişim",
      "nav.cv": "CV (PDF)",
      "nav.cvFull": "Özgeçmişi Aç (PDF) ↗",

      "hero.badge": "Ankara'da yaz stajı ve yazılım ekibi fırsatlarına açığım",
      "hero.title1": "Veriyi anlamlandıran,",
      "hero.title2": "sade ve özenli",
      "hero.titleAccent": "yazılımlar.",
      "hero.lead":
        "Merhaba, ben <strong>Busenur Hasdemir</strong>. Yazılım Mühendisliği (İngilizce) öğrencisiyim. Python, Java ve SQL odağında veritabanı mimarisi, derin öğrenme ve mobil uygulama projeleri geliştiriyor; mühendislik yolculuğumu <strong>Ankara'da</strong> değer üreten ekiplerle büyütmek istiyorum.",
      "hero.ctaPrimary": "Projelerimi İncele",
      "hero.copyHint": "Kopyala",
      "hero.copiedHint": "Kopyalandı ✓",
      "hero.pillar1": "VERİTABANI TASARIMI",
      "hero.pillar2": "DERİN ÖĞRENME",
      "hero.pillar3": "NESNE YÖNELİMLİ MİMARİ",
      "hero.meta": "BUSENUR HASDEMİR · YAZILIM MÜHENDİSLİĞİ (İNGİLİZCE) · ANKARA & MUĞLA",
      "hero.scroll": "KAYDIR",

      "about.eyebrow": "MERHABA · TANIŞALIM",
      "about.heading": "Analitik temeli ekip ruhuyla birleştiren bir mühendislik yolculuğu.",
      "about.p1":
        "Lise eğitimimi Ankara'da <strong>Hasanaoğlan Atatürk Fen Lisesi</strong>'nde tamamladıktan sonra, <strong>Muğla Sıtkı Koçman Üniversitesi Yazılım Mühendisliği (%100 İngilizce)</strong> bölümünde yazılımın temellerini derinleştirmeye başladım.",
      "about.p2":
        "Büyük ölçekli bir veri setini anlamlı tablolara ve sorgulara dönüştürmeyi de, bir derin öğrenme modelini kameradan canlı tahmin yapacak hale getirmeyi de aynı merakla seviyorum. Ekip içinde sorumluluk alan, temiz kod ve düzenli dokümantasyona önem veren bir çalışma alışkanlığım var.",
      "about.noteTag": "Ankara notu ✦",
      "about.noteBody":
        "Yaz stajımı ve mezuniyet sonrası kariyerimi <strong>Ankara'da</strong> planlıyorum. Yüz yüze veya hibrit çalışan teknoloji ekiplerinde gerçek projelere katkı sağlamaya hazırım.",
      "about.noteLoc": "Ankara (Tercih Edilen) · Muğla (Üniversite)",
      "about.stat1Label": "EĞİTİM DİLİ",
      "about.stat1Val": "%100 İngilizce",
      "about.stat1Sub": "B2 Hazırlık Sertifikası",
      "about.stat2Label": "ANA ODAK",
      "about.stat2Val": "Veri, Backend & AI",
      "about.stat2Sub": "Python · Java · SQL",
      "about.stat3Label": "İŞ BİRLİĞİ",
      "about.stat3Val": "Ekip & Git Kültürü",
      "about.stat3Sub": "Aktif takım oyuncusu",

      "projects.eyebrow": "SEÇİLİ PROJELER",
      "projects.heading": "Üzerinde çalıştığım projeler.",
      "projects.filterAll": "Tümü (3)",
      "projects.filterData": "Veritabanı & SQL",
      "projects.filterAi": "Derin Öğrenme",
      "projects.filterMobile": "Mobil & Ekip",

      "p1.kicker": "VERİTABANI MİMARİSİ & VERİ İŞLEME",
      "p1.title": "Food.com Tarif Veritabanı Tasarımı",
      "p1.desc":
        "500 binden fazla tarif ve 1,4 milyon kullanıcı yorumunu kapsayan büyük ölçekli Kaggle veri seti üzerinde uçtan uca normalize edilmiş ilişkisel MySQL veritabanı mimarisi.",
      "p1.b1": "Veri bütünlüğünü koruyan normalize tablo yapısı ve detaylı EER diyagramı tasarladım.",
      "p1.b2": "JOIN, gruplama ve filtreleme içeren <strong>12 SQL sorgusu</strong>, <strong>3 view</strong> ve <strong>4 stored procedure</strong> geliştirdim.",
      "p1.b3": "Ekiple birlikte ham verinin Python ile temizlenmesinde ve teknik raporlamada görev aldım.",
      "p1.tabSchema": "EER Şema",
      "p1.tabSql": "SQL Özeti",
      "p1.m1": "Tarif Kaydı",
      "p1.m2": "Kullanıcı Yorumu",
      "p1.m3": "Normalizasyon",

      "p2.kicker": "DERİN ÖĞRENME & BİLGİSAYARLI GÖRÜ",
      "p2.title": "Yüz İfadesi ile Duygu Tanıma",
      "p2.desc":
        "Transfer öğrenme (MobileNetV2) ve dengelenmiş yüz ifadesi veri seti kullanarak fotoğraflardan ve canlı kamera görüntüsünden duygu sınıflandırması yapan derin öğrenme projesi.",
      "p2.b1":
        "Kaggle veri setindeki <em>happy</em>, <em>neutral</em> ve <em>angry</em> sınıflarını eşitleyerek (veri dengeleme) <strong>%80 eğitim / %20 doğrulama</strong> olarak yapılandırdım.",
      "p2.b2": "<strong>MobileNetV2</strong> mimarisi üzerinde transfer learning ve fine-tuning adımlarıyla modeli eğittim.",
      "p2.b3": "Kamerayla çekilen fotoğraftan anlık duygu tahmini gerçekleştiren canlı test modülü ekledim.",
      "p2.demoPrompt": "Sınıf tahmin simülasyonu:",
      "p2.step1": "1. Veri Dengeleme",
      "p2.step2": "2. Fine-Tuning",
      "p2.step3": "3. Kamera Testi",

      "p3.kicker": "MOBİL UYGULAMA & EKİP GELİŞTİRME",
      "p3.title": "CoachingApp — Antrenör-Öğrenci Eşleştirme",
      "p3.desc":
        "Antrenörler ile öğrencileri hedeflerine göre bir araya getiren, ekip iş birliği ve bulut altyapısıyla geliştirilmiş çapraz platform mobil uygulama prototipi.",
      "p3.b1": "Ekip arkadaşlarımla birlikte kullanıcı akışlarını ve mobil arayüz prototipini <strong>Flutter</strong> ve <strong>Dart</strong> ile geliştirdim.",
      "p3.b2": "Kullanıcı yönetimi ve veri senkronizasyonu için uygulamaya <strong>Firebase</strong> altyapısını entegre ettik.",
      "p3.b3": "<strong>Git ve GitHub</strong> üzerinden görev paylaşımı, branch akışı ve sürüm kontrolüyle uyumlu bir ekip süreci yürüttük.",
      "p3.appSub": "Eşleşme Prototipi",
      "p3.coachRole": "Performans & Gelişim Koçu",
      "p3.coachMeta": "Ankara · Birebir & Online Program",
      "p3.matched": "Eşleşti",
      "p3.studentRole": "Öğrenci Hedef Takibi",
      "p3.studentMeta": "Haftalık plan & geri bildirim akışı",
      "p3.gitFlow": "Flutter UI · Firebase Backend · GitHub Ekip Akışı",

      "skills.eyebrow": "TEKNİK ARAÇ KUTUSU",
      "skills.heading": "Kullandığım diller, kavramlar ve araçlar.",
      "skills.cat1": "Programlama Dilleri",
      "skills.cat1Desc": "Algoritma geliştirme, veri işleme, nesne yönelimli uygulama ve sorgulama dilleri.",
      "skills.cat2": "Mühendislik Kavramları",
      "skills.cat2Desc": "Sürdürülebilir, okunabilir ve ölçeklenebilir yazılım tasarımının yapı taşları.",
      "skills.oop": "Nesne Yönelimli Programlama (OOP)",
      "skills.ds": "Veri Yapıları",
      "skills.dp": "Yazılım Tasarım Desenleri",
      "skills.db": "İlişkisel Veritabanı & EER",
      "skills.cat3": "Araçlar & Teknolojiler",
      "skills.cat3Desc": "Veritabanı yönetiminden derin öğrenme ve mobil prototiplemeye uzanan çalışma ortamım.",
      "skills.cat4": "İletişim & Çalışma Yaklaşımı",
      "skills.cat4Desc": "Ekip projelerinde birlikte üretmeyi kolaylaştıran sosyal ve dilsel yetkinlikler.",
      "skills.soft1": "Takım Çalışması",
      "skills.soft2": "Problem Çözme",
      "skills.soft3": "Analitik Düşünme",
      "skills.langTr": "Türkçe (Anadil)",
      "skills.langEn": "İngilizce (B2 · Teknik Dokümantasyon)",

      "edu.eyebrow": "AKADEMİK YOLCULUK",
      "edu.heading": "Eğitim geçmişim.",
      "edu.uDate": "2023 – Halen",
      "edu.uTitle": "Muğla Sıtkı Koçman Üniversitesi",
      "edu.uSub": "Yazılım Mühendisliği, Lisans (İngilizce)",
      "edu.c1": "Veri Yapıları",
      "edu.c2": "Nesne Yönelimli Programlama",
      "edu.c3": "Yazılım Tasarım Desenleri",
      "edu.c4": "Veritabanı Yönetimi",
      "edu.c5": "C Programlama",
      "edu.hsSub": "Ankara · Fen Lisesi Eğitimi",

      "cert.eyebrow": "SERTİFİKALAR & DİL",
      "cert.heading": "Tamamlanan belgeler.",
      "cert.c1Title": "Java Programlama Kursu Sertifikası",
      "cert.c1Desc": "Nesne yönelimli programlama prensipleri ve Java uygulama geliştirme temelleri.",
      "cert.c2Title": "İngilizce Hazırlık Sertifikası (B2)",
      "cert.c2Desc": "%100 İngilizce lisans eğitimi ve uluslararası teknik dokümantasyon okuma yetkinliği.",
      "cert.goalTitle": "Sıradaki Adım: Ankara'da Yaz Stajı",
      "cert.goalDesc":
        "Gerçek kullanıcıları olan yazılım projelerinde öğrenmeye, test etmeye ve ekip içinde sorumluluk almaya hazırım.",

      "contact.eyebrow": "İLETİŞİME GEÇİN",
      "contact.heading": "Ankara'da bir kahve eşliğinde veya çevrimiçi tanışalım.",
      "contact.sub":
        "Yaz stajı fırsatları, ekip projeleri veya yazılım mühendisliği üzerine sohbet etmek için bana dilediğiniz zaman yazabilirsiniz.",
      "contact.sendMail": "E-posta Gönder",
      "contact.downloadCv": "Özgeçmişi İndir (PDF)",
      "contact.loc": "Ankara / Muğla, Türkiye",

      "footer.copy": "© 2026 Busenur Hasdemir · Sade, sıcak ve özenle tasarlandı.",
      "footer.top": "Yukarı çık ↑",
      "toast.copied": "E-posta adresi panoya kopyalandı!"
    },

    en: {
      pageTitle: "Busenur Hasdemir — Software Engineering Portfolio",
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.education": "Journey",
      "nav.contact": "Contact",
      "nav.cv": "Resume (PDF)",
      "nav.cvFull": "Open Resume (PDF) ↗",

      "hero.badge": "Open to summer internships & software engineering teams in Ankara",
      "hero.title1": "Turning complex data into",
      "hero.title2": "warm, thoughtful",
      "hero.titleAccent": "software.",
      "hero.lead":
        "Hi, I'm <strong>Busenur Hasdemir</strong> — a Software Engineering (100% English) student. I build relational database systems, deep learning models, and cross-platform apps with Python, Java, and SQL, aiming to grow my career with impactful teams in <strong>Ankara</strong>.",
      "hero.ctaPrimary": "Explore My Projects",
      "hero.copyHint": "Copy",
      "hero.copiedHint": "Copied ✓",
      "hero.pillar1": "DATABASE ARCHITECTURE",
      "hero.pillar2": "DEEP LEARNING",
      "hero.pillar3": "OBJECT-ORIENTED DESIGN",
      "hero.meta": "BUSENUR HASDEMİR · SOFTWARE ENGINEERING (B.SC.) · ANKARA & MUĞLA",
      "hero.scroll": "SCROLL",

      "about.eyebrow": "HELLO · NICE TO MEET YOU",
      "about.heading": "An engineering journey blending analytical roots with team spirit.",
      "about.p1":
        "After graduating from <strong>Hasanaoğlan Atatürk Science High School</strong> in Ankara, I began pursuing my B.Sc. in <strong>Software Engineering (English)</strong> at <strong>Muğla Sıtkı Koçman University</strong>.",
      "about.p2":
        "Whether normalizing millions of records into a clean relational schema or fine-tuning a computer vision model for live camera inference, I enjoy solving real problems with clean architecture, clear documentation, and active teamwork.",
      "about.noteTag": "Note on Ankara ✦",
      "about.noteBody":
        "I am planning my summer internship and post-graduation career in <strong>Ankara</strong>, and I'm excited to contribute to on-site or hybrid engineering teams.",
      "about.noteLoc": "Ankara (Preferred) · Muğla (University)",
      "about.stat1Label": "MEDIUM OF STUDY",
      "about.stat1Val": "100% English",
      "about.stat1Sub": "B2 Certified · Tech Docs",
      "about.stat2Label": "CORE FOCUS",
      "about.stat2Val": "Data, Backend & AI",
      "about.stat2Sub": "Python · Java · SQL",
      "about.stat3Label": "WORKFLOW",
      "about.stat3Val": "Team & Git Culture",
      "about.stat3Sub": "Collaborative builder",

      "projects.eyebrow": "SELECTED WORK",
      "projects.heading": "Projects I've built & collaborated on.",
      "projects.filterAll": "All (3)",
      "projects.filterData": "Database & SQL",
      "projects.filterAi": "Deep Learning",
      "projects.filterMobile": "Mobile & Team",

      "p1.kicker": "DATABASE ARCHITECTURE & DATA PIPELINE",
      "p1.title": "Food.com Recipe Database Design",
      "p1.desc":
        "End-to-end normalized relational MySQL database architecture built on a large-scale Kaggle dataset spanning 500,000+ recipes and 1.4M+ user reviews.",
      "p1.b1": "Designed a normalized relational schema preserving data integrity alongside a complete EER diagram.",
      "p1.b2": "Authored <strong>12 analytical SQL queries</strong> (JOINs, aggregations, filtering), <strong>3 views</strong>, and <strong>4 stored procedures</strong>.",
      "p1.b3": "Collaborated on cleaning raw dataset records with Python and preparing the technical engineering report.",
      "p1.tabSchema": "EER Schema",
      "p1.tabSql": "SQL Preview",
      "p1.m1": "Recipes",
      "p1.m2": "User Reviews",
      "p1.m3": "Normalization",

      "p2.kicker": "DEEP LEARNING & COMPUTER VISION",
      "p2.title": "Facial Emotion Recognition",
      "p2.desc":
        "Deep learning classification model using MobileNetV2 transfer learning on a balanced facial expression dataset with real-time camera snapshot inference.",
      "p2.b1":
        "Balanced the Kaggle dataset across <em>happy</em>, <em>neutral</em>, and <em>angry</em> classes and structured an <strong>80% training / 20% validation</strong> split.",
      "p2.b2": "Trained and fine-tuned a <strong>MobileNetV2</strong> transfer learning model with TensorFlow and Keras.",
      "p2.b3": "Built an interactive live camera test module predicting emotions from freshly captured photos.",
      "p2.demoPrompt": "Class prediction simulation:",
      "p2.step1": "1. Data Balancing",
      "p2.step2": "2. Fine-Tuning",
      "p2.step3": "3. Live Camera Test",

      "p3.kicker": "MOBILE DEVELOPMENT & TEAM COLLABORATION",
      "p3.title": "CoachingApp — Coach-Student Matching",
      "p3.desc":
        "Cross-platform mobile application prototype matching coaches and students around shared training goals, built collaboratively with cloud backend integration.",
      "p3.b1": "Co-developed mobile user flows and responsive UI screens using <strong>Flutter</strong> and <strong>Dart</strong>.",
      "p3.b2": "Integrated <strong>Firebase</strong> services for backend infrastructure and data handling.",
      "p3.b3": "Practiced structured version control, branching, and team collaboration via <strong>Git and GitHub</strong>.",
      "p3.appSub": "Matching Prototype",
      "p3.coachRole": "Performance & Growth Coach",
      "p3.coachMeta": "Ankara · 1-on-1 & Hybrid Track",
      "p3.matched": "Matched",
      "p3.studentRole": "Student Goal Tracking",
      "p3.studentMeta": "Weekly schedule & feedback loop",
      "p3.gitFlow": "Flutter UI · Firebase Backend · GitHub Team Flow",

      "skills.eyebrow": "TECHNICAL TOOLBOX",
      "skills.heading": "Languages, concepts, and tools I work with.",
      "skills.cat1": "Programming Languages",
      "skills.cat1Desc": "Core languages for algorithms, data processing, object-oriented software, and querying.",
      "skills.cat2": "Engineering Concepts",
      "skills.cat2Desc": "Foundational principles for maintainable, readable, and well-structured systems.",
      "skills.oop": "Object-Oriented Programming (OOP)",
      "skills.ds": "Data Structures",
      "skills.dp": "Software Design Patterns",
      "skills.db": "Relational Databases & EER",
      "skills.cat3": "Frameworks & Tools",
      "skills.cat3Desc": "My practical stack across relational databases, deep learning, and mobile prototyping.",
      "skills.cat4": "Collaboration & Languages",
      "skills.cat4Desc": "Interpersonal and communication strengths that keep team projects moving smoothly.",
      "skills.soft1": "Teamwork",
      "skills.soft2": "Problem Solving",
      "skills.soft3": "Analytical Thinking",
      "skills.langTr": "Turkish (Native)",
      "skills.langEn": "English (B2 · Technical Documentation)",

      "edu.eyebrow": "ACADEMIC JOURNEY",
      "edu.heading": "Education background.",
      "edu.uDate": "2023 – Present",
      "edu.uTitle": "Muğla Sıtkı Koçman University",
      "edu.uSub": "B.Sc. in Software Engineering (English)",
      "edu.c1": "Data Structures",
      "edu.c2": "Object-Oriented Programming",
      "edu.c3": "Software Design Patterns",
      "edu.c4": "Database Management",
      "edu.c5": "C Programming",
      "edu.hsSub": "Ankara · Science High School",

      "cert.eyebrow": "CERTIFICATES & LANGUAGE",
      "cert.heading": "Credentials & next milestone.",
      "cert.c1Title": "Java Programming Course Certificate",
      "cert.c1Desc": "Object-oriented programming principles and practical Java application development.",
      "cert.c2Title": "English Preparatory Certificate (B2)",
      "cert.c2Desc": "Full English-medium undergraduate coursework and fluency in reading technical documentation.",
      "cert.goalTitle": "Next Milestone: Summer Internship in Ankara",
      "cert.goalDesc":
        "Ready to learn fast, write clean code, and take active ownership on real-world software engineering projects.",

      "contact.eyebrow": "GET IN TOUCH",
      "contact.heading": "Let's connect over coffee in Ankara or online.",
      "contact.sub":
        "Feel free to reach out anytime regarding summer internship opportunities, team projects, or software engineering.",
      "contact.sendMail": "Send an Email",
      "contact.downloadCv": "Download Resume (PDF)",
      "contact.loc": "Ankara / Muğla, Türkiye",

      "footer.copy": "© 2026 Busenur Hasdemir · Designed with warmth, clarity, and care.",
      "footer.top": "Back to top ↑",
      "toast.copied": "Email address copied to clipboard!"
    }
  };

  const railTranslations = {
    tr: {
      top: ["ROTAMIZ", "ANKARA · 938 M"],
      hakkimda: ["HİKAYEM", "ANKARA ↔ MUĞLA"],
      projeler: ["SEÇİLİ İŞLER", "03 PROJE"],
      yetkinlikler: ["YETKİNLİKLER", "KOD & MİMARİ"],
      egitim: ["EĞİTİM", "2017 — HALEN"],
      iletisim: ["İLETİŞİM", "TANIŞALIM"]
    },
    en: {
      top: ["DESTINATION", "ANKARA · 938 M"],
      hakkimda: ["STORY", "ANKARA ↔ MUĞLA"],
      projeler: ["SELECTED", "03 PROJECTS"],
      yetkinlikler: ["TOOLBOX", "CODE & DESIGN"],
      egitim: ["EDUCATION", "2017 — PRESENT"],
      iletisim: ["CONTACT", "SAY HELLO"]
    }
  };

  let currentLang = "tr";
  let currentSectionKey = "top";

  /* ------------------------------------------------------------------------
     1. Scroll Reveal Animation
     ------------------------------------------------------------------------ */
  const heroReveals = document.querySelectorAll(".hero .reveal");
  heroReveals.forEach((el, idx) => {
    setTimeout(() => el.classList.add("is-visible"), 60 + idx * 75);
  });

  const revealElements = document.querySelectorAll("main section:not(.hero) .reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     2. Active Section Tracking & Left Elevation Rail
     ------------------------------------------------------------------------ */
  const railLabel = document.getElementById("railLabel");
  const railValue = document.getElementById("railValue");
  const navAnchors = document.querySelectorAll(".nav-links a");
  const trackedSections = document.querySelectorAll("main > section");

  function updateRail(sectionKey) {
    currentSectionKey = sectionKey;
    const pair = (railTranslations[currentLang] && railTranslations[currentLang][sectionKey]) ||
      railTranslations[currentLang].top;
    if (railLabel && railValue && pair) {
      railLabel.textContent = pair[0];
      railValue.textContent = pair[1];
    }
  }

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id || "top";
            updateRail(id);

            navAnchors.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { threshold: 0.32 }
    );

    trackedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hasAttribute("hidden");
      if (isOpen) {
        mobileDrawer.setAttribute("hidden", "");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      } else {
        mobileDrawer.removeAttribute("hidden");
        mobileMenuBtn.setAttribute("aria-expanded", "true");
      }
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.setAttribute("hidden", "");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Project Category Filtering
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-pill");
  const projectCards = document.querySelectorAll(".project-showcase");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.removeAttribute("hidden");
        } else {
          card.setAttribute("hidden", "");
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. Project 1: EER Schema vs SQL Query Preview Tabs
     ------------------------------------------------------------------------ */
  const dbTabs = document.querySelectorAll("[data-db-tab]");
  const dbPanelSchema = document.getElementById("dbPanelSchema");
  const dbPanelQueries = document.getElementById("dbPanelQueries");

  dbTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-db-tab");
      dbTabs.forEach((t) => t.classList.toggle("active", t === tab));

      if (dbPanelSchema && dbPanelQueries) {
        if (target === "schema") {
          dbPanelSchema.removeAttribute("hidden");
          dbPanelQueries.setAttribute("hidden", "");
        } else {
          dbPanelQueries.removeAttribute("hidden");
          dbPanelSchema.setAttribute("hidden", "");
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Project 2: MobileNetV2 Emotion Confidence Simulator
     ------------------------------------------------------------------------ */
  const emotionPresets = {
    happy: { happy: 86, neutral: 10, angry: 4 },
    neutral: { happy: 9, neutral: 84, angry: 7 },
    angry: { happy: 5, neutral: 13, angry: 82 }
  };

  const emoButtons = document.querySelectorAll(".emo-btn");
  const barHappy = document.getElementById("barHappy");
  const barNeutral = document.getElementById("barNeutral");
  const barAngry = document.getElementById("barAngry");
  const valHappy = document.getElementById("valHappy");
  const valNeutral = document.getElementById("valNeutral");
  const valAngry = document.getElementById("valAngry");

  emoButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-emo");
      const dist = emotionPresets[key];
      if (!dist) return;

      emoButtons.forEach((b) => b.classList.toggle("active", b === btn));

      if (barHappy) barHappy.style.width = `${dist.happy}%`;
      if (barNeutral) barNeutral.style.width = `${dist.neutral}%`;
      if (barAngry) barAngry.style.width = `${dist.angry}%`;

      if (valHappy) valHappy.textContent = `${dist.happy}%`;
      if (valNeutral) valNeutral.textContent = `${dist.neutral}%`;
      if (valAngry) valAngry.textContent = `${dist.angry}%`;
    });
  });

  /* ------------------------------------------------------------------------
     7. One-Click Email Copy with Fallback & Toast
     ------------------------------------------------------------------------ */
  const copyToast = document.getElementById("copyToast");
  let toastTimer = null;

  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve) => {
      const tempInput = document.createElement("textarea");
      tempInput.value = text;
      tempInput.style.position = "fixed";
      tempInput.style.opacity = "0";
      document.body.appendChild(tempInput);
      tempInput.focus();
      tempInput.select();
      try {
        document.execCommand("copy");
      } catch (_) {
        /* ignore */
      }
      document.body.removeChild(tempInput);
      resolve();
    });
  }

  function attachCopyHandler(buttonId) {
    const btn = document.getElementById(buttonId);
    if (!btn) return;

    btn.addEventListener("click", () => {
      const email = btn.getAttribute("data-email") || "busehasdemr@gmail.com";
      copyTextToClipboard(email).then(() => {
        const hint = btn.querySelector(".copy-hint");
        if (hint) {
          hint.textContent = translations[currentLang]["hero.copiedHint"];
          setTimeout(() => {
            hint.textContent = translations[currentLang]["hero.copyHint"];
          }, 2200);
        }

        if (copyToast) {
          copyToast.removeAttribute("hidden");
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => {
            copyToast.setAttribute("hidden", "");
          }, 2600);
        }
      });
    });
  }

  attachCopyHandler("heroCopyEmail");
  attachCopyHandler("footerCopyEmail");

  /* ------------------------------------------------------------------------
     8. Language Switcher (TR / EN)
     ------------------------------------------------------------------------ */
  const langToggle = document.getElementById("langToggle");
  const langPills = document.querySelectorAll("[data-lang-pill]");

  function applyLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;

    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    langPills.forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-lang-pill") === lang);
    });

    updateRail(currentSectionKey);
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "tr" ? "en" : "tr");
    });
  }
})();
