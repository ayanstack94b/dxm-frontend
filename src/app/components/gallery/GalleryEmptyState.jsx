
import { FiImage } from "react-icons/fi";

export default function GalleryEmptyState({
    title = "No Photographs Found",
    message = "There are currently no photographs available. Check back later.",
}) {
    return (
        <div className="flex min-h-[320px] w-full flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] px-6 py-12 text-center">
            <div className="flex size-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                <FiImage size={28} className="text-white/30" />
            </div>

            <h3 className="mt-6 text-lg font-bold uppercase tracking-wide text-white">
                {title}
            </h3>

            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/45">
                {message}
            </p>

            <span className="mt-6 h-px w-12 bg-[#C2184B]/70" />
        </div>
    );
}
