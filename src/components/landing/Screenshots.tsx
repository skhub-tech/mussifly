import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

const screens = [
  {
    id: "player",
    label: "Now Playing",
    src: "/showcase/player.jpg",
    title: "Dynamic Mesh Player",
    desc: "Live artwork-derived mesh backdrop, thin haptic scrubber, codec badge, and on-demand music video toggle.",
    landscape: false,
  },
  {
    id: "lockscreen",
    label: "Lock Screen",
    src: "/showcase/lockscreen.jpg",
    title: "Frosted Lock Screen Player",
    desc: "Full-screen depth clock with glass controls, synced lyrics toggle, flashlight shortcut, and instant app launch.",
    landscape: false,
  },
  {
    id: "lyrics",
    label: "Word-Synced Lyrics",
    src: "/showcase/lyrics.jpg",
    title: "Fullscreen Lyrics",
    desc: "Word-by-word highlighting with translate, sync offset, and multi-provider switching right beneath your thumb.",
    landscape: false,
  },
  {
    id: "landscape",
    label: "16:9 Landscape",
    src: "/showcase/landscape.jpg",
    title: "Default 16:9 Landscape Player",
    desc: "Two-column tablet & landscape layout with square artwork on the left and crossfading Player, Lyrics, or Queue on the right.",
    landscape: true,
  },
];

const changelogV506 = [
  "New frosted glass Lock Screen Player with depth clock, synced lyrics & flashlight shortcut",
  "Default 16:9 Landscape Player for phones & tablets with inline Queue and Lyrics switching",
  "Upgraded Android Auto with square-cropped artwork, section headers, search & Start Radio",
  "Fixed YouTube timed lyrics parsing, single-race deduplication & permanently stuck misses",
  "Planner-driven Automix, Smart Track Buffering, LDAC / aptX Lossless suggestion & AC-4 tagging",
  "Fixed Queue shuffle crash, Liquid Glass layout bugs & reduced Home Feed memory usage",
];

export function Screenshots() {
  const [activeId, setActiveId] = useState("player");
  const active = screens.find((s) => s.id === activeId) ?? screens[0];

  return (
    <section className="py-20 md:py-28 relative overflow-hidden" id="screenshots">
      <div className="container mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#FF4D63] mb-3">
              Real App Screenshots
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
              See MuziFly in action.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="App screens"
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-white/[0.045] border border-white/10 backdrop-blur-xl"
          >
            {screens.map((s) => {
              const selected = s.id === activeId;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(s.id)}
                  className={`px-4 h-10 rounded-full text-[13px] font-semibold transition-all ${
                    selected
                      ? "bg-[#FA233B] text-white shadow-[0_6px_20px_rgba(250,35,59,0.35)]"
                      : "text-white/62 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage */}
        <div className="glass-panel rounded-[32px] p-6 sm:p-10 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex items-center justify-center min-h-[380px] sm:min-h-[480px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className={
                  active.landscape
                    ? "phone-frame w-full max-w-[600px] aspect-[16/7.6] !rounded-[2rem]"
                    : "phone-frame w-[250px] sm:w-[275px] aspect-[9/20]"
                }
              >
                <div
                  className={`relative w-full h-full overflow-hidden bg-[#0c0c0f] ${
                    active.landscape ? "rounded-[1.55rem]" : "rounded-[2.05rem]"
                  }`}
                >
                  <img
                    src={active.src}
                    alt={active.title}
                    className={`w-full block ${
                      active.landscape
                        ? "h-full object-cover object-center"
                        : "h-auto min-h-[108%] -mt-[9%]"
                    }`}
                  />
                  {!active.landscape && (
                    <div className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#050507] ring-1 ring-white/10" />
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5" id="changelog">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white mb-3">
                  {active.title}
                </h3>
                <p className="text-[16px] text-white/62 leading-relaxed mb-8">
                  {active.desc}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="border-t border-white/10 pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  Release Notes
                </span>
                <span className="text-[12px] font-semibold text-[#FF4D63] bg-[#FA233B]/14 border border-[#FA233B]/28 px-2.5 py-0.5 rounded-full">
                  v5.0.6 Stable
                </span>
              </div>
              <ul className="space-y-3">
                {changelogV506.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] text-white/75 leading-snug">
                    <Check className="w-4 h-4 text-[#FF4D63] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
