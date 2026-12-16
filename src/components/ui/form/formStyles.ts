export const styles = {
  default: {
    field: "flex-col gap-2 rounded-xl border border-border p-4 focus-within:border-brand-500 focus-within:ring-1 focus-within:ring-brand-500",
    label: "text-xs leading-[1.25]",
    control: "text-[15px] leading-[1.2] placeholder:text-navy-900",
  },
  search: {
    field: "flex-col gap-1 border-t border-border px-3 py-2 first:border-t-0 focus-within:ring-2 focus-within:ring-brand-500 sm:border-t-0 sm:border-l sm:first:border-l-0",
    label: "text-[0.65rem] font-semibold",
    control: "h-7 border-0 text-sm placeholder:text-text-muted/70",
  },
  inline: {
    field: "items-center gap-2 rounded-xl border border-border bg-card px-3 focus-within:ring-2 focus-within:ring-brand-500",
    label: "shrink-0 text-sm",
    control: "h-10 cursor-pointer text-sm font-normal text-navy-900",
  },
};

// Keep mobile controls at 16px to prevent Safari from zooming on focus.
export const controlClass = "w-full min-w-0 bg-transparent outline-none max-lg:text-[16px]";
