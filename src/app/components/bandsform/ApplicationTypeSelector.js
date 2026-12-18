"use client";

const applicationTypes = [
  {
    id: "touring",
    label: "Touring & Booking",
  },
  {
    id: "label",
    label: "Record Label",
  },
];

export default function ApplicationTypeSelector({
  applicationType,
  setApplicationType,
}) {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-3">
      <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
        Choose Application Type
      </p>

      <div
        className="flex w-full rounded-xl border border-white/10 bg-white/[0.035] p-1 backdrop-blur-xl"
        role="group"
        aria-label="Application type"
      >
        {applicationTypes.map((item) => {
          const isActive = applicationType === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setApplicationType(item.id)}
              aria-pressed={isActive}
              className={`relative flex min-h-11 flex-1 items-center justify-center rounded-lg px-2 py-2.5 text-xs font-bold transition-all duration-300 sm:text-sm ${
                isActive
                  ? "border border-[#C2184B]/40 bg-gradient-to-r from-[#641B32] to-[#8C2045] text-white shadow-[0_2px_15px_rgba(194,24,75,0.15)]"
                  : "border border-transparent text-white/45 hover:bg-white/[0.05] hover:text-white/80"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
