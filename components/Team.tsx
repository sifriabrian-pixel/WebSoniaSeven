"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import SectionDivider from "@/components/SectionDivider";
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
        className="mx-auto max-w-5xl text-center"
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
          className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {team.map((member) => (
            <motion.div key={member.id} variants={item} className="text-center">
              <div className="relative mx-auto aspect-square w-full max-w-[160px] overflow-hidden rounded-full">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-sm font-medium text-navy">
                {member.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
