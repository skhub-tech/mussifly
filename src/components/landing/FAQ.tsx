import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import strings from "@/config/strings.json";

const faqs = [
  {
    question: "Why was Mussifly rebranded to MuziFly?",
    answer:
      "Mussifly has officially rebranded to MuziFly for a cleaner, more modern identity while keeping unlimited streaming, synced lyrics, offline downloads, and your listening experience intact.",
  },
  {
    question: "Is MuziFly free to use?",
    answer:
      "Yes. MuziFly is free to download and use with all core playback, lyrics, Automix, Lock Screen, and Android Auto features included.",
  },
  {
    question: "Who is the developer of MuziFly (formerly Mussifly)?",
    answer:
      "MuziFly (formerly Mussifly) is created and developed by Sahitya Kanojiya. Follow official updates on GitHub at https://github.com/skhub-tech or on Telegram at @mussifly.",
  },
  {
    question: "Does it support offline playback?",
    answer:
      "Yes. Tracks are cached cleanly for instant offline playback, and you can export downloaded songs straight to your device's Music folder.",
  },
  {
    question: "Which audio formats are supported?",
    answer:
      "MuziFly supports MP3, Opus, AAC, FLAC, WAV, OGG, and Dolby Atmos (AC-4 / E-AC-3 JOC) where your device decoder supports them.",
  },
  {
    question: "Where should I download official updates?",
    answer:
      "Always download from this official website or the verified @mussifly Telegram channel to get signed, untouched builds.",
  },
];

export function FAQ() {
  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-5 sm:px-8 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#FF4D63] mb-3">
            Support
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-white/58">Quick answers about MuziFly v5.0.6.</p>
        </motion.div>

        <Accordion type="single" collapsible className="w-full space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`item-${index}`}
              className="glass-card px-6 rounded-2xl border-none"
            >
              <AccordionTrigger className="text-[16px] font-semibold text-white hover:text-[#FF4D63] hover:no-underline transition-colors text-left py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-white/62 text-[15px] leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 glass-panel p-8 rounded-[28px] text-center"
        >
          <h3 className="text-xl font-bold text-white mb-2">Need help or early builds?</h3>
          <p className="text-[15px] text-white/58 mb-6">
            Join the official community channel for release notes and support.
          </p>
          <a
            href={strings.social.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[#FA233B] hover:bg-[#ff364d] text-white font-semibold text-[14px] transition-colors shadow-[0_10px_28px_rgba(250,35,59,0.32)]"
          >
            <Send className="w-4 h-4" />
            Join @mussifly on Telegram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
