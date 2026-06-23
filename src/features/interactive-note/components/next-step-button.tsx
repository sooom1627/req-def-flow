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
    "h-10 min-w-[120px] rounded-lg px-5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-focus/40 disabled:cursor-not-allowed disabled:opacity-40";

  const variantClass =
    variant === "primary"
      ? "bg-primary text-white hover:bg-primary/90"
      : "bg-black/5 text-primary hover:bg-black/8";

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
