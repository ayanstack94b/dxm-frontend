
import Link from "next/link";

export default function NotFound() {
    return (
        <main className="min-h-screen bg-[#090909] flex items-center justify-center px-6">
            <section className="glass-surface w-full max-w-xl p-8 md:p-12 text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-[#C2184B] mb-5">
                    DXM India
                </p>


                <h1 className="text-4xl md:text-6xl font-bold text-white mb-5">
                    The Ritual Is Not Ready.
                </h1>

                <p className="text-[#B8B3B5] leading-relaxed mb-8">
                    We&apos;re working behind the scenes to bring this part of DXM India to life.
                    Give us a few days. The noise will return.
                </p>


                <Link href="/" className="main-cta shine">
                    Back to Homepage
                </Link>
            </section>
        </main>
    );
}
