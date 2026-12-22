"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Section, SectionHeading } from "@/components/shared/section";

type TechItem = { name: string };
type TechGroup = { categoryKey: string; items: TechItem[] };

const TECH_GROUPS: TechGroup[] = [
  { categoryKey: "categories.infrastructure", items: [{ name: "Linux" }, { name: "Docker" }, { name: "Kubernetes" }, { name: "VMware" }] },
  { categoryKey: "categories.networking", items: [{ name: "Cisco" }, { name: "MikroTik" }, { name: "pfSense" }, { name: "OPNsense" }] },
  { categoryKey: "categories.cloud", items: [{ name: "AWS" }, { name: "Microsoft Azure" }, { name: "Terraform" }, { name: "Ansible" }] },
  { categoryKey: "categories.data", items: [{ name: "PostgreSQL" }, { name: "Redis" }, { name: "MongoDB" }, { name: "MySQL" }] },
  { categoryKey: "categories.development", items: [{ name: "Node.js" }, { name: "React" }, { name: "Next.js" }, { name: "TypeScript" }] },
  { categoryKey: "categories.mobile", items: [{ name: "Flutter" }, { name: "React Native" }, { name: "Kotlin" }, { name: "Swift" }] },
];

/**
 * Technology section — border-separated matrix.
 *
 * Design intent: groups rendered as a unified bordered matrix (gap-px on a
 * divider-colored background) instead of six floating cards. Items inside
 * each group are flat tag chips with a hairline border — no rounded "card"
 * treatment, reinforcing the index / reference feel.
 */
export function TechnologySection() {
  const t = useTranslations("techSection");

  return (
    <Section tone="sunken">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--divider)] bg-[var(--divider)] sm:grid-cols-2 lg:grid-cols-3">
        {TECH_GROUPS.map((group, idx) => (
          <motion.div
            key={group.categoryKey}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="bg-[var(--surface)] p-5"
          >
            <h3 className="font-numeric text-xs font-semibold uppercase tracking-wider text-accent-brand">
              {t(group.categoryKey)}
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center gap-2 border border-[var(--divider)] bg-[var(--surface-sunken)] px-2.5 py-1.5 text-sm font-medium text-[var(--text-secondary)]"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent-brand"
                    aria-hidden="true"
                  />
                  {item.name}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <p className="mt-8 max-w-3xl text-xs leading-relaxed text-[var(--text-muted)]">
        {t("disclaimer")}
      </p>
    </Section>
  );
}
