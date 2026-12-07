"use client";
import { ContactInfo } from "./contact-info";
import { SectionTitle } from "../ui/section-title";
import { AnimatedBackground } from "../ui/animated-background";
import { ContactForm } from "./contact-form";
import { site } from "@/lib/content";

export default function ContactContainer() {
  return (
    <div className="relative min-h-screen py-30 px-6">
      {/* Animated Background */}
      <AnimatedBackground />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <SectionTitle
          title={site.contactTitle}
          description={site.contactIntro}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <ContactForm />
          {/* Contact Info */}
          <ContactInfo />
        </div>
      </div>
    </div>
  );
}
