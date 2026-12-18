export default function FormField({
  label,
  name,
  type = "text",
  value = "",
  onChange,
  placeholder = "",
  helperText,
  error,
  required = false,
  multiline = false,
  rows = 4,
  disabled = false,
  autoComplete,
}) {
  const inputStyles = `
        w-full rounded-xl border
        bg-white/[0.04] px-4 py-3
        text-sm text-white placeholder:text-white/30
        outline-none backdrop-blur-md
        transition-all duration-200
        focus:border-[#C2184B]/70
        focus:bg-white/[0.07]
        focus:ring-2 focus:ring-[#C2184B]/10
        disabled:cursor-not-allowed disabled:opacity-50
    `;

  return (
    <div className="w-full space-y-2">
      <label
        htmlFor={name}
        className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white/85"
      >
        <span>{label}</span>

        {required && (
          <span className="text-[#E85B83]" aria-hidden="true">
            *
          </span>
        )}

        {required && (
          <span className="text-xs font-normal text-white/35">Required</span>
        )}
      </label>

      {multiline ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={rows}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${name}-error` : helperText ? `${name}-helper` : undefined
          }
          className={`${inputStyles} min-h-[110px] resize-y leading-6 ${
            error ? "border-red-500/70 focus:border-red-500" : "border-white/10"
          }`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${name}-error` : helperText ? `${name}-helper` : undefined
          }
          className={`${inputStyles} ${
            error ? "border-red-500/70 focus:border-red-500" : "border-white/10"
          }`}
        />
      )}

      {error && (
        <p
          id={`${name}-error`}
          role="alert"
          className="flex items-start gap-2 text-xs leading-5 text-red-400"
        >
          <span aria-hidden="true">!</span>
          {error}
        </p>
      )}

      {helperText && !error && (
        <p id={`${name}-helper`} className="text-xs leading-5 text-white/45">
          {helperText}
        </p>
      )}
    </div>
  );
}
