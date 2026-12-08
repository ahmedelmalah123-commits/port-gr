import Image from "next/image";
import type { Locale } from "@/lib/content";

type ToolGroupId = "ai" | "design" | "video" | "social" | "development" | "data";
type ConceptIconName =
  | "brain"
  | "agent"
  | "prompt"
  | "vision"
  | "rest"
  | "sql"
  | "workflow"
  | "webhook"
  | "integration"
  | "ps"
  | "ai_adobe"
  | "id"
  | "pr"
  | "ae"
  | "xd";
type Tool = { name: string; logo?: string; conceptIcon?: ConceptIconName; description: Record<Locale, string> };
type ToolGroup = { id: ToolGroupId; title: Record<Locale, string>; tools: Tool[]; note?: Record<Locale, string> };

const groups: ToolGroup[] = [
  { id: "ai", title: { ar: "الذكاء الاصطناعي التوليدي", en: "AI & Generative AI" }, tools: [
    { name: "ChatGPT", logo: "/assets/tools/chatgpt.svg", description: { ar: "مساعد ذكاء اصطناعي للمحادثة والعمل مع النصوص.", en: "Conversational AI assistant for text and research workflows." } },
    { name: "Higgsfield AI", logo: "/assets/tools/higgsfield.png", description: { ar: "منصة لتوليد الصور والفيديو بالذكاء الاصطناعي.", en: "AI image and video generation platform." } },
    { name: "Cursor", logo: "/assets/tools/cursor.svg", description: { ar: "محرر برمجي مدعوم بالذكاء الاصطناعي.", en: "AI-assisted code editor." } },
    { name: "LLMs", conceptIcon: "brain", description: { ar: "نماذج لغوية كبيرة وتقنيات مبنية عليها.", en: "Large language models and related workflows." } },
    { name: "AI Agents", conceptIcon: "agent", description: { ar: "وكلاء ذكاء اصطناعي لتنفيذ مهام متعددة الخطوات.", en: "AI agents for multi-step task workflows." } },
    { name: "Prompt Engineering", conceptIcon: "prompt", description: { ar: "تصميم وتحسين تعليمات النماذج اللغوية.", en: "Designing and refining instructions for language models." } },
    { name: "Computer Vision", conceptIcon: "vision", description: { ar: "تقنيات فهم الصور والمحتوى المرئي.", en: "Techniques for interpreting images and visual content." } },
  ], note: { ar: "Integrity غير مضاف لحين تحديد المنتج المقصود.", en: "Integrity is omitted until the exact product is identified." } },
  { id: "design", title: { ar: "التصميم الجرافيكي وواجهات المستخدم (Adobe & UI)", en: "UI/UX & Graphic Design (Adobe & UI)" }, tools: [
    { name: "Adobe Photoshop", conceptIcon: "ps", description: { ar: "تعديل الصور، الدمج البصري، وتصميم إعلانات السوشيال ميديا.", en: "Photo retouching, compositing, and social media artwork." } },
    { name: "Adobe Illustrator", conceptIcon: "ai_adobe", description: { ar: "تصميم الشعارات، الهويات البصرية، والرسوم المتجهة.", en: "Logos, brand identities, and vector illustration." } },
    { name: "Adobe InDesign", conceptIcon: "id", description: { ar: "تصميم المطبوعات، الكتيبات، وملفات العرض الاحترافية.", en: "Editorial layouts, brand books, and print-ready documents." } },
    { name: "Adobe XD", conceptIcon: "xd", description: { ar: "تصميم واجهات المستخدم وتجربة الاستخدام.", en: "UI/UX design and interactive wireframing." } },
    { name: "Figma", logo: "/assets/tools/figma.svg", description: { ar: "تصميم الواجهات والنماذج الأولية التفاعلية.", en: "Interface design and interactive prototyping." } },
    { name: "Canva", logo: "/assets/tools/canva.svg", description: { ar: "تصميم محتوى بصري وتحريره.", en: "Visual content design and editing." } },
  ] },
  { id: "video", title: { ar: "الفيديو والموشن جرافيك", en: "Video & Motion" }, tools: [
    { name: "Adobe Premiere Pro", conceptIcon: "pr", description: { ar: "مونتاج الفيديو وتحرير المحتوى المرئي.", en: "Video editing and visual storytelling." } },
    { name: "Adobe After Effects", conceptIcon: "ae", description: { ar: "الموشن جرافيك، المؤثرات البصرية، وتحريك الشعارات.", en: "Motion graphics, visual effects, and logo animation." } },
  ] },
  { id: "social", title: { ar: "السوشيال ميديا والتسويق", en: "Social Media & Marketing" }, tools: [], note: { ar: "لم تُذكر أدوات محددة لهذه المجموعة.", en: "No specific tools were named for this group." } },
  { id: "development", title: { ar: "البرمجة والتطوير والأتمتة", en: "Development & Automation" }, tools: [
    { name: "Python", logo: "/assets/tools/python.svg", description: { ar: "لغة برمجة متعددة الاستخدامات.", en: "General-purpose programming language." } },
    { name: "JavaScript", logo: "/assets/tools/javascript.svg", description: { ar: "لغة برمجة للويب وتطبيقاته.", en: "Programming language for the web and its applications." } },
    { name: "HTML5", logo: "/assets/tools/html5.svg", description: { ar: "لغة بناء محتوى صفحات الويب.", en: "Markup language for web page content." } },
    { name: "CSS3", logo: "/assets/tools/css3.svg", description: { ar: "تنسيق وتصميم واجهات الويب.", en: "Styling and layout for web interfaces." } },
    { name: "React", logo: "/assets/tools/react.svg", description: { ar: "مكتبة لبناء واجهات المستخدم.", en: "Library for building user interfaces." } },
    { name: "Vite", logo: "/assets/tools/vite.svg", description: { ar: "أداة تطوير وبناء تطبيقات الويب.", en: "Development and build tool for web applications." } },
    { name: "Node.js", logo: "/assets/tools/nodejs.svg", description: { ar: "بيئة تشغيل JavaScript على الخادم.", en: "JavaScript runtime for server-side applications." } },
    { name: "Dart", logo: "/assets/tools/dart.svg", description: { ar: "لغة برمجة لتطبيقات متعددة المنصات.", en: "Programming language for multiplatform applications." } },
    { name: "Flutter", logo: "/assets/tools/flutter.svg", description: { ar: "إطار لبناء تطبيقات متعددة المنصات.", en: "Framework for building multiplatform applications." } },
    { name: "REST APIs", conceptIcon: "rest", description: { ar: "واجهات ربط تعتمد نمط REST.", en: "Interfaces that follow REST conventions." } },
    { name: "Git", logo: "/assets/tools/git.svg", description: { ar: "نظام لإدارة إصدارات الشيفرة.", en: "Version control system for source code." } },
    { name: "GitHub", logo: "/assets/tools/github.svg", description: { ar: "استضافة الشيفرة والتعاون عليها.", en: "Code hosting and collaboration platform." } },
    { name: "Workflow Automation", conceptIcon: "workflow", description: { ar: "أتمتة تسلسل الخطوات المتكررة.", en: "Automation of repeatable multi-step workflows." } },
    { name: "Webhooks", conceptIcon: "webhook", description: { ar: "إشعارات آلية بين الخدمات عند وقوع حدث.", en: "Automated service notifications triggered by events." } },
    { name: "API Integrations", conceptIcon: "integration", description: { ar: "ربط الخدمات والأنظمة عبر واجهات APIs.", en: "Connecting services and systems through APIs." } },
  ] },
  { id: "data", title: { ar: "البيانات والتحليلات", en: "Data & Analytics" }, tools: [
    { name: "SQL", conceptIcon: "sql", description: { ar: "لغة الاستعلام عن قواعد البيانات.", en: "Language for querying relational databases." } },
    { name: "DuckDB", logo: "/assets/tools/duckdb.svg", description: { ar: "قاعدة بيانات تحليلية مدمجة.", en: "Embedded analytical database." } },
    { name: "Apache Arrow", logo: "/assets/tools/apache-arrow.svg", description: { ar: "صيغة وأدوات لتبادل البيانات بكفاءة.", en: "Columnar format and tooling for efficient data exchange." } },
  ] },
];

function ConceptIcon({ icon }: { icon: NonNullable<Tool["conceptIcon"]> }) {
  const base = { viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  switch (icon) {
    case "brain": return <svg {...base}><path d="M24 8a7 7 0 0 0-13-3 7 7 0 0 0-3 12 7 7 0 0 0 4 12 7 7 0 0 0 12 5z"/><path d="M24 8a7 7 0 0 1 13-3 7 7 0 0 1 3 12 7 7 0 0 1-4 12 7 7 0 0 1-12 5zM24 8v28M14 14c4 0 5 3 5 6m15-6c-4 0-5 3-5 6M14 27c4 0 5 2 5 5m15-5c-4 0-5 2-5 5"/></svg>;
    case "agent": return <svg {...base}><path d="M24 8V4m-4 0h8M12 17h24a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V21a4 4 0 0 1 4-4Z"/><circle cx="18" cy="27" r="2"/><circle cx="30" cy="27" r="2"/><path d="M18 33c3 3 9 3 12 0"/></svg>;
    case "prompt": return <svg {...base}><path d="m25 5 3.2 10.8L39 19l-10.8 3.2L25 33l-3.2-10.8L11 19l10.8-3.2L25 5Z"/><path d="m12 31 1.7 5.3L19 38l-5.3 1.7L12 45l-1.7-5.3L5 38l5.3-1.7L12 31Zm24-27 1.4 4.6L42 10l-4.6 1.4L36 16l-1.4-4.6L30 10l4.6-1.4L36 4Z"/></svg>;
    case "vision": return <svg {...base}><path d="M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24Z"/><circle cx="24" cy="24" r="6"/><circle cx="24" cy="24" r="1"/></svg>;
    case "rest": return <svg {...base}><circle cx="24" cy="9" r="4"/><circle cx="10" cy="35" r="4"/><circle cx="38" cy="35" r="4"/><path d="m22 13-10 18m14-18 10 18M14 35h20"/></svg>;
    case "sql": return <svg {...base}><ellipse cx="24" cy="10" rx="15" ry="5"/><path d="M9 10v12c0 3 7 5 15 5s15-2 15-5V10m-30 6c0 3 7 5 15 5s15-2 15-5M9 22v12c0 3 7 5 15 5s15-2 15-5V22"/></svg>;
    case "workflow": return <svg {...base}><rect x="4" y="5" width="13" height="10" rx="2"/><rect x="31" y="33" width="13" height="10" rx="2"/><rect x="31" y="5" width="13" height="10" rx="2"/><path d="M17 10h6a8 8 0 0 1 8 8v15M10 15v15a8 8 0 0 0 8 8h13"/></svg>;
    case "webhook": return <svg {...base}><circle cx="24" cy="24" r="4"/><circle cx="10" cy="10" r="4"/><circle cx="38" cy="10" r="4"/><circle cx="10" cy="38" r="4"/><circle cx="38" cy="38" r="4"/><path d="m13 13 8 8m14-8-8 8m-14 14 8-8m14 8-8-8"/></svg>;
    case "integration": return <svg {...base}><path d="M18 8v11m12-11v11M14 19h20v5a10 10 0 0 1-10 10h0a10 10 0 0 1-10-10v-5Zm10 15v9"/></svg>;
    case "ps": return <AdobeBadge label="Ps" bg="#001E36" fg="#31A8FF" />;
    case "ai_adobe": return <AdobeBadge label="Ai" bg="#330000" fg="#FF9A00" />;
    case "id": return <AdobeBadge label="Id" bg="#49021F" fg="#FF3366" />;
    case "pr": return <AdobeBadge label="Pr" bg="#00005B" fg="#9999FF" />;
    case "ae": return <AdobeBadge label="Ae" bg="#00005B" fg="#9999FF" />;
    case "xd": return <AdobeBadge label="Xd" bg="#470137" fg="#FF61F6" />;
  }
}

function AdobeBadge({ label, bg, fg }: { label: string; bg: string; fg: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="10" fill={bg} stroke={fg} strokeWidth="2" />
      <text x="24" y="30" textAnchor="middle" fill={fg} fontSize="19" fontWeight="700" fontFamily="system-ui, -apple-system, sans-serif">
        {label}
      </text>
    </svg>
  );
}

export function ToolsShowcase({ locale }: { locale: Locale }) {
  const heading = locale === "ar" ? "أدوات وتقنيات أستخدمها" : "Tools & technologies I use";
  const intro = locale === "ar"
    ? "الشعارات الأصلية ظاهرة مباشرة، والتقنيات والمفاهيم التي لا تملك شعارًا رسميًا مميزة كأيقونات توضيحية."
    : "Original product marks are shown directly. Technologies and concepts without official logos use distinct illustrative icons.";

  return (
    <section className="tools-section" id="tools" aria-labelledby="tools-title">
      <div className="tools-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-index">02</span>{locale === "ar" ? "Tools I Use / الأدوات" : "Tools I Use / Working toolkit"}</p>
          <h2 id="tools-title">{heading}</h2>
        </div>
        <p className="tools-description">{intro}</p>
      </div>
      <div className="tools-groups">
        {groups.map((group, groupIndex) => (
          <section className={`tools-group tools-group-${group.id}`} key={group.id} aria-labelledby={`tools-${group.id}`}>
            <h3 id={`tools-${group.id}`}><span>{String(groupIndex + 1).padStart(2, "0")}</span>{group.title[locale]}</h3>
            {group.tools.length ? <div className="tool-wall">
              {group.tools.map((tool) => (
                <article className={`tool-mark tool-mark-${group.id}${tool.logo?.includes("apache-arrow") ? " tool-mark-wide-logo" : ""}`} key={tool.name} title={tool.description[locale]}>
                  <div className="tool-mark-icon">
                    {tool.logo ? <Image src={tool.logo} alt="" width={64} height={64} unoptimized /> : tool.conceptIcon ? <ConceptIcon icon={tool.conceptIcon} /> : null}
                  </div>
                  <h4>{tool.name}</h4>
                  <p>{tool.description[locale]}</p>
                  {!tool.logo ? <span className="tool-mark-kind">{locale === "ar" ? "تقنية / مفهوم" : "Technology / concept"}</span> : null}
                </article>
              ))}
            </div> : <p className="tools-empty">{group.note?.[locale]}</p>}
            {group.note && group.tools.length ? <p className="tools-note">{group.note[locale]}</p> : null}
          </section>
        ))}
      </div>
    </section>
  );
}
