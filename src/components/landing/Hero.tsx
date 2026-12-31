import { motion } from "framer-motion";
import { Download, Send, ShieldCheck, Smartphone, Disc3 } from "lucide-react";
import strings from "@/config/strings.json";

export function Hero() {
  return (
    <section
      id="download"
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 lg:pt-24 lg:pb-12 overflow-hidden"
    >
      {/* Soft artwork-derived crimson/amber echo behind the right device cluster */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[6%] w-[780px] h-[780px] rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(208,32,52,0.55) 0%, rgba(120,22,34,0.28) 48%, transparent 72%)",
        }}
      />

      <div className="container mx-auto max-w-7xl px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          {/* Left editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <div className="flex items-center justify-center lg:justify-start gap-3.5 mb-7">
              <div className="w-14 h-14 rounded-[18px] bg-gradient-to-br from-white/14 to-white/[0.03] border border-white/18 shadow-[0_14px_34px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.26)] flex items-center justify-center p-2.5">
                <img src="/muzifly-icon.png" alt="MuziFly Icon" className="w-full h-full object-contain" />
              </div>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/[0.055] border border-white/14 backdrop-blur-xl text-[11px] font-semibold uppercase tracking-[0.14em] text-white/88">
                <span className="w-2 h-2 rounded-full bg-[#FA233B] shadow-[0_0_12px_rgba(250,35,59,0.9)]" />
                Stable Release · v5.0.6
              </div>
            </div>

            <h1 className="text-5xl sm:text-6xl xl:text-[78px] font-bold tracking-[-0.04em] leading-[1.01] text-white mb-5">
              Music, crafted
              <br />
              <span className="text-white/50">without limits.</span>
            </h1>

            <p className="text-[17px] sm:text-[19px] leading-relaxed text-white/62 max-w-xl mx-auto lg:mx-0 mb-8 font-normal">
              MuziFly (formerly Mussifly) pairs frosted Lock Screen controls, a default
              16:9 landscape player, Android Auto support, and instant word-synced lyrics —
              built cleanly for Android.
            </p>

            {/* Primary Download Actions */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-7">
              <a
                href={strings.downloads.arm64}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 h-14 px-7 rounded-2xl bg-[#FA233B] hover:bg-[#ff364d] text-white font-semibold text-[15px] transition-all shadow-[0_14px_38px_rgba(250,35,59,0.38)] active:scale-[0.98]"
              >
                <Download className="w-4 h-4" />
                Download APK (42 MB)
              </a>
              <a
                href={strings.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 h-14 px-6 rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/14 text-white font-semibold text-[15px] backdrop-blur-xl transition-all active:scale-[0.98]"
              >
                <Send className="w-4 h-4 text-[#FF4D63]" />
                Join Telegram
              </a>
            </div>

            {/* Compact Trust / Spec Strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-[13px] text-white/65">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.045] border border-white/10">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FF4D63]" />
                Signed Universal APK
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.045] border border-white/10">
                <Smartphone className="w-3.5 h-3.5 text-[#FF4D63]" />
                Android 7.0 – 16+
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.045] border border-white/10">
                <Disc3 className="w-3.5 h-3.5 text-[#FF4D63]" />
                {strings.stats.downloads} Listeners
              </span>
            </div>
          </motion.div>

          {/* Right Real MuziFly UI 3-Device Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-6 relative flex items-center justify-center min-h-[430px] sm:min-h-[540px] lg:min-h-[600px]"
          >
            {/* Left Phone: Real Lock Screen Player */}
            <motion.div
              whileHover={{ y: -8, rotate: -7 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="phone-frame absolute left-0 sm:left-[6%] lg:left-[-2%] w-[160px] sm:w-[215px] lg:w-[225px] aspect-[9/20] -rotate-[10deg] translate-y-6 opacity-95 z-10"
            >
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-[#0c0c0f]">
                <img
                  src="/showcase/lockscreen.jpg"
                  alt="MuziFly Lock Screen Player"
                  className="w-full h-auto min-h-[108%] -mt-[9%] block"
                />
                <div className="pointer-events-none absolute top-0 inset-x-0 h-7 bg-gradient-to-b from-[#1a1613]/90 to-transparent" />
                <div className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#050507] ring-1 ring-white/10" />
              </div>
            </motion.div>

            {/* Right Phone: Real Fullscreen Word-Synced Lyrics */}
            <motion.div
              whileHover={{ y: -8, rotate: 7 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="phone-frame absolute right-0 sm:right-[6%] lg:right-[-2%] w-[160px] sm:w-[215px] lg:w-[225px] aspect-[9/20] rotate-[9.5deg] translate-y-5 opacity-95 z-10"
            >
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-[#0c0c0f]">
                <img
                  src="/showcase/lyrics.jpg"
                  alt="MuziFly Fullscreen Word-Synced Lyrics"
                  className="w-full h-auto min-h-[108%] -mt-[9%] block"
                />
                <div className="pointer-events-none absolute top-0 inset-x-0 h-7 bg-gradient-to-b from-[#544a3e]/95 to-transparent" />
                <div className="pointer-events-none absolute bottom-0 inset-x-0 h-6 bg-gradient-to-t from-[#403830]/95 to-transparent" />
                <div className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#050507] ring-1 ring-white/10" />
              </div>
            </motion.div>

            {/* Hero Center Phone: Real MuziFly Now Playing */}
            <motion.div
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="phone-frame relative z-20 w-[210px] sm:w-[268px] lg:w-[285px] aspect-[9/20] shadow-[0_50px_120px_rgba(0,0,0,0.88),0_18px_48px_rgba(250,35,59,0.16)]"
            >
              <div className="relative w-full h-full rounded-[2.1rem] overflow-hidden bg-[#180708]">
                <img
                  src="/showcase/player.jpg"
                  alt="MuziFly Now Playing Player"
                  className="w-full h-auto min-h-[108%] -mt-[9%] block"
                />
                <div className="pointer-events-none absolute top-0 inset-x-0 h-8 bg-gradient-to-b from-[#32090b] via-[#32090b]/80 to-transparent" />
                <div className="pointer-events-none absolute bottom-0 inset-x-0 h-7 bg-gradient-to-t from-[#2d1817] via-[#2d1817]/80 to-transparent" />
                <div className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#050507] ring-1 ring-white/10" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
