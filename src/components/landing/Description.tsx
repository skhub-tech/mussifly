import { motion } from "framer-motion";

export function Description() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-[32px] p-8 sm:p-12"
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#FF4D63] mb-3">
            Audio Engineering
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mb-6">
            The future of mobile audio on Android.
          </h2>
          <div className="space-y-5 text-[16px] sm:text-[17px] text-white/64 leading-relaxed">
            <p>
              <strong className="text-white font-semibold">MuziFly</strong> (formerly Mussifly) is crafted for listeners who care about how their music sounds and feels. Stream cleanly with dynamic range buffering, smooth EQ-aware Automix transitions, and high-res Bluetooth codec awareness including LDAC, aptX Lossless, and LHDC.
            </p>
            <p>
              From the frosted Lock Screen player to the default 16:9 landscape layout and upgraded Android Auto support, every surface stays fast, dark, and distraction-free — with true offline caching and one-tap Music folder exports whenever you want your tracks saved locally.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
