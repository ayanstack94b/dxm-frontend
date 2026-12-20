
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function DXMLoader({ fact }) {
    const shouldReduceMotion = useReducedMotion();

    const logoVariants = {
        animate: shouldReduceMotion
            ? { scale: 1 }
            : {
                scale: [0.88, 1.08, 0.94, 1.04],
                transition: {
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                },
            },
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] flex min-h-dvh items-center justify-center overflow-hidden bg-black/75 px-6 backdrop-blur-xl"
            role="status"
            aria-live="polite"
            aria-label="DXM India is loading"
        >
            {/* Ambient red glow */}
            <div
                className="pointer-events-none absolute left-1/2 top-1/2 size-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#641B32]/20 blur-[100px] md:size-[450px]"
                aria-hidden="true"
            />

            <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">

                {/* Animated DXM Logo */}
                <motion.div
                    variants={logoVariants}
                    animate="animate"
                    className="relative mb-8 size-32 sm:size-40"
                >
                    <Image
                        src="/images/dxm-logo.png"
                        alt="DXM India"
                        fill
                        priority
                        sizes="160px"
                        className="object-contain"
                    />
                </motion.div>

                {/* Brand Identity */}
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.35em] text-[#C2184B]">
                    Diabolus Ex Machina
                </p>

                <h2 className="text-xl font-black uppercase tracking-[0.18em] text-white sm:text-2xl">
                    Entering the Underground
                </h2>

                {/* Loading Indicator */}
                <div
                    className="my-7 h-[2px] w-32 overflow-hidden rounded-full bg-white/10"
                    aria-hidden="true"
                >
                    <motion.div
                        className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#641B32] to-[#C2184B]"
                        animate={
                            shouldReduceMotion
                                ? { x: 0 }
                                : { x: ["-100%", "200%"] }
                        }
                        transition={{
                            duration: 1.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                </div>

                {/* Metal Fact */}
                {fact && (
                    <div className="w-full max-w-md border-t border-white/10 pt-6">
                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#C2184B]">
                            Did You Know?
                        </p>

                        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                            {fact.category}
                        </p>

                        <p className="text-sm leading-7 text-neutral-200 sm:text-base">
                            {fact.fact}
                        </p>
                    </div>
                )}

                <p className="mt-8 text-[9px] font-medium uppercase tracking-[0.3em] text-neutral-500">
                    Loading the DXM experience...
                </p>
            </div>
        </motion.div>
    );
}
