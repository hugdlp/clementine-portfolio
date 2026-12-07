"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { useState, type BaseSyntheticEvent } from "react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "@/schemas/contactSchema";
import { GameButton } from "../ui/GameButton";
import InputField from "../ui/InputField";
import { profile, site } from "@/lib/content";

type ContactFormData = z.infer<typeof contactSchema>;

export const ContactForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData, e?: BaseSyntheticEvent) => {
    // Champ piège invisible : les robots le remplissent, Formspree rejette alors l'envoi.
    const form = e?.target as HTMLFormElement | undefined;
    const honeypot = form?.elements.namedItem(
      "_gotcha",
    ) as HTMLInputElement | null;

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_URL;
    if (!endpoint) {
      toast.error("The contact form is not configured yet.");
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...data,
          _gotcha: honeypot?.value ?? "",
        }),
      });

      if (!res.ok) throw new Error(`Form submission failed (${res.status})`);

      setIsSubmitted(true);
      reset();
    } catch {
      toast.error(
        profile.email
          ? `Your message could not be sent. Please try again or email me at ${profile.email}.`
          : "Your message could not be sent. Please try again later.",
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="relative bg-[#1a1a1a] border-2 border-[#333] p-8 overflow-hidden">
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#f0d784]" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#f0d784]" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#f0d784]" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#f0d784]" />

        <h2 className="text-3xl mb-8 text-white">{site.contactFormTitle}</h2>

        {isSubmitted ? (
          <motion.div
            className="flex flex-col items-center justify-center py-16"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <CheckCircle2 className="w-20 h-20 text-[#f0d784] mb-4" />
            <h3 className="text-2xl text-white mb-2">Message Sent!</h3>
            <p className="text-[#8c8c8c] text-center">
              Thank you for reaching out. I&apos;ll get back to you soon!
            </p>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
            noValidate
          >
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <InputField<ContactFormData>
              label="Your Name"
              name="name"
              register={register}
              error={errors.name}
              placeholder="Enter your name"
              autoComplete="name"
            />

            <InputField<ContactFormData>
              label="Email Address"
              name="email"
              type="email"
              register={register}
              error={errors.email}
              placeholder="your.email@example.com"
              autoComplete="email"
            />

            <InputField<ContactFormData>
              label="Subject"
              name="subject"
              register={register}
              error={errors.subject}
              placeholder="What's this about?"
            />

            <InputField<ContactFormData>
              label="Message"
              name="message"
              textarea
              register={register}
              error={errors.message}
              placeholder="Tell me about your project..."
            />

            <GameButton
              type="submit"
              variant="rounded"
              size="medium"
              className="w-full"
              disabled={isSubmitting}
            >
              <Send className="w-6 h-6" aria-hidden="true" />
              {isSubmitting ? "Sending..." : "Send Message"}
            </GameButton>
          </form>
        )}
      </div>
    </motion.div>
  );
};
