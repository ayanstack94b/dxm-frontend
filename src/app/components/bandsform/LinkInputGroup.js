"use client";

import { Plus, Trash2, Link2, ExternalLink } from "lucide-react";

export default function LinkInputGroup({
  title,
  description,
  name,
  links = [],
  onChange,
  maxLinks = 10,
  required = false,
  errors = {},
  labelPlaceholder = "Platform name",
  urlPlaceholder = "https://example.com/your-link",
}) {
  const handleAdd = () => {
    if (links.length >= maxLinks) return;

    onChange([
      ...links,
      {
        label: "",
        url: "",
      },
    ]);
  };

  const handleRemove = (index) => {
    onChange(links.filter((_, i) => i !== index));
  };

  const handleFieldChange = (index, field, value) => {
    const updatedLinks = links.map((link, i) =>
      i === index ? { ...link, [field]: value } : link,
    );

    onChange(updatedLinks);
  };

  return (
    <div className="space-y-4">
      {/* Group heading */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-white">
            <Link2 size={16} className="text-[#E58AA8]" />
            {title}
            {required && <span className="text-[#E85B83]">*</span>}
          </h3>

          {description && (
            <p className="mt-2 max-w-2xl text-xs leading-5 text-white/45">
              {description}
            </p>
          )}
        </div>

        <span className="text-xs text-white/35">
          {links.length}/{maxLinks} links
        </span>
      </div>

      {/* Link entries */}
      <div className="space-y-3">
        {links.map((link, index) => (
          <div
            key={`${name}-${index}`}
            className="rounded-xl border border-white/10 bg-white/[0.025] p-3 backdrop-blur-md sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-white/50">
                Link {index + 1}
              </span>

              <button
                type="button"
                onClick={() => handleRemove(index)}
                aria-label={`Remove link ${index + 1}`}
                className="rounded-lg p-2 text-white/35 transition-colors hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Link label */}
              <div className="space-y-1.5">
                <label
                  htmlFor={`${name}-${index}-label`}
                  className="text-xs font-semibold text-white/65"
                >
                  Platform / Link Name
                </label>

                <input
                  id={`${name}-${index}-label`}
                  type="text"
                  value={link.label || ""}
                  onChange={(e) =>
                    handleFieldChange(index, "label", e.target.value)
                  }
                  placeholder={labelPlaceholder}
                  className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#C2184B]/70"
                />
              </div>

              {/* Link URL */}
              <div className="space-y-1.5">
                <label
                  htmlFor={`${name}-${index}-url`}
                  className="text-xs font-semibold text-white/65"
                >
                  URL
                </label>

                <input
                  id={`${name}-${index}-url`}
                  type="url"
                  value={link.url || ""}
                  onChange={(e) =>
                    handleFieldChange(index, "url", e.target.value)
                  }
                  placeholder={urlPlaceholder}
                  className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#C2184B]/70"
                />
              </div>
            </div>

            {errors[`${name}.${index}.url`] && (
              <p className="mt-2 text-xs text-red-400">
                {errors[`${name}.${index}.url`]}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Add link button */}
      <button
        type="button"
        onClick={handleAdd}
        disabled={links.length >= maxLinks}
        className="inline-flex items-center gap-2 rounded-lg border border-[#C2184B]/30 bg-[#641B32]/15 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#E58AA8] transition hover:border-[#C2184B]/60 hover:bg-[#641B32]/30 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus size={15} />
        Add Another Link
      </button>

      {required && links.length === 0 && (
        <p className="text-xs text-white/40">At least one link is required.</p>
      )}

      {links.length >= maxLinks && (
        <p className="text-xs text-white/40">
          You&apos;ve reached the maximum of {maxLinks} links.
        </p>
      )}
    </div>
  );
}
