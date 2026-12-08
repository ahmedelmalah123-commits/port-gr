"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/content";

type GalleryCategory = "brand" | "social" | "campaign" | "graphic" | "interface" | "experiment" | "unclassified";

type GalleryItem = {
  id: string;
  src: string;
  alt: Record<Locale, string>;
  title?: Record<Locale, string>;
  categories: GalleryCategory[];
  shape?: "wide" | "portrait" | "square" | "page";
  logo?: boolean;
  slug?: string;
  collection?: { key: string; title: Record<Locale, string> };
};

const logos = [
  ...Array.from({ length: 40 }, (_, index) => `logo_${String(index + 1).padStart(3, "0")}`),
  "logo_u01_naqra", "logo_u02_hatman", "logo_u03_multaqa", "logo_u04_mirfaq", "logo_u05_cairojeddah", "logo_u06_mukarrama",
];

const projectItems: GalleryItem[] = [
  { id: "aaj", src: "/assets/projects/aaj.png", title: { ar: "AAJ — هوية بصرية", en: "AAJ — Brand identity" }, alt: { ar: "لوحة هوية AAJ من ملف المشروع", en: "AAJ identity board from the supplied project" }, categories: ["brand"], shape: "wide", collection: { key: "aaj", title: { ar: "AAJ Dental Studio — الهوية البصرية", en: "AAJ Dental Studio — Brand identity" } } },
  { id: "hadn", src: "/assets/projects/hadn.png", title: { ar: "حَضن — هوية بصرية", en: "HADN — Brand identity" }, alt: { ar: "لوحة هوية حضن من ملف المشروع", en: "HADN identity board from the supplied project" }, categories: ["brand"], shape: "wide", collection: { key: "hadn", title: { ar: "حَضن — هوية عيادة الأطفال", en: "HADN — Pediatric clinic identity" } } },
  { id: "rasikh", src: "/assets/projects/rasikh.png", title: { ar: "راسخ — هوية بصرية", en: "RASIKH — Brand identity" }, alt: { ar: "لوحة هوية راسخ من ملف المشروع", en: "RASIKH identity board from the supplied project" }, categories: ["brand"], shape: "portrait", collection: { key: "rasikh", title: { ar: "راسخ — الهوية البصرية", en: "RASIKH — Brand identity" } } },
  { id: "sukun", src: "/assets/projects/sukun.png", title: { ar: "سكون — هوية بصرية", en: "SUKUN — Brand identity" }, alt: { ar: "لوحة هوية سكون من ملف المشروع", en: "SUKUN identity board from the supplied project" }, categories: ["brand"], shape: "portrait", collection: { key: "sukun", title: { ar: "سكون — الهوية البصرية", en: "SUKUN — Brand identity" } } },
  { id: "kakomen", src: "/assets/projects/kakomen.png", title: { ar: "Kakomen — أربعة اتجاهات للهوية", en: "Kakomen — Four identity directions" }, alt: { ar: "الاتجاهات الأربعة لهوية Kakomen", en: "Four supplied visual directions for Kakomen" }, categories: ["brand", "campaign"], shape: "wide", collection: { key: "kakomen", title: { ar: "Kakomen — أربعة اتجاهات للهوية", en: "Kakomen — Four identity directions" } } },
  { id: "sekka", src: "/assets/projects/sekka-identity.png", title: { ar: "سِكّة — هوية مستقلة", en: "SEKKA — Separate identity" }, alt: { ar: "معاينة لهوية سكة، مستقلة عن Mala7", en: "SEKKA identity preview, separate from Mala7" }, categories: ["brand", "experiment"], shape: "portrait", collection: { key: "sekka", title: { ar: "سِكّة — هوية مستقلة", en: "SEKKA — Separate identity" } } },
  { id: "green-crescent", src: "/assets/projects/green-crescent.jpg", title: { ar: "تصميم للسوشيال ميديا — الهلال الأخضر", en: "Social media artwork — Green Crescent" }, alt: { ar: "تصميم صحي للسوشيال ميديا كما ورد في الملفات", en: "Healthcare social artwork as supplied" }, categories: ["social", "graphic"], shape: "portrait" },
  { id: "medical-social", src: "/assets/projects/medical-social.jpg", title: { ar: "إعلان طبي للسوشيال ميديا", en: "Medical social media artwork" }, alt: { ar: "تصميم إعلان طبي كما ورد في الملفات", en: "Medical advertisement artwork as supplied" }, categories: ["social", "campaign"], shape: "portrait" },
  { id: "design-01", src: "/assets/projects/design-01.webp", title: { ar: "تصميم جرافيك 01", en: "Graphic design 01" }, alt: { ar: "تصميم جرافيك 01", en: "Graphic design 01" }, categories: ["social", "graphic"], shape: "portrait" },
  { id: "design-02", src: "/assets/projects/design-02.webp", title: { ar: "تصميم جرافيك 02", en: "Graphic design 02" }, alt: { ar: "تصميم جرافيك 02", en: "Graphic design 02" }, categories: ["social", "graphic"], shape: "portrait" },
  { id: "design-03", src: "/assets/projects/design-03.webp", title: { ar: "تصميم جرافيك 03", en: "Graphic design 03" }, alt: { ar: "تصميم جرافيك 03", en: "Graphic design 03" }, categories: ["social", "graphic"], shape: "portrait" },
  { id: "design-04", src: "/assets/projects/design-04.webp", title: { ar: "تصميم جرافيك 04", en: "Graphic design 04" }, alt: { ar: "تصميم جرافيك 04", en: "Graphic design 04" }, categories: ["social", "graphic"], shape: "portrait" },
  { id: "design-05", src: "/assets/projects/design-05.webp", title: { ar: "تصميم جرافيك 05", en: "Graphic design 05" }, alt: { ar: "تصميم جرافيك 05", en: "Graphic design 05" }, categories: ["social", "graphic"], shape: "portrait" },
  { id: "analytics-before", src: "/assets/evidence/account-before.jpg", title: { ar: "لقطة تحليلات — الفترة السابقة", en: "Analytics snapshot — Earlier period" }, alt: { ar: "لقطة أصلية من إحصاءات فيسبوك قبل الفترة اللاحقة", en: "Original Facebook Insights capture from the earlier period" }, categories: ["social", "campaign"], shape: "square", collection: { key: "account-shift", title: { ar: "قصة الحساب — لقطات التحليلات الأصلية", en: "Account story — Original analytics captures" } } },
  { id: "analytics-after", src: "/assets/evidence/account-after.png", title: { ar: "لقطة تحليلات — الفترة اللاحقة", en: "Analytics snapshot — Later period" }, alt: { ar: "لقطة أصلية من إحصاءات فيسبوك للفترة اللاحقة", en: "Original Facebook Insights capture from the later period" }, categories: ["social", "campaign"], shape: "square", collection: { key: "account-shift", title: { ar: "قصة الحساب — لقطات التحليلات الأصلية", en: "Account story — Original analytics captures" } } },
  { id: "zainstein", src: "/assets/projects/interfaces/zainstein-homepage.png", title: { ar: "Zainstein — تجربة موقع تعليمي", en: "Zainstein — Educational website experience" }, alt: { ar: "لقطة الموقع التعليمي Zainstein التي أرسلها أحمد", en: "Zainstein educational website screenshot supplied by Ahmed" }, categories: ["interface"], shape: "wide", slug: "zainstein-site", collection: { key: "zainstein", title: { ar: "Zainstein — تصميم موقع تعليمي", en: "Zainstein — Educational website design" } } },
  { id: "kakomen-app", src: "/assets/projects/interfaces/kakomen-event-app-12.jpg", title: { ar: "Kakomen — تصور تطبيق الفعالية", en: "Kakomen — Event app concept" }, alt: { ar: "تصور تطبيق فعالية ظاهر ضمن عرض هوية Kakomen", en: "Event application concept shown in the Kakomen identity presentation" }, categories: ["interface", "brand"], shape: "portrait", collection: { key: "kakomen", title: { ar: "Kakomen — أربعة اتجاهات للهوية", en: "Kakomen — Four identity directions" } } },
  { id: "sekka-interface", src: "/assets/projects/interfaces/sekka-web-interface-8.jpg", title: { ar: "سِكّة — تصور واجهة موقع", en: "SEKKA — Website interface concept" }, alt: { ar: "تصور واجهة موقع ضمن عرض هوية سكة", en: "Website interface concept shown in the SEKKA identity presentation" }, categories: ["interface", "brand"], shape: "wide", collection: { key: "sekka", title: { ar: "سِكّة — هوية مستقلة", en: "SEKKA — Separate identity" } } },
  { id: "mala7-identity", src: "/assets/brand/mala7-round8-four-concepts.png", title: { ar: "Mala7 — الهوية الشخصية", en: "Mala7 — Personal identity" }, alt: { ar: "لوحة مفاهيم هوية Mala7 الشخصية، منفصلة عن هويات العملاء", en: "Mala7 personal identity concepts, separate from client identities" }, categories: ["experiment"], shape: "wide", collection: { key: "mala7-identity", title: { ar: "Mala7 — أرشيف الهوية الشخصية", en: "Mala7 — Personal identity archive" } } },
];

const logoItems: GalleryItem[] = logos.map((name, index) => ({
  id: `logo-${name}`,
  src: `/assets/gallery/logos/${name}.png`,
  alt: {
    ar: `شعار عربي من مجموعة الأعمال — ${String(index + 1).padStart(2, "0")}`,
    en: `Arabic logo artwork from the supplied collection — ${String(index + 1).padStart(2, "0")}`,
  },
  categories: ["unclassified"],
  logo: true,
}));

const pdfPresentations: Array<{
  file: string;
  pages: number;
  collectionKey: string;
  collectionTitle: Record<Locale, string>;
  presentation: Record<Locale, string>;
  categories: GalleryCategory[];
}> = [
  { file: "aaj-brand-identity-dental", pages: 8, collectionKey: "aaj", collectionTitle: { ar: "AAJ Dental Studio — الهوية البصرية", en: "AAJ Dental Studio — Brand identity" }, presentation: { ar: "عرض الهوية", en: "Identity presentation" }, categories: ["brand"] },
  { file: "hadn-brand-identity-pediatric", pages: 8, collectionKey: "hadn", collectionTitle: { ar: "حَضن — هوية عيادة الأطفال", en: "HADN — Pediatric clinic identity" }, presentation: { ar: "عرض الهوية", en: "Identity presentation" }, categories: ["brand"] },
  { file: "rasikh-brand-identity", pages: 8, collectionKey: "rasikh", collectionTitle: { ar: "راسخ — الهوية البصرية", en: "RASIKH — Brand identity" }, presentation: { ar: "عرض الهوية", en: "Identity presentation" }, categories: ["brand"] },
  { file: "sukun-brand-identity", pages: 8, collectionKey: "sukun", collectionTitle: { ar: "سكون — الهوية البصرية", en: "SUKUN — Brand identity" }, presentation: { ar: "عرض الهوية", en: "Identity presentation" }, categories: ["brand"] },
  { file: "kakomen-identity-1-three-beats-ar", pages: 12, collectionKey: "kakomen", collectionTitle: { ar: "Kakomen — أربعة اتجاهات للهوية", en: "Kakomen — Four identity directions" }, presentation: { ar: "ثلاث نبضات · عربي", en: "Three Beats · Arabic" }, categories: ["brand"] },
  { file: "kakomen-identity-1-three-beats-en", pages: 12, collectionKey: "kakomen", collectionTitle: { ar: "Kakomen — أربعة اتجاهات للهوية", en: "Kakomen — Four identity directions" }, presentation: { ar: "ثلاث نبضات · إنجليزي", en: "Three Beats · English" }, categories: ["brand"] },
  { file: "kakomen-identity-2-launch-ar", pages: 12, collectionKey: "kakomen", collectionTitle: { ar: "Kakomen — أربعة اتجاهات للهوية", en: "Kakomen — Four identity directions" }, presentation: { ar: "الإطلاق · عربي", en: "Launch · Arabic" }, categories: ["brand"] },
  { file: "kakomen-identity-2-launch-en", pages: 12, collectionKey: "kakomen", collectionTitle: { ar: "Kakomen — أربعة اتجاهات للهوية", en: "Kakomen — Four identity directions" }, presentation: { ar: "الإطلاق · إنجليزي", en: "Launch · English" }, categories: ["brand"] },
  { file: "kakomen-identity-3-door-ar", pages: 12, collectionKey: "kakomen", collectionTitle: { ar: "Kakomen — أربعة اتجاهات للهوية", en: "Kakomen — Four identity directions" }, presentation: { ar: "الباب · عربي", en: "Door · Arabic" }, categories: ["brand"] },
  { file: "kakomen-identity-3-door-en", pages: 12, collectionKey: "kakomen", collectionTitle: { ar: "Kakomen — أربعة اتجاهات للهوية", en: "Kakomen — Four identity directions" }, presentation: { ar: "الباب · إنجليزي", en: "Door · English" }, categories: ["brand"] },
  { file: "kakomen-identity-4-pass-ar", pages: 12, collectionKey: "kakomen", collectionTitle: { ar: "Kakomen — أربعة اتجاهات للهوية", en: "Kakomen — Four identity directions" }, presentation: { ar: "البادج · عربي", en: "Pass · Arabic" }, categories: ["brand"] },
  { file: "kakomen-identity-4-pass-en", pages: 12, collectionKey: "kakomen", collectionTitle: { ar: "Kakomen — أربعة اتجاهات للهوية", en: "Kakomen — Four identity directions" }, presentation: { ar: "البادج · إنجليزي", en: "Pass · English" }, categories: ["brand"] },
  { file: "sekka-brand-identity", pages: 8, collectionKey: "sekka", collectionTitle: { ar: "سِكّة — هوية مستقلة", en: "SEKKA — Separate identity" }, presentation: { ar: "عرض الهوية", en: "Identity presentation" }, categories: ["brand", "experiment"] },
  { file: "mala7-logo-archive", pages: 17, collectionKey: "mala7-identity", collectionTitle: { ar: "Mala7 — أرشيف الهوية الشخصية", en: "Mala7 — Personal identity archive" }, presentation: { ar: "دليل خيارات الهوية", en: "Identity options archive" }, categories: ["experiment"] },
];

function categoriesForPage(presentation: (typeof pdfPresentations)[number], page: number): GalleryCategory[] {
  if (presentation.collectionKey === "kakomen" && page === 7) return ["brand", "social"];
  if (presentation.collectionKey === "kakomen" && (page === 8 || page === 10)) return ["brand", "campaign"];
  if (presentation.collectionKey === "kakomen" && page === 9) return ["brand", "graphic"];
  if (presentation.collectionKey === "kakomen" && page === 11) return ["brand", "interface"];
  if (presentation.collectionKey === "sekka" && page === 8) return ["brand", "interface", "experiment"];
  return presentation.categories;
}

const pdfPageItems: GalleryItem[] = pdfPresentations.flatMap((presentation) =>
  Array.from({ length: presentation.pages }, (_, index) => {
    const page = index + 1;
    const pageNumber = String(page).padStart(2, "0");
    return {
      id: `pdf-${presentation.file}-${pageNumber}`,
      src: `/assets/gallery/pdf-pages/${presentation.file}-${pageNumber}.jpg`,
      alt: {
        ar: `${presentation.collectionTitle.ar} — ${presentation.presentation.ar} — الصفحة ${pageNumber}`,
        en: `${presentation.collectionTitle.en} — ${presentation.presentation.en} — page ${pageNumber}`,
      },
      title: {
        ar: `${presentation.presentation.ar} · ص ${pageNumber}`,
        en: `${presentation.presentation.en} · p. ${pageNumber}`,
      },
      categories: categoriesForPage(presentation, page),
      shape: "page" as const,
      collection: { key: presentation.collectionKey, title: presentation.collectionTitle },
    };
  }),
);

const extraProjectItems: GalleryItem[] = [
  { id: "kakomen-identity-contact-sheet", src: "/assets/projects/archive/kakomen-identity-contact-sheet.png", title: { ar: "Kakomen — لوحة الهوية", en: "Kakomen — Identity overview" }, alt: { ar: "لوحة تلخص عناصر هوية Kakomen", en: "Overview sheet of the Kakomen identity" }, categories: ["brand"], shape: "wide", collection: { key: "kakomen", title: { ar: "Kakomen — أربعة اتجاهات للهوية", en: "Kakomen — Four identity directions" } } },
  { id: "sekka-logo-system", src: "/assets/projects/archive/sekka-logo-system.png", title: { ar: "سِكّة — صيغ الشعار", en: "SEKKA — Logo variations" }, alt: { ar: "لوحة لصيغ شعار سكة ضمن هويتها المستقلة", en: "SEKKA logo variations from its separate identity system" }, categories: ["brand", "experiment"], shape: "wide", collection: { key: "sekka", title: { ar: "سِكّة — هوية مستقلة", en: "SEKKA — Separate identity" } } },
  ...Array.from({ length: 4 }, (_, index) => {
    const option = String(index + 1).padStart(2, "0");
    return { id: `mala7-option-${option}`, src: `/assets/projects/archive/mala7/R8-option-${option}-dark.png`, title: { ar: `Mala7 — اتجاه الهوية ${index + 1}`, en: `Mala7 — Identity direction ${index + 1}` }, alt: { ar: `اتجاه ${index + 1} من مفاهيم هوية Mala7 الشخصية`, en: `Direction ${index + 1} from the Mala7 personal identity concepts` }, categories: ["experiment" as const], shape: "square" as const, collection: { key: "mala7-identity", title: { ar: "Mala7 — أرشيف الهوية الشخصية", en: "Mala7 — Personal identity archive" } } };
  }),
  { id: "mala7-wordmark-light", src: "/assets/brand/mala7-wordmark-light.png", title: { ar: "Mala7 — الشعار الفاتح", en: "Mala7 — Light wordmark" }, alt: { ar: "الشعار الفاتح لهوية Mala7 الشخصية", en: "Light wordmark from the Mala7 personal identity" }, categories: ["experiment"], shape: "wide", collection: { key: "mala7-identity", title: { ar: "Mala7 — أرشيف الهوية الشخصية", en: "Mala7 — Personal identity archive" } } },
  { id: "mala7-wordmark-dark", src: "/assets/brand/mala7-wordmark-dark.png", title: { ar: "Mala7 — الشعار الداكن", en: "Mala7 — Dark wordmark" }, alt: { ar: "الشعار الداكن لهوية Mala7 الشخصية", en: "Dark wordmark from the Mala7 personal identity" }, categories: ["experiment"], shape: "wide", collection: { key: "mala7-identity", title: { ar: "Mala7 — أرشيف الهوية الشخصية", en: "Mala7 — Personal identity archive" } } },
  { id: "mala7-icon-red", src: "/assets/brand/mala7-icon-red.png", title: { ar: "Mala7 — الرمز الشخصي", en: "Mala7 — Personal mark" }, alt: { ar: "الرمز الأحمر لهوية Mala7 الشخصية", en: "Red symbol from the Mala7 personal identity" }, categories: ["experiment"], shape: "square", collection: { key: "mala7-identity", title: { ar: "Mala7 — أرشيف الهوية الشخصية", en: "Mala7 — Personal identity archive" } } },
];

const items = [...projectItems, ...extraProjectItems, ...pdfPageItems, ...logoItems];

const filterLabels: Record<Locale, Array<{ id: "all" | GalleryCategory; label: string }>> = {
  en: [
    { id: "all", label: "All work" }, { id: "brand", label: "Brand identity" }, { id: "social", label: "Social media" },
    { id: "campaign", label: "Campaigns" }, { id: "graphic", label: "Graphic design" }, { id: "interface", label: "UI/UX & interfaces" },
    { id: "experiment", label: "Creative experiments" }, { id: "unclassified", label: "Unclassified / logo archive" },
  ],
  ar: [
    { id: "all", label: "كل الأعمال" }, { id: "brand", label: "الهويات البصرية" }, { id: "social", label: "السوشيال ميديا" },
    { id: "campaign", label: "الحملات" }, { id: "graphic", label: "التصميم الجرافيكي" }, { id: "interface", label: "واجهات وتجارب رقمية" },
    { id: "experiment", label: "تجارب إبداعية" }, { id: "unclassified", label: "غير مصنف / أرشيف الشعارات" },
  ],
};

const externalProjects = [
  {
    id: "physical-therapy-social",
    category: { ar: "السوشيال ميديا والحملات", en: "Social media & campaigns" },
    title: "Physical Therapy Rehabilitation Social Media",
    url: "https://www.behance.net/gallery/185393985/Physical-Therapy-Rehabilitation-Social-Media",
  },
  {
    id: "physiotherapy-website",
    category: { ar: "واجهات وتجارب رقمية", en: "UI/UX & interfaces" },
    title: "Physiotherapy Website Design",
    url: "https://www.behance.net/gallery/240537207/Physiotherapy-Website-Design",
  },
];

export function GallerySection({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const visibleItems = useMemo(() => filter === "all" ? items : items.filter((item) => item.categories.includes(filter)), [filter]);
  const activeItem = activeIndex === null ? null : visibleItems[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeItem && dialog && !dialog.open) dialog.showModal();
    if (!activeItem && dialog?.open) dialog.close();
  }, [activeItem]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setActiveIndex((index) => index === null ? null : (index + 1) % visibleItems.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => index === null ? null : (index - 1 + visibleItems.length) % visibleItems.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, visibleItems.length]);

  const labels = filterLabels[locale];
  const projectItemsVisible = visibleItems.filter((item) => !item.logo && !item.collection);
  const collectionItemsVisible = visibleItems.filter((item) => !item.logo && item.collection);
  const logoItemsVisible = visibleItems.filter((item) => item.logo);
  const collectionGroups = Array.from(collectionItemsVisible.reduce((groups, item) => {
    const key = item.collection!.key;
    const group = groups.get(key) ?? { title: item.collection!.title, items: [] as GalleryItem[] };
    group.items.push(item);
    groups.set(key, group);
    return groups;
  }, new Map<string, { title: Record<Locale, string>; items: GalleryItem[] }>()).entries());
  const heading = locale === "ar" ? "معرض بصري واسع" : "A visual archive";
  const description = locale === "ar"
    ? "كل الأعمال ظاهرة مباشرة — ٢٢٢ معاينة تشمل ١٥٣ صفحة من ١٤ عرض مشروع، وصور المشاريع، و٤٦ شعارًا في أرشيف غير مصنّف لحين تأكيد ملكيتها. الفلاتر لتنظيم العرض فقط."
    : "All 222 visuals appear on the page: 153 pages from 14 project decks, project artwork, and 46 logos kept in an unclassified archive until ownership is confirmed. Filters only organize the view.";
  const openLabel = locale === "ar" ? "تكبير العمل" : "View artwork larger";
  const renderItem = (item: GalleryItem) => {
    const index = visibleItems.findIndex((visibleItem) => visibleItem.id === item.id);
    return (
      <article key={item.id} className={`gallery-item gallery-item-${item.id}${item.logo ? " gallery-item-logo" : ""}${item.shape ? ` gallery-item-${item.shape}` : ""}`}>
        <button className="gallery-image-button" type="button" aria-label={`${openLabel}: ${item.alt[locale]}`} onClick={() => setActiveIndex(index)}>
          <Image src={item.src} alt={item.alt[locale]} fill unoptimized loading="lazy" sizes={item.logo ? "(max-width: 620px) 38vw, (max-width: 1000px) 24vw, 15vw" : "(max-width: 760px) 90vw, 44vw"} />
          <span className="gallery-zoom" aria-hidden="true">↗</span>
        </button>
        {!item.logo && item.title ? <div className="gallery-item-caption"><span>{item.categories.map((category) => labels.find((label) => label.id === category)?.label).filter(Boolean).slice(0, 2).join(" · ")}</span><h3>{item.title[locale]}</h3>{item.slug ? <Link href={(locale === "ar" ? "/ar" : "") + "/work/" + item.slug}>{locale === "ar" ? "تفاصيل المشروع" : "Project details"} <span aria-hidden="true">↗</span></Link> : null}</div> : null}
      </article>
    );
  };

  return (
    <section className="gallery-section" id="gallery" aria-labelledby="gallery-title">
      <div className="gallery-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-index">01</span>{locale === "ar" ? "My Gallery / معرض الأعمال" : "My Gallery / Artwork archive"}</p>
          <h2 id="gallery-title">{heading}</h2>
        </div>
        <p className="gallery-description">{description}</p>
      </div>
      <div className="gallery-toolbar" aria-label={locale === "ar" ? "تصفية الأعمال" : "Filter artwork"}>
        {labels.map((item) => (
          <button key={item.id} type="button" className={filter === item.id ? "gallery-filter is-active" : "gallery-filter"} aria-pressed={filter === item.id} onClick={() => { setFilter(item.id); setActiveIndex(null); }}>
            {item.label}
          </button>
        ))}
        <span className="gallery-count">{visibleItems.length} {locale === "ar" ? "عملًا بصريًا" : "visuals"}</span>
      </div>
      {projectItemsVisible.length ? <div className="gallery-grid">{projectItemsVisible.map(renderItem)}</div> : null}
      {collectionGroups.map(([key, group]) => <section className="gallery-collection" key={key} aria-labelledby={`gallery-collection-${key}`}>
        <div className="gallery-collection-heading">
          <span>{locale === "ar" ? `${group.items.length} صفحة / صورة ضمن المشروع` : `${group.items.length} pages / visuals in this project`}</span>
          <h3 id={`gallery-collection-${key}`}>{group.title[locale]}</h3>
        </div>
        <div className="gallery-grid">{group.items.map(renderItem)}</div>
      </section>)}
      {logoItemsVisible.length ? <>
        <div className="gallery-logo-heading">
          <p className="eyebrow"><span className="eyebrow-index">∞</span>{locale === "ar" ? "Unclassified / أرشيف بصري" : "Unclassified / Visual archive"}</p>
          <h3>{locale === "ar" ? "شعارات معروضة كأعمال بصرية" : "Logo artwork collection"}</h3>
          <p>{locale === "ar" ? "كل الشعارات المرسلة ظاهرة هنا كصور. لم تُنسب لعملاء أو مشاريع غير مؤكدة." : "Every supplied logo is shown as artwork, without assigning uncertain client or project ownership."}</p>
        </div>
        <div className="gallery-grid gallery-logo-wall">{logoItemsVisible.map(renderItem)}</div>
      </> : null}
      <div className="gallery-external-projects" aria-labelledby="gallery-external-title">
        <div className="gallery-external-heading">
          <p className="eyebrow"><span className="eyebrow-index">↗</span>{locale === "ar" ? "منشور على Behance" : "Published on Behance"}</p>
          <h3 id="gallery-external-title">{locale === "ar" ? "مشاريع إضافية" : "More project pages"}</h3>
        </div>
        <div className="gallery-external-grid">
          {externalProjects.map((project, index) => (
            <a className={`gallery-external-card gallery-external-card-${project.id}`} href={project.url} target="_blank" rel="noreferrer" key={project.id}>
              <span className="gallery-external-meta">{String(index + 1).padStart(2, "0")} / {project.category[locale]}</span>
              <strong>{project.title}</strong>
              <span className="gallery-external-cta">{locale === "ar" ? "افتح المشروع على Behance" : "Open project on Behance"}<span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </div>
      <div className="gallery-source-link">
        <span>{locale === "ar" ? "المزيد من المشاريع المنشورة" : "More published work"}</span>
        <a href="https://www.behance.net/ahmedalmalah3" target="_blank" rel="noreferrer">Behance <span aria-hidden="true">↗</span></a>
      </div>

      <dialog className="gallery-lightbox" ref={dialogRef} aria-label={locale === "ar" ? "عارض الأعمال" : "Artwork viewer"} onClose={() => setActiveIndex(null)} onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
        {activeItem && activeIndex !== null ? (
          <div className="gallery-lightbox-inner" onTouchStart={(event) => { touchStart.current = event.changedTouches[0]?.clientX ?? null; }} onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const endX = event.changedTouches[0]?.clientX;
            if (endX === undefined) return;
            const delta = endX - touchStart.current;
            if (Math.abs(delta) > 48) setActiveIndex((index) => index === null ? null : (index + (delta < 0 ? 1 : -1) + visibleItems.length) % visibleItems.length);
            touchStart.current = null;
          }}>
            <button className="gallery-lightbox-close" type="button" onClick={() => dialogRef.current?.close()} aria-label={locale === "ar" ? "إغلاق" : "Close viewer"}>×</button>
            <button className="gallery-lightbox-arrow gallery-lightbox-previous" type="button" onClick={() => setActiveIndex((index) => index === null ? null : (index - 1 + visibleItems.length) % visibleItems.length)} aria-label={locale === "ar" ? "العمل السابق" : "Previous artwork"}>←</button>
            {/* The lightbox uses an img to keep the complete source aspect ratio. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="gallery-lightbox-image" src={activeItem.src} alt={activeItem.alt[locale]} />
            <button className="gallery-lightbox-arrow gallery-lightbox-next" type="button" onClick={() => setActiveIndex((index) => index === null ? null : (index + 1) % visibleItems.length)} aria-label={locale === "ar" ? "العمل التالي" : "Next artwork"}>→</button>
            <div className="gallery-lightbox-caption"><span>{activeIndex + 1} / {visibleItems.length}</span>{activeItem.title?.[locale] ?? activeItem.alt[locale]}</div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
