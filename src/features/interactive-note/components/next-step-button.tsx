"use client";

type NextStepButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary";
};

export function NextStepButton({
  label,
  onClick,
  disabled = false,
  variant = "primary",
}: NextStepButtonProps) {
  const baseClass =
    "h-9 min-w-[124px] rounded-full px-5 text-[13px] font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none";

  const variantClass =
    variant === "primary"
      ? "bg-ink text-white hover:bg-ink/90"
      : "border border-black/[0.08] bg-white text-primary hover:bg-surface-muted";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${baseClass} ${variantClass}`}
    >
      {label}
    </button>
  );
}
