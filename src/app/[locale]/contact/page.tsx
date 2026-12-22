import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Mail, Phone, MapPin, Clock, Linkedin, Github, Twitter } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { ContactForm } from "@/components/contact/contact-form";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });
  const url = `${siteConfig.url}/${locale}/contact`;
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: {
      canonical: url,
      languages: {
        fa: `${siteConfig.url}/fa/contact`,
        en: `${siteConfig.url}/en/contact`,
        "x-default": `${siteConfig.url}/fa/contact`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("subtitle"),
      url,
      type: "website",
    },
  };
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const activeLocale = locale as Locale;
  const t = await getTranslations({ locale, namespace: "contactPage" });

  return (
    <>
      <PageHeader
        eyebrow={t("title")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <Section className="bg-background">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                {t("form.title")}
              </h2>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>

          {/* Contact info */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 space-y-4">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                {t("info.title")}
              </h2>

              <ul className="space-y-3">
                <ContactInfoRow
                  icon={<Mail className="h-4 w-4" />}
                  label={t("info.emailLabel")}
                >
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    dir="ltr"
                    className="text-sm font-medium text-foreground transition-colors hover:text-accent-brand"
                  >
                    {siteConfig.contact.email}
                  </a>
                </ContactInfoRow>

                <ContactInfoRow
                  icon={<Phone className="h-4 w-4" />}
                  label={t("info.phoneLabel")}
                >
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                    dir="ltr"
                    className="text-sm font-medium text-foreground transition-colors hover:text-accent-brand"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </ContactInfoRow>

                <ContactInfoRow
                  icon={<MapPin className="h-4 w-4" />}
                  label={t("info.addressLabel")}
                >
                  <span className="text-sm font-medium text-foreground">
                    {siteConfig.contact.address}
                  </span>
                </ContactInfoRow>

                <ContactInfoRow
                  icon={<Clock className="h-4 w-4" />}
                  label={t("info.hoursLabel")}
                >
                  <span className="text-sm font-medium text-foreground">
                    {siteConfig.contact.hours[activeLocale]}
                  </span>
                </ContactInfoRow>
              </ul>

              {/* Social */}
              <div className="pt-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t("info.socialLabel")}
                </h3>
                <div className="mt-3 flex items-center gap-2">
                  <SocialLink href={siteConfig.social.linkedin} label="LinkedIn">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </SocialLink>
                  <SocialLink href={siteConfig.social.github} label="GitHub">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </SocialLink>
                  <SocialLink href={siteConfig.social.twitter} label="Twitter">
                    <Twitter className="h-4 w-4" aria-hidden="true" />
                  </SocialLink>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}

function ContactInfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3 rounded-lg border border-[var(--divider)] bg-[var(--surface-sunken)] p-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent-brand/10 text-accent-brand">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div className="mt-0.5">{children}</div>
      </div>
    </li>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:border-accent-brand hover:text-accent-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
    >
      {children}
    </a>
  );
}
