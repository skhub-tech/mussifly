import { motion } from "framer-motion";
import { Github, Instagram, ArrowUpRight } from "lucide-react";

export function Developer() {
  const skills = [
    "Kotlin",
    "Android SDK",
    "Jetpack Compose",
    "Audio DSP",
    "Media3",
    "Vite / React",
  ];

  return (
    <section className="py-20 md:py-24 relative" id="developer">
      <div className="container mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-[32px] p-8 sm:p-12 flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10"
        >
          <div className="relative shrink-0">
            <div className="w-28 h-28 rounded-full overflow-hidden border border-white/18 bg-white/5 shadow-[0_18px_42px_rgba(0,0,0,0.55)]">
              <img
                src="https://github.com/skhub-tech.png"
                alt="Sahitya Kanojiya"
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "/muzifly-icon.png";
                }}
              />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FA233B]/14 border border-[#FA233B]/28 text-[#FF4D63] text-[11px] font-semibold uppercase tracking-[0.14em] mb-4">
              Lead Developer &amp; Creator
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mb-3">
              Sahitya Kanojiya
            </h2>
            <p className="text-[16px] text-white/62 leading-relaxed max-w-2xl mb-6">
              Founder and lead developer of MuziFly (formerly Mussifly). Focused on building responsive Kotlin &amp; Jetpack Compose audio engines, Liquid Glass interfaces, and reliable playback tools for Android.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-7">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-[12px] font-medium rounded-full bg-white/[0.05] border border-white/10 text-white/75"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <a
                href="https://github.com/skhub-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-white text-black font-semibold text-[14px] hover:bg-white/90 transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub Profile
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
              <a
                href="https://instagram.com/sahitya_000/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-white/[0.06] hover:bg-white/[0.11] border border-white/12 text-white font-semibold text-[14px] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#FF4D63]" />
                Instagram
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
