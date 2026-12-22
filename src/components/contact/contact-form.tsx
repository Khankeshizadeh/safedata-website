"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { contactFormSchema, contactFormDefaultValues } from "@/lib/validations";
import type { ContactFormValues } from "@/lib/validations";
import { serviceCategories } from "@/config/services";
import { cn } from "@/lib/utils";

export function ContactForm() {
  const t = useTranslations("contactPage.form");
  const tCategories = useTranslations("servicesPage");
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: contactFormDefaultValues,
    mode: "onBlur",
  });

  const serviceCategory = watch("serviceCategory");

  async function onSubmit(_values: ContactFormValues) {
    /**
     * Frontend submission stub.
     * Wire this up to a real backend endpoint (see .env.example → CONTACT_FORM_ENDPOINT)
     * before claiming the form actually delivers messages.
     */
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(true);
    reset(contactFormDefaultValues);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center rounded-xl border border-accent-brand/30 bg-accent-brand/5 p-8 text-center"
        role="status"
        aria-live="polite"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-brand/10 text-accent-brand">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-xl font-bold text-foreground">
          {t("successTitle")}
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {t("successDescription")}
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-5"
          onClick={() => setSubmitted(false)}
        >
          {t("sendAnother")}
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5"
      aria-label={t("title")}
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label={t("fullName")} htmlFor="fullName" required error={errors.fullName?.message}>
          <Input
            id="fullName"
            autoComplete="name"
            placeholder={t("fullNamePlaceholder")}
            aria-invalid={!!errors.fullName}
            {...register("fullName")}
          />
        </Field>
        <Field label={t("company")} htmlFor="company" error={errors.company?.message}>
          <Input
            id="company"
            autoComplete="organization"
            placeholder={t("companyPlaceholder")}
            {...register("company")}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label={t("email")} htmlFor="email" required error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={t("emailPlaceholder")}
            dir="ltr"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </Field>
        <Field label={t("phone")} htmlFor="phone" required error={errors.phone?.message}>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder={t("phonePlaceholder")}
            dir="ltr"
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
        </Field>
      </div>

      <Field label={t("serviceCategory")} htmlFor="serviceCategory" required error={errors.serviceCategory?.message}>
        <Select
          value={serviceCategory}
          onValueChange={(v) => setValue("serviceCategory", v, { shouldValidate: true })}
        >
          <SelectTrigger
            id="serviceCategory"
            className={cn("w-full", errors.serviceCategory && "border-destructive")}
            aria-invalid={!!errors.serviceCategory}
          >
            <SelectValue placeholder={t("serviceCategoryPlaceholder")} />
          </SelectTrigger>
          <SelectContent>
            {serviceCategories.map((cat) => (
              <SelectItem key={cat.slug} value={cat.slug}>
                {tCategories(`categories.${cat.slug === "web-mobile" ? "webMobile" : cat.slug}.name`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field
        label={t("projectDescription")}
        htmlFor="projectDescription"
        required
        error={errors.projectDescription?.message}
      >
        <Textarea
          id="projectDescription"
          rows={6}
          placeholder={t("projectDescriptionPlaceholder")}
          aria-invalid={!!errors.projectDescription}
          {...register("projectDescription")}
        />
      </Field>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted-foreground">
          {t("disclaimer")}
        </p>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-primary-foreground hover:bg-primary/90 sm:self-end"
        >
          {isSubmitting ? t("submitting") : t("submit")}
          <Send className="h-4 w-4 rtl-flip" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="ms-0.5 text-destructive">*</span>}
      </Label>
      {children}
      {error && (
        <p role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
