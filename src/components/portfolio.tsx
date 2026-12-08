import Image from "next/image";
import Link from "next/link";
import { getProject, homeCopy, projects, type Locale, type PortfolioProject } from "@/lib/content";
import { LightboxImage } from "@/components/lightbox";
import { Reveal } from "@/components/reveal";
import { MobileMenu } from "@/components/mobile-menu";
import { GallerySection } from "@/components/gallery";
import { ToolsShowcase } from "@/components/tools-showcase";

function projectHref(locale: Locale, slug: string) {
  return (locale === "ar" ? "/ar" : "") + "/work/" + slug;
}

function LocaleLink({ locale, projectSlug }: { locale: Locale; projectSlug?: string }) {
  const href = projectSlug
    ? projectHref(locale === "ar" ? "en" : "ar", projectSlug)
    : locale === "ar" ? "/" : "/ar";
  return (
    <Link className="locale-switch" href={href} lang={locale === "ar" ? "en" : "ar"}>
      {locale === "ar" ? "English" : "عربي"}
      <span aria-hidden="true">↗</span>
    </Link>
  );
}

export function SiteHeader({ locale, projectSlug }: { locale: Locale; projectSlug?: string }) {
  const copy = homeCopy[locale];
  const root = locale === "ar" ? "/ar" : "";
  return (
    <header className="site-header">
      <Link className="brand-home" href={root || "/"} aria-label={locale === "ar" ? "أحمد الملاح - الرئيسية" : "Ahmed Al-Malah - home"}>
        <Image
          src="/assets/brand/mala7-wordmark-light.png"
          alt="Mala7"
          width={1800}
          height={720}
          priority
          unoptimized
        />
      </Link>
      <nav className="desktop-nav" aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}>
        <a href={root + "/#gallery"}>{copy.nav.gallery}</a>
        <a href={root + "/#tools"}>{copy.nav.tools}</a>
        <a href={root + "/#work"}>{copy.nav.work}</a>
        <a href={root + "/#digital"}>{copy.nav.digital}</a>
        <a href={root + "/#about"}>{copy.nav.about}</a>
        <a href={root + "/#contact"}>{copy.nav.contact}</a>
      </nav>
      <LocaleLink locale={locale} projectSlug={projectSlug} />
      <MobileMenu
        locale={locale}
        projectSlug={projectSlug}
        galleryLabel={copy.nav.gallery}
        toolsLabel={copy.nav.tools}
        workLabel={copy.nav.work}
        digitalLabel={copy.nav.digital}
        aboutLabel={copy.nav.about}
        contactLabel={copy.nav.contact}
        languageLabel={locale === "ar" ? "English" : "عربي"}
      />
    </header>
  );
}

function SectionIntro({
  index,
  label,
  title,
  description,
  inverted = false,
  titleId,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
  inverted?: boolean;
  titleId?: string;
}) {
  return (
    <div className={"section-intro" + (inverted ? " section-intro-inverted" : "")}>
      <p className="eyebrow"><span className="eyebrow-index">{index}</span>{label}</p>
      <h2 id={titleId}>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

export function EvidenceCompare({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  return (
    <div className="evidence-grid">
      <figure className="evidence-figure evidence-before">
        <LightboxImage
          src="/assets/evidence/account-before.jpg"
          alt={copy.beforeAlt}
          label={copy.openImage}
          className="evidence-image"
          width={828}
          height={829}
        />
        <figcaption>
          <span className="evidence-step">01</span>
          <span className="evidence-caption">{copy.before}</span>
          <span className="evidence-state">{locale === "ar" ? "مؤشرات متراجعة" : "Declining indicators"}</span>
        </figcaption>
      </figure>
      <figure className="evidence-figure evidence-after">
        <LightboxImage
          src="/assets/evidence/account-after.png"
          alt={copy.afterAlt}
          label={copy.openImage}
          className="evidence-image"
          width={828}
          height={829}
        />
        <figcaption>
          <span className="evidence-step">02</span>
          <span className="evidence-caption">{copy.after}</span>
          <span className="evidence-state">{locale === "ar" ? "الفترة اللاحقة" : "Later snapshot"}</span>
        </figcaption>
      </figure>
    </div>
  );
}

function ImagePanel({
  project,
  locale,
  className = "",
}: {
  project: PortfolioProject;
  locale: Locale;
  className?: string;
}) {
  if (!project.image) return null;
  return (
    <Link className={("project-image-panel " + className).trim()} href={projectHref(locale, project.slug)}>
      <Image
        src={project.image}
        alt={project.alt?.[locale] ?? project.title[locale]}
        fill
        unoptimized
        sizes="(max-width: 760px) 94vw, (max-width: 1200px) 50vw, 720px"
      />
      <span className="project-image-open" aria-hidden="true">↗</span>
    </Link>
  );
}

function ProjectLabel({ project, locale, number }: { project: PortfolioProject; locale: Locale; number?: string }) {
  return (
    <div className="project-label">
      <span className="project-label-type">{number ? number + " / " : ""}{project.category[locale]}</span>
      <h3><Link href={projectHref(locale, project.slug)}>{project.title[locale]}</Link></h3>
      <p>{project.summary[locale]}</p>
      <Link className="text-link" href={projectHref(locale, project.slug)}>
        {locale === "ar" ? "استكشف المشروع" : "Explore project"} <span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}

function BrandSpread({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const aaj = getProject("aaj-dental")!;
  const sukun = getProject("sukun")!;
  const hadn = getProject("hadn")!;
  const rasikh = getProject("rasikh")!;

  return (
    <section className="identity-section" id="identity">
      <div className="identity-heading">
        <SectionIntro index="04" label={copy.identityLabel} title={copy.identityTitle} description={copy.identityIntro} />
        <span className="section-side-note">{locale === "ar" ? "كل مشروع بلغته" : "Each project in its own language"}</span>
      </div>
      <Reveal className="identity-feature">
        <div className="identity-feature-copy">
          <ProjectLabel project={sukun} locale={locale} number="01" />
        </div>
        <ImagePanel project={sukun} locale={locale} className="identity-sukun" />
      </Reveal>
      <div className="identity-pair">
        <Reveal className="identity-card identity-card-aaj">
          <ImagePanel project={aaj} locale={locale} />
          <ProjectLabel project={aaj} locale={locale} number="02" />
        </Reveal>
        <Reveal className="identity-card identity-card-dark">
          <ImagePanel project={rasikh} locale={locale} />
          <ProjectLabel project={rasikh} locale={locale} number="03" />
        </Reveal>
        <Reveal className="identity-card identity-card-hadn">
          <ImagePanel project={hadn} locale={locale} />
          <ProjectLabel project={hadn} locale={locale} number="04" />
        </Reveal>
      </div>
    </section>
  );
}

function PosterSequence({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const graphicProjects = projects.filter((p) => p.kind === "graphic");
  return (
    <section className="poster-section" id="graphic-design">
      <SectionIntro index="06" label={copy.graphicLabel} title={copy.graphicTitle} />
      <div className="poster-sequence">
        {graphicProjects.map((item, idx) => (
          <Reveal className="poster-panel poster-green" key={item.slug}>
            <ImagePanel project={item} locale={locale} />
            <ProjectLabel project={item} locale={locale} number={String(idx + 1).padStart(2, "0")} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function PortfolioHome({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const kakomen = getProject("kakomen")!;
  const sekka = getProject("sekka-visuals")!;

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="top">
        <section className="hero-stage">
          <div className="hero-rail">
            <span>{locale === "ar" ? "أعمال مختارة" : "Selected practice"}</span>
            <span>{locale === "ar" ? "دمنهور / مصر" : "Damanhur / Egypt"}</span>
          </div>
          <div className="hero-composition">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">{copy.eyebrow}</p>
              <h1>{copy.headline}</h1>
              <p className="hero-intro">{copy.intro}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">{copy.primary}<span aria-hidden="true">↘</span></a>
                <a className="hero-secondary" href="/documents/ahmed-al-malah-cv.pdf" download>{copy.secondary}<span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <div className="hero-art" aria-label={copy.heroTag}>
              <span className="hero-art-label">{copy.heroTag}</span>
              <Image
                className="hero-portrait"
                src="/assets/brand/ahmed-portrait.webp"
                alt={locale === "ar" ? "صورة شخصية لأحمد الملاح" : "Portrait of Ahmed Al-Malah"}
                width={900}
                height={1200}
                priority
                unoptimized
              />
              <span className="hero-art-caption">{locale === "ar" ? "مواقع · هوية · محتوى" : "Web · Identity · Content"}</span>
              <span className="hero-art-number" aria-hidden="true">7</span>
            </div>
          </div>
          <div className="hero-bottom">
            <span>{locale === "ar" ? "فكرة واضحة. نظام بصري. أثر يمكن رؤيته." : "A clear idea. A visual system. Work you can see."}</span>
            <a href="#proof" aria-label={locale === "ar" ? "انتقل إلى مقارنة التحليلات" : "Jump to the analytics comparison"}><span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="proof-section" id="proof">
          <div className="proof-header">
            <div>
              <p className="eyebrow proof-eyebrow"><span className="eyebrow-index">00</span>{copy.proofKicker}</p>
              <h2>{copy.proofTitle}</h2>
            </div>
            <p className="proof-description">{copy.proofBody}</p>
          </div>
          <EvidenceCompare locale={locale} />
          <div className="proof-footnote">
            <span>FACEBOOK INSIGHTS / ORIGINAL CAPTURES</span>
            <span>{locale === "ar" ? "الصورتان محفوظتان كما وردتا" : "Source screenshots preserved as supplied"}</span>
          </div>
        </section>

        <ToolsShowcase locale={locale} />
        <GallerySection locale={locale} />

        <section className="featured-section" id="work">
          <div className="featured-heading">
            <SectionIntro index="03" label={copy.featuredEyebrow} title={copy.featuredTitle} description={copy.featuredIntro} />
            <span className="work-count">{locale === "ar" ? "١٠ مشاريع مختارة" : "10 selected projects"}</span>
          </div>
          <Reveal className="kakomen-spread">
            <div className="kakomen-meta"><span>FEATURED / BRAND IDENTITY</span><span>FOUR DIRECTIONS</span></div>
            <ImagePanel project={kakomen} locale={locale} className="kakomen-image" />
            <div className="kakomen-title">
              <span className="kakomen-index">01</span>
              <h3><Link href={projectHref(locale, kakomen.slug)}>{kakomen.title[locale]}</Link></h3>
              <p>{kakomen.summary[locale]}</p>
              <Link className="text-link text-link-light" href={projectHref(locale, kakomen.slug)}>
                {locale === "ar" ? "شاهد الاتجاهات الأربعة" : "Explore four directions"} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </Reveal>

          <BrandSpread locale={locale} />

          <section className="management-story" id="social">
            <div className="management-story-top">
              <SectionIntro index="05" label={copy.campaignsLabel} title={copy.campaignsTitle} description={copy.campaignsIntro} />
              <span className="story-mark" aria-hidden="true">7</span>
            </div>
            <Link className="management-link" href={projectHref(locale, "account-shift")}>
              <span className="management-number">01</span>
              <span className="management-link-title">{getProject("account-shift")!.title[locale]}</span>
              <span className="management-link-desc">{locale === "ar" ? "لقطتان أصليتان · نحو شهر" : "Original snapshots · about one month"}</span>
              <span className="management-arrow" aria-hidden="true">↗</span>
            </Link>
            <Reveal className="campaign-feature">
              <ImagePanel project={getProject("medical-social")!} locale={locale} className="campaign-art" />
              <ProjectLabel project={getProject("medical-social")!} locale={locale} number="02" />
            </Reveal>
          </section>

          <PosterSequence locale={locale} />

          <section className="experiment-section" id="experiments">
            <div className="experiment-heading">
              <SectionIntro index="07" label={copy.experimentsLabel} title={copy.experimentsTitle} description={sekka.summary[locale]} />
            </div>
            <Reveal className="experiment-frame">
              <Link href={projectHref(locale, sekka.slug)} className="experiment-image">
                <Image src={sekka.image!} alt={sekka.alt![locale]} fill unoptimized sizes="(max-width: 760px) 94vw, 82vw" />
                <span className="experiment-stamp">{locale === "ar" ? "مختارات" : "Selected visuals"} <span aria-hidden="true">↗</span></span>
              </Link>
              <div className="experiment-caption">
                <span>SEKKA / IDENTITY VISUALS</span>
                <Link href={projectHref(locale, sekka.slug)}>{sekka.title[locale]} <span aria-hidden="true">↗</span></Link>
              </div>
            </Reveal>
          </section>
        </section>

        <section className="digital-section" id="digital" aria-labelledby="digital-title">
          <div className="digital-heading">
            <SectionIntro index="08" titleId="digital-title" label={locale === "ar" ? "واجهات وتجارب رقمية" : "Interfaces & digital experiences"} title={locale === "ar" ? "أصمّم مواقع وتجارب رقمية." : "I design websites and digital experiences."} description={locale === "ar" ? "نماذج الواجهات المعروضة مأخوذة من الملفات المتاحة، مع إبقاء كل هوية مستقلة." : "Interface visuals shown here come from the supplied files, with each identity kept independent."} />
          </div>
          <div className="digital-grid">
            <figure className="digital-feature digital-zainstein">
              <Image src="/assets/projects/interfaces/zainstein-homepage.png" alt={locale === "ar" ? "لقطة صفحة Zainstein الرئيسية" : "Zainstein homepage screenshot"} width={1360} height={4000} unoptimized loading="lazy" />
              <figcaption><span>ZAINSTEIN / WEBSITE</span><strong>{locale === "ar" ? "هوية وتجربة موقع تعليمية" : "Educational website identity & experience"}</strong></figcaption>
            </figure>
            <figure className="digital-card digital-sekka">
              <Image src="/assets/projects/interfaces/sekka-web-interface-8.jpg" alt={locale === "ar" ? "تصور واجهة موقع سكة من عرض الهوية" : "SEKKA website interface concept from the identity deck"} width={1300} height={920} unoptimized loading="lazy" />
              <figcaption><span>SEKKA / WEB INTERFACE</span><strong>{locale === "ar" ? "تصور واجهة ضمن هوية سكة" : "Website concept within the SEKKA identity"}</strong></figcaption>
            </figure>
            <figure className="digital-card digital-kakomen">
              <Image src="/assets/projects/interfaces/kakomen-event-app-12.jpg" alt={locale === "ar" ? "تصور تطبيق الفعالية ضمن عرض Kakomen" : "Event app concept from the Kakomen presentation"} width={1300} height={920} unoptimized loading="lazy" />
              <figcaption><span>KAKOMEN / EVENT APP</span><strong>{locale === "ar" ? "تصور تطبيق الفعالية" : "Event application concept"}</strong></figcaption>
            </figure>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-aside">
            <span className="about-monogram">M<span>7</span></span>
            <span className="about-aside-label">{locale === "ar" ? "تصميم برؤية" : "Design with intent"}</span>
          </div>
          <div className="about-copy">
            <p className="eyebrow"><span className="eyebrow-index">09</span>{copy.aboutEyebrow}</p>
            <h2>{copy.aboutTitle}</h2>
            <p className="about-description">{copy.aboutBody}</p>
            <div className="focus-list">
              <span>{copy.focusOne}</span>
              <span>{copy.focusTwo}</span>
              <span>{copy.focusThree}</span>
            </div>
          </div>
          <div className="about-bottom">
            <p>{locale === "ar" ? "التقنية تخدم الفكرة، ولا تحل محلها." : "Technology serves the idea; it does not replace it."}</p>
            <p className="about-ai">{locale === "ar" ? "سير عمل إبداعي مدعوم بالذكاء الاصطناعي" : "AI-assisted creative workflows"}</p>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-copy">
            <p className="eyebrow"><span className="eyebrow-index">10</span>{copy.contactEyebrow}</p>
            <h2 id="contact-title">{copy.contactTitle}</h2>
            <p>{copy.contactBody}</p>
          </div>
          <a className="button button-primary contact-link" href="https://www.behance.net/ahmedalmalah3" target="_blank" rel="noreferrer">
            {locale === "ar" ? "تواصل عبر Behance" : "Connect on Behance"}<span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      <footer className="site-footer">
        <Link href={locale === "ar" ? "/ar" : "/"} className="footer-brand">
          <Image src="/assets/brand/mala7-wordmark-dark.png" alt="Mala7" width={1800} height={720} unoptimized />
        </Link>
        <p>{copy.footerNote}</p>
        <a href="https://www.behance.net/ahmedalmalah3" target="_blank" rel="noreferrer" className="back-top">Behance <span aria-hidden="true">↗</span></a>
      </footer>
    </>
  );
}

function AnalyticsProject({ project, locale }: { project: PortfolioProject; locale: Locale }) {
  return (
    <>
      <div className="case-intro case-analytics-intro">
        <div>
          <p className="eyebrow">{project.category[locale]}</p>
          <h1>{project.title[locale]}</h1>
        </div>
        <p>{project.summary[locale]}</p>
      </div>
      <section className="case-context">
        <p className="case-context-label">{locale === "ar" ? "السياق" : "Context"}</p>
        <p>{homeCopy[locale].proofBody}</p>
      </section>
      <div className="case-evidence"><EvidenceCompare locale={locale} /></div>
      <p className="case-caveat">{homeCopy[locale].contextNote}</p>
    </>
  );
}

function BrandProject({ project, locale }: { project: PortfolioProject; locale: Locale }) {
  return (
    <>
      <div className={"case-art case-art-" + (project.tone ?? "paper") + (project.slug === "kakomen" ? " case-art-kakomen" : "")}>
        <Image
          src={project.image!}
          alt={project.alt![locale]}
          fill
          unoptimized
          priority
          sizes="(max-width: 760px) 100vw, 82vw"
        />
        <span className="case-art-label">{project.category[locale]}</span>
      </div>
      <div className="case-body">
        <div className="case-body-heading">
          <p className="eyebrow">{locale === "ar" ? "هوية بصرية / مختارات من العمل" : "Brand identity / selected work"}</p>
          <h1>{project.title[locale]}</h1>
        </div>
        <div className="case-body-copy">
          <p>{project.summary[locale]}</p>
          {project.document ? (
            <a className="button button-primary" href={project.document[locale]} target="_blank" rel="noreferrer">
              {homeCopy[locale].viewPresentation}<span aria-hidden="true">↗</span>
            </a>
          ) : null}
          {project.documents ? (
            <div className="document-list" aria-label={locale === "ar" ? "عروض الهوية" : "Identity presentations"}>
              {project.documents.map((document, index) => (
                <a key={document.en} href={document[locale]} target="_blank" rel="noreferrer">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{document.title[locale]}</strong>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}

function VisualProject({ project, locale }: { project: PortfolioProject; locale: Locale }) {
  return (
    <>
      <div className={"visual-case visual-case-" + project.kind}>
        <div className="visual-case-heading">
          <p className="eyebrow">{project.category[locale]}</p>
          <h1>{project.title[locale]}</h1>
          <p>{project.summary[locale]}</p>
        </div>
        <div className="visual-case-art">
          <LightboxImage
            src={project.image!}
            alt={project.alt![locale]}
            label={homeCopy[locale].openImage}
            className="visual-case-image"
            width={1800}
            height={1200}
          />
        </div>
      </div>
      {project.kind === "experiment" ? (
        <p className="case-caveat">{locale === "ar" ? "يعرض هذا الجزء مختارات من الهوية البصرية فقط." : "This feature presents selected identity visuals only."}</p>
      ) : null}
    </>
  );
}

export function PortfolioProjectPage({ locale, project }: { locale: Locale; project: PortfolioProject }) {
  const copy = homeCopy[locale];
  const related = projects.filter((item) => item.slug !== project.slug && item.kind === project.kind).slice(0, 2);
  return (
    <>
      <SiteHeader locale={locale} projectSlug={project.slug} />
      <main className={"project-page project-page-" + project.kind} id="top">
        <div className="project-back">
          <Link href={locale === "ar" ? "/ar#work" : "/#work"}>← {copy.backToWork}</Link>
          <span>{copy.projectLabel} / {project.category[locale]}</span>
        </div>
        {project.kind === "analytics" ? (
          <AnalyticsProject project={project} locale={locale} />
        ) : project.kind === "brand" ? (
          <BrandProject project={project} locale={locale} />
        ) : (
          <VisualProject project={project} locale={locale} />
        )}
        {related.length ? (
          <section className="related-projects">
            <p className="eyebrow">{copy.relatedTitle}</p>
            <div className="related-links">
              {related.map((item) => (
                <Link key={item.slug} href={projectHref(locale, item.slug)}>
                  <span>{item.category[locale]}</span>
                  <strong>{item.title[locale]}</strong>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </main>
      <footer className="site-footer">
        <Link href={locale === "ar" ? "/ar" : "/"} className="footer-brand">
          <Image src="/assets/brand/mala7-wordmark-dark.png" alt="Mala7" width={1800} height={720} unoptimized />
        </Link>
        <p>{copy.footerNote}</p>
        <Link className="back-top" href={locale === "ar" ? "/ar" : "/"}>{copy.backToWork} <span aria-hidden="true">↗</span></Link>
      </footer>
    </>
  );
}
