"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import SectionDivider from "@/components/SectionDivider";
import { buildWhatsAppLink } from "@/components/WhatsAppButton";
import { appendUtmSuffix } from "@/lib/utm";
import team from "@/data/team.json";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Team() {
  if (team.length === 0) return null;

  return (
    <section className="bg-white px-6 py-24">
      <motion.div
        className="mx-auto max-w-6xl text-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="font-heading text-3xl text-navy">Nuestro equipo</h2>
        <SectionDivider />
        <p className="mx-auto mt-4 max-w-md text-sm text-text/60">
          Asesores de Seven Real Estate, listos para acompañarte en tu
          próxima operación.
        </p>

        <motion.div
          className="mt-12 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {team.map((member) => (
            <motion.div
              key={member.id}
              variants={item}
              className="flex flex-col items-center border border-navy/10 bg-cream/40 p-6 text-center"
            >
              <div className="relative aspect-square w-full max-w-[120px] overflow-hidden rounded-full">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </div>
              <p className="mt-4 font-heading text-base text-navy">
                {member.name}
              </p>
              {member.bio && (
                <p className="mt-2 text-sm leading-relaxed text-text/70">
                  {member.bio}
                </p>
              )}
              <a
                href={buildWhatsAppLink(
                  `Hola ${member.name.split(" ")[0]}, me gustaría más información sobre sus propiedades.`,
                  member.whatsapp
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  const message = appendUtmSuffix(
                    `Hola ${member.name.split(" ")[0]}, me gustaría más información sobre sus propiedades.`
                  );
                  window.open(
                    buildWhatsAppLink(message, member.whatsapp),
                    "_blank",
                    "noopener,noreferrer"
                  );
                }}
                className="mt-5 inline-block border border-navy px-5 py-2 text-xs tracking-wide text-navy transition-colors hover:bg-navy hover:text-cream"
              >
                CONTACTAR POR WHATSAPP
              </a>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
