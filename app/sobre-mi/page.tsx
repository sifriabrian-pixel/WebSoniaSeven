import type { Metadata } from "next";
import Image from "next/image";
import SectionDivider from "@/components/SectionDivider";
import Team from "@/components/Team";
import { WhatsAppInline } from "@/components/WhatsAppButton";
import { SITE_URL, SITE_NAME } from "@/lib/seo";
import { YEARS_OF_EXPERIENCE, TRUST_BAR } from "@/lib/content";

const TITLE = "Sobre Nosotros";
const DESCRIPTION =
  "Conocé a Seven Real Estate, oficina dirigida por Sonia García y Diego Rojas, con más de 9 años en el rubro y más de 3.100 propiedades gestionadas en Asunción, Paraguay.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/sobre-mi` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/sobre-mi`,
    siteName: SITE_NAME,
    locale: "es_PY",
    type: "profile",
    images: [{ url: "/images/sonia-garcia.jpg", width: 1200, height: 1500 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/sonia-garcia.jpg"],
  },
};

const VALUE_TAGS = [
  "Responsabilidad",
  "Honestidad",
  "Ética Profesional",
  "Análisis Financiero",
  "Inversiones",
];

export default function AboutPage() {
  return (
    <main className="pb-24 pt-32">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <Image
            src="/images/sonia-garcia.jpg"
            alt="Sonia García, Directora de Seven Real Estate"
            fill
            className="object-cover object-top"
          />
        </div>
        <div>
          <span className="text-xs tracking-[0.4em] text-gold">
            SOBRE NOSOTROS
          </span>
          <h1 className="mt-2 font-serif text-3xl text-navy">
            Seven Real Estate
          </h1>
          <p className="mt-1 text-sm text-text/60">
            Dirigida por Sonia García y Diego Rojas · Asunción, Paraguay
          </p>
          <SectionDivider center={false} />
          <p className="mt-4 leading-relaxed text-text/80">
            Tenemos más de {TRUST_BAR.realEstateYears} años en el rubro
            inmobiliario. Fuimos parte de franquicias internacionales y
            estuvimos siempre entre los primeros lugares del ranking. En
            ese tiempo gestionamos más de{" "}
            {TRUST_BAR.propertiesManaged.toLocaleString("es-PY")}{" "}
            propiedades y vendimos más de USD{" "}
            {TRUST_BAR.dollarsSoldMillions} millones.
          </p>
          <p className="mt-4 leading-relaxed text-text/80">
            Nos dirige Sonia García, Contadora y Analista Financiera con{" "}
            {YEARS_OF_EXPERIENCE
              ? `+${YEARS_OF_EXPERIENCE} años de trayectoria`
              : "amplia trayectoria"}{" "}
            gerenciando negocios en distintos rubros. Esa formación le da al
            equipo una ventaja única: entendemos el valor real de cada
            inversión inmobiliaria, no solo sus metros cuadrados.
          </p>
          <p className="mt-4 leading-relaxed text-text/80">
            Asesoramos en compra, venta e inversión de propiedades en
            Paraguay, con foco en el segmento de ticket alto en Asunción,
            Gran Asunción y Ciudad del Este. Te acompañamos con
            responsabilidad, honestidad y ética profesional en cada
            operación.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {VALUE_TAGS.map((tag) => (
              <span
                key={tag}
                className="border border-gold/40 bg-gold/10 px-4 py-2 text-xs tracking-wide text-navy"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div className="relative aspect-[4/5] w-full overflow-hidden md:order-2">
          <Image
            src="/images/diego-rojas.jpg"
            alt="Diego Rojas, Director de Seven Real Estate"
            fill
            className="object-cover object-top"
          />
        </div>
        <div className="md:order-1">
          <span className="text-xs tracking-[0.4em] text-gold">
            CODIRECTOR
          </span>
          <h2 className="mt-2 font-serif text-3xl text-navy">Diego Rojas</h2>
          <p className="mt-1 text-sm text-text/60">
            Director de Seven Real Estate
          </p>
          <SectionDivider center={false} />
          <p className="mt-4 leading-relaxed text-text/80">
            Desde hace {TRUST_BAR.realEstateYears} años dirige la
            inmobiliaria, y en ese tiempo, como oficina, vendieron más de{" "}
            {TRUST_BAR.propertiesManaged.toLocaleString("es-PY")} inmuebles
            por más de USD {TRUST_BAR.dollarsSoldMillions} millones.
          </p>
          <p className="mt-4 leading-relaxed text-text/80">
            Antes de llegar a los bienes raíces trabajó más de 15 años en
            finanzas y dirección de empresas: gerente administrativo y
            financiero en compañías líderes del Paraguay, controller
            ejecutivo de grupos industriales, y auditor y consultor de
            empresas. Esa experiencia la lleva a cada operación: análisis
            financiero, negociación y visión de inversión.
          </p>
          <p className="mt-4 leading-relaxed text-text/80">
            Lo que más lo motiva es formar personas. Desarrolló asesores
            que hoy son top producers, y construyó un equipo que pone al
            cliente primero. Es Licenciado en Ciencias Contables y Auditor
            Contador, y Máster en Gestión de Negocios.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-20 grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <Image
            src="/images/maira-lovera.jpg"
            alt="Maira Lovera, Broker Manager de Seven Real Estate"
            fill
            className="object-cover object-top"
          />
        </div>
        <div>
          <span className="text-xs tracking-[0.4em] text-gold">
            BROKER MANAGER
          </span>
          <h2 className="mt-2 font-serif text-3xl text-navy">Maira Lovera</h2>
          <p className="mt-1 text-sm text-text/60">
            Broker Manager de Seven Real Estate
          </p>
          <SectionDivider center={false} />
          <p className="mt-4 leading-relaxed text-text/80">
            Hace más de 6 años se dedica al rubro inmobiliario. Antes de
            llegar a la gestión hizo el camino completo como asesora
            inmobiliaria: captación, negociación y cierre de operaciones.
            Esa experiencia en campo la lleva al día a día del equipo:
            conoce cada etapa del proceso y guía a los asesores con
            criterio práctico.
          </p>
          <p className="mt-4 leading-relaxed text-text/80">
            Como Broker Manager, su foco es ayudar, acompañar y crecer
            junto a cada asesor, desde su primer día hasta que consolida su
            carrera. Los acompaña en captaciones y visitas, con
            capacitación constante y foco en el cliente.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-6">
        <h2 className="font-heading text-2xl text-navy">Trayectoria</h2>
        <SectionDivider center={false} />
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="bg-white p-6">
            <p className="font-serif text-3xl text-gold">
              +{TRUST_BAR.realEstateYears}
            </p>
            <p className="mt-1 text-sm text-text/70">
              Años en el rubro inmobiliario
            </p>
          </div>
          <div className="bg-white p-6">
            <p className="font-serif text-3xl text-gold">
              +{TRUST_BAR.propertiesManaged.toLocaleString("es-PY")}
            </p>
            <p className="mt-1 text-sm text-text/70">
              Propiedades gestionadas
            </p>
          </div>
          <div className="bg-white p-6">
            <p className="font-serif text-3xl text-gold">
              +USD {TRUST_BAR.dollarsSoldMillions}M
            </p>
            <p className="mt-1 text-sm text-text/70">Vendidos</p>
          </div>
          <div className="bg-white p-6">
            <p className="font-serif text-2xl text-gold">
              Sonia García, Diego Rojas &amp; Maira Lovera
            </p>
            <p className="mt-1 text-sm text-text/70">
              Dirección y gestión de Seven Real Estate
            </p>
          </div>
          <div className="bg-white p-6">
            <p className="font-serif text-3xl text-gold">ASU</p>
            <p className="mt-1 text-sm text-text/70">
              Asunción, Gran Asunción y Ciudad del Este
            </p>
          </div>
        </div>
      </section>

      <Team />

      <section className="mx-auto mt-20 max-w-6xl px-6 text-center">
        <h2 className="font-heading text-2xl text-navy">
          Trabajemos juntos en tu próxima operación
        </h2>
        <SectionDivider />
        <WhatsAppInline
          message="Hola equipo de Seven, quiero conocer más sobre sus servicios."
          className="mt-4 inline-block bg-navy px-8 py-3 text-sm tracking-wide text-cream transition-colors hover:bg-navy-dark"
        >
          CONTACTAR POR WHATSAPP
        </WhatsAppInline>
      </section>
    </main>
  );
}
