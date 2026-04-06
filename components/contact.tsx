"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { IconMailbox, IconCopy, IconCalendar } from "@/lib/icons";
import { socialLinks, contactInfo } from "@/data";

export default function Contact() {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: contactInfo.calNamespace });
      cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-20 sm:py-28 md:py-36 lg:py-44 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12 sm:mb-16"
        >
          <span className="text-muted-foreground text-xs tracking-wider uppercase">
            Contact
          </span>
        </motion.div>

        {/* Main title */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[clamp(2rem,6vw,4.5rem)] font-serif font-light leading-[1.1] tracking-[-0.02em] whitespace-nowrap"
          >
            Let's work together
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-12 lg:gap-24">
          {/* Left - Description & Email */}
          <div className="space-y-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-md"
            >
              Currently available for freelance projects and consultancy.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4"
            >
              <button
                onClick={() => {
                  navigator.clipboard.writeText(contactInfo.email);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="group inline-flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors duration-300 cursor-pointer"
                aria-label="Copy email to clipboard"
              >
                <IconMailbox className="w-5 h-5" />
                <span className="text-base sm:text-lg">
                  {contactInfo.email}
                </span>
                <span className="text-xs text-muted-foreground">
                  {copied ? "Copied!" : <IconCopy className="w-5 h-5" />}
                </span>
              </button>

              <a
                href={`https://cal.com/${contactInfo.calLink}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors duration-300"
                aria-label="Schedule a call with Ndinda"
              >
                <IconCalendar className="w-5 h-5" />
                <span className="text-base sm:text-lg">
                  Book a call with Ndinda
                </span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </a>
            </motion.div>
          </div>

          {/* Right - Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="space-y-8"
          >
            <div>
              <span className="text-muted-foreground text-xs tracking-wider uppercase mb-6 block">
                Booking
              </span>
              <div className="rounded-3xl border border-border/60 bg-background/70 backdrop-blur-sm overflow-hidden min-h-175">
                <Cal
                  namespace={contactInfo.calNamespace}
                  calLink={contactInfo.calLink}
                  style={{ width: "100%", height: "700px", overflow: "scroll" }}
                  config={{
                    layout: "month_view",
                    useSlotsViewOnSmallScreen: "true",
                  }}
                />
              </div>
            </div>

            <div className="lg:text-right">
              <span className="text-muted-foreground text-xs tracking-wider uppercase mb-6 block">
                Socials :)
              </span>
              <div className="flex flex-wrap gap-6 lg:justify-end">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-muted-foreground transition-colors duration-300 text-sm"
                    aria-label={`Visit ${link.name} profile (opens in new tab)`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
