import Image from "next/image";
import Link from "next/link";
import { getFeaturedProperties, getZones } from "@/lib/data";
import { InvestorModeProvider } from "@/components/InvestorModeContext";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import ValueProposition from "@/components/ValueProposition";
import FeaturedPropertiesSection from "@/components/FeaturedPropertiesSection";
import ZoneIntelligence from "@/components/ZoneIntelligence";
import SectionDivider from "@/components/SectionDivider";
import ConversionForm from "@/components/ConversionForm";
import Testimonials from "@/components/Testimonials";
import Team from "@/components/Team";
import Reveal from "@/components/Reveal";
import { YEARS_OF_EXPERIENCE, TRUST_BAR } from "@/lib/content";

export default async function HomePage() {
  const featured = await getFeaturedProperties();
  const zones = await getZones();

  return (
    <main>
      <InvestorModeProvider>
        <HeroSection />
        <TrustBar />
        <ValueProposition />
        <FeaturedPropertiesSection properties={featured} />
      </InvestorModeProvider>

      <ZoneIntelligence zones={zones} />

      {/* Dirección y Gestión */}
      <section className="bg-navy px-6 py-24 text-cream">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2 className="font-heading text-3xl">Dirección y Gestión</h2>
          <SectionDivider dark />
          <p className="mx-auto mt-4 max-w-xl text-cream/80">
            Una mirada financiera antes que inmobiliaria: Seven Real Estate
            está dirigida por Sonia García y Diego Rojas, con más de{" "}
            {TRUST_BAR.realEstateYears} años en el rubro y más de{" "}
            {TRUST_BAR.propertiesManaged.toLocaleString("es-PY")} propiedades
            gestionadas en Asunción, Gran Asunción y Ciudad del Este.
          </p>

          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-10">
            <div>
              <div className="relative mx-auto aspect-[3/4] w-full max-w-[220px] overflow-hidden">
                <Image
                  src="/images/sonia-garcia.jpg"
                  alt="Sonia García, Directora de Seven Real Estate"
                  fill
                  sizes="220px"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-4 font-heading text-lg">Sonia García</p>
              <p className="mt-1 text-sm text-cream/70">
                Contadora y Analista Financiera, con{" "}
                {YEARS_OF_EXPERIENCE
                  ? `+${YEARS_OF_EXPERIENCE} años`
                  : "amplia trayectoria"}{" "}
                gerenciando negocios en distintos rubros.
              </p>
            </div>
            <div>
              <div className="relative mx-auto aspect-[3/4] w-full max-w-[220px] overflow-hidden">
                <Image
                  src="/images/diego-rojas.jpg"
                  alt="Diego Rojas, Director de Seven Real Estate"
                  fill
                  sizes="220px"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-4 font-heading text-lg">Diego Rojas</p>
              <p className="mt-1 text-sm text-cream/70">
                Contador Auditor con más de 15 años en finanzas y dirección
                de empresas antes de llegar a los bienes raíces.
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="relative mx-auto aspect-[3/4] w-full max-w-[220px] overflow-hidden">
                <Image
                  src="/images/maira-lovera.jpg"
                  alt="Maira Lovera, Broker Manager de Seven Real Estate"
                  fill
                  sizes="220px"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-4 font-heading text-lg">Maira Lovera</p>
              <p className="mt-1 text-sm text-cream/70">
                Broker Manager, con más de 6 años en el rubro inmobiliario
                acompañando y formando a cada asesor del equipo.
              </p>
            </div>
          </div>

          <Link
            href="/sobre-mi"
            className="mt-12 inline-block border border-cream px-6 py-3 text-sm tracking-wide text-cream transition-colors hover:bg-cream hover:text-navy"
          >
            CONOCER MÁS
          </Link>
        </Reveal>
      </section>

      <Team />

      <Testimonials />

      {/* Form de conversión mid-page */}
      <section className="bg-white px-6 py-16 text-center">
        <Reveal>
          <h2 className="font-heading text-2xl text-navy">
            Recibí oportunidades antes de que lleguen al mercado
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-text/60">
            Análisis de zona + propiedades que coinciden con tu objetivo,
            directo a tu WhatsApp.
          </p>
          <div className="mx-auto mt-6 max-w-md text-left">
            <ConversionForm />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
