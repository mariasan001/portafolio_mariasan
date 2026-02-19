import PortfolioNav from "@/components/Nav/PortfolioNav";
import Hero from "@/components/Hero/Hero";
import ProjectsShowcase from "@/components/ProjectsShowcase/ProjectsShowcase";
import AboutSection from "@/components/AboutSection/AboutSection";
import ToolboxSection from "@/components/ToolboxSection/ToolboxSection";
import ProcessSection from "@/components/ProcessSection/ProcessSection";
import FooterSection from "@/components/FooterSection/FooterSection";

const PROJECTS = [
  {
    id: "dabook",
    title: "DaBook",
    subtitle: "Ecosistema creativo construido desde idea hasta producción",
    description:
      "Participé desde el levantamiento del concepto y definición del producto hasta el diseño de prototipos y arquitectura frontend. DaBook es un ecosistema para artistas que integra CV público por secciones, rider técnico configurable, artículos, cursos y tienda en línea. Un sistema modular pensado para publicar, posicionar y monetizar en un solo entorno digital.",
    tags: [
      "Product Definition",
      "Prototipado",
      "Next.js",
      "Arquitectura modular",
      "Marketplace",
    ],
    image: "/img/img_dabook.png",
    href: "https://github.com/mariasan001/da_book_front",
  },
  {
    id: "portal",
    title: "Portal de Servicios",
    subtitle: "Ventanilla digital institucional diseñada desde cero",
    description:
      "Involucrada desde el análisis inicial y planteamiento del sistema hasta la definición de flujos, estructura de módulos y desarrollo frontend. Plataforma institucional con formularios dinámicos, validación, carga de documentos y seguimiento de estatus. Diseñada para escalar con nuevos trámites sin comprometer la arquitectura.",
    tags: [
      "Levantamiento funcional",
      "UX institucional",
      "Form Engine",
      "Next.js",
    ],
    image: "/img/img_porta.png",
    href: "https://github.com/mariasan001/app_portal_usuario",
  },
  {
    id: "credibridge",
    title: "Credibridge",
    subtitle: "Ecosistema web + app móvil para operación financiera",
    description:
      "Participé en la conceptualización, definición de experiencia, prototipado y desarrollo frontend del sistema. Plataforma web administrativa y aplicación móvil para usuarios con gestión de pagos, ofertas financieras, chat y operación por roles (admin, gestor, financiera y usuario).",
    tags: ["Web + Mobile", "Roles", "Fintech", "UX"],
    image: "/img/img_credi.png",
    href: "/proyectos/credibridge",
  },
] as const;

export default function HomePage() {
  return (
    <main id="top">
      <PortfolioNav />
      <div style={{ paddingTop: 90 }}>
        <Hero
          name="Hola, soy Maria Sandoval"
          title={
            <>
              Detrás de cada <span className="accent">pixel</span> hay una
              intención.
            </>
          }
          subtitle="Next.js · TypeScript · Vue · UI/UX · Web & Mobile"
          value="Construyo experiencias digitales donde el diseño y el código hablan el mismo idioma."
          primaryLabel="Ver proyectos"
          primaryHref="#projects"
          secondaryLabel="WhatsApp"
          secondaryHref="https://wa.me/5217292324754?text=Hola%20Mar%C3%ADa%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20platicar%20contigo."
          links={[
            {
              label: "GitHub",
              href: "https://github.com/mariasan001",
              external: true,
            },
          ]}
        />

        <ProjectsShowcase projects={PROJECTS} />

        <AboutSection />
        <ToolboxSection />
        <ProcessSection />
        <FooterSection
          name="María Sandoval"
          email="sagma001@gmail.com"
          github="https://github.com/mariasan001"
          whatsapp="5217292324754"
        />
      </div>
    </main>
  );
}
