
export default function ArchiveEmptyState() {
    return (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.025] px-5 text-center">

            <span className="text-5xl" aria-hidden="true">
                🤘
            </span>

            <h3 className="mt-5 text-lg font-black uppercase tracking-wide text-white">
                Nothing Found
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/45">
                No archived events match your search. Try changing your
                search or selecting another year.
            </p>

        </div>
    );
}
