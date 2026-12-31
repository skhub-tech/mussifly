import { motion } from "framer-motion";
import {
  Lock,
  LayoutGrid,
  Radio,
  Captions,
  AudioLines,
  Download,
} from "lucide-react";

const features = [
  {
    icon: Lock,
    title: "Lock Screen Player",
    description:
      "Frosted glass controls right on your lock screen with depth clock, synced lyrics, flashlight shortcut, and instant unlock back to the app.",
  },
  {
    icon: LayoutGrid,
    title: "16:9 Landscape Mode",
    description:
      "Rotate your phone or use a tablet to unlock the default two-column player with live mesh backdrop, video stage, and inline Queue & Lyrics.",
  },
  {
    icon: Radio,
    title: "Android Auto Ready",
    description:
      "Sharp square-cropped artwork delivery, grid & list browsing with section headers, in-car search, Start Radio action, and steady queue updates.",
  },
  {
    icon: Captions,
    title: "Word-Synced Lyrics",
    description:
      "Multi-source synced lyrics with single-race deduplication, live offset tuning, provider priority order, and true fullscreen mode.",
  },
  {
    icon: AudioLines,
    title: "Smart Automix & Atmos",
    description:
      "Planner-driven EQ-aware transitions, Smart Track Buffering, live Bluetooth codec suggestions (LDAC / aptX Lossless / LHDC), and AC-4 tagging.",
  },
  {
    icon: Download,
    title: "True Offline Library",
    description:
      "Contiguous track caching, instant offline playback, background auto-sync for liked playlists, and one-tap export to your Music folder.",
  },
];

export function Features() {
  return (
    <section className="py-20 md:py-28 relative" id="features">
      <div className="container mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12 md:mb-16"
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#FF4D63] mb-3">
            Built for Listening
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white mb-4">
            Everything refined in v5.0.6.
          </h2>
          <p className="text-[17px] text-white/60 leading-relaxed">
            No cluttered menus or fake gimmicks — just focused audio engineering, fluid glass surfaces, and instant playback.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.45 }}
                viewport={{ once: true }}
                className="glass-card rounded-[24px] p-7 flex flex-col items-start hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-[14px] bg-[#FA233B]/14 border border-[#FA233B]/28 flex items-center justify-center mb-6">
                  <Icon className="w-5 h-5 text-[#FF4D63]" strokeWidth={2} />
                </div>
                <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-white mb-2.5">
                  {feature.title}
                </h3>
                <p className="text-[15px] text-white/58 leading-relaxed">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
