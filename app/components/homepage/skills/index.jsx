"use client";

import { motion } from "framer-motion";
import {
  FaCloud,
  FaCreditCard,
  FaPlug,
} from "react-icons/fa6";
import {
  SiAmazons3,
  SiAngular,
  SiAsana,
  SiCss3,
  SiDigitalocean,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithubactions,
  SiGooglecloud,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiJsonwebtokens,
  SiMapbox,
  SiMongodb,
  SiMui,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOpenai,
  SiOpenjdk,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiRedis,
  SiRedux,
  SiSequelize,
  SiSocketdotio,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { skillGroups } from "@/utils/data/skills";
import SectionHeading from "../../helper/section-heading";

const icons = {
  react: SiReact, nextjs: SiNextdotjs, angular: SiAngular, typescript: SiTypescript,
  javascript: SiJavascript, tailwind: SiTailwindcss, mui: SiMui, redux: SiRedux,
  html: SiHtml5, css: SiCss3, node: SiNodedotjs, nest: SiNestjs, express: SiExpress,
  graphql: SiGraphql, api: FaPlug, socket: SiSocketdotio, jwt: SiJsonwebtokens,
  java: SiOpenjdk, mongodb: SiMongodb, postgres: SiPostgresql, mysql: SiMysql,
  redis: SiRedis, supabase: SiSupabase, firebase: SiFirebase, sequelize: SiSequelize,
  openai: SiOpenai, stripe: SiStripe, payments: FaCreditCard, mapbox: SiMapbox,
  cloud: FaCloud, gcp: SiGooglecloud, s3: SiAmazons3, digitalocean: SiDigitalocean,
  docker: SiDocker, nginx: SiNginx, cicd: SiGithubactions, git: SiGit,
  postman: SiPostman, jira: SiJira, asana: SiAsana,
};

const container = { hidden: {}, show: { transition: { staggerChildren: 0.035 } } };
const pop = {
  hidden: { opacity: 0, scale: 0.85, y: 8 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 380, damping: 24 } },
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="04 / Capabilities"
          title="A considered toolbox."
          text="A practical mix of technologies for designing, building and shipping complete products."
        />

        <div className="grid gap-x-10 md:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (gi % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-line py-6 sm:py-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{group.title}</h3>
                  <p className="mt-1 text-sm text-muted">{group.blurb}</p>
                </div>
                <span className="font-mono text-[10px] text-muted">{String(gi + 1).padStart(2, "0")}</span>
              </div>

              <motion.ul
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-40px" }}
                className="mt-5 flex flex-wrap gap-2"
              >
                {group.items.map((item) => {
                  const Icon = icons[item.icon] ?? FaPlug;
                  return (
                    <motion.li
                      key={item.name}
                      variants={pop}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex cursor-default items-center gap-2 border border-line px-3 py-2 text-xs text-muted transition-colors hover:border-sage-400 hover:text-ink"
                    >
                      <Icon className="h-3.5 w-3.5 text-sage-600" aria-hidden />
                      {item.name}
                    </motion.li>
                  );
                })}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
