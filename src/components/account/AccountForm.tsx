import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import Button from "../ui/button/Button";

interface AccountFormProps {
  titleId: string;
  title: string;
  description: string;
  children: ReactNode;
  submitLabel: string;
  submitIcon: IconType;
  note?: string;
  isPending?: boolean;
  noValidate?: boolean;
  onSubmit?: (event: React.SubmitEvent<HTMLFormElement>) => void;
}

export default function AccountForm({
  titleId,
  title,
  description,
  children,
  submitLabel,
  submitIcon: SubmitIcon,
  note,
  isPending = false,
  noValidate,
  onSubmit,
}: AccountFormProps) {
  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit?.(event);
  }

  return (
    <form
      aria-labelledby={titleId}
      className="grid gap-6 rounded-2xl border border-[#e3e8e5] bg-card p-5 sm:p-8"
      onSubmit={handleSubmit}
      noValidate={noValidate}
      aria-busy={isPending}
    >
      <div className="space-y-2">
        <h2 id={titleId} className="font-heading text-[28px] font-bold">
          {title}
        </h2>
        <p className="text-sm text-text-muted">{description}</p>
      </div>

      {children}

      <Button
        type="submit"
        disabled={isPending}
        className="w-full rounded-xl py-4 font-heading font-bold leading-[normal] disabled:cursor-wait disabled:opacity-70"
      >
        <SubmitIcon size={18} aria-hidden="true" />
        {submitLabel}
      </Button>
      {note && <p className="text-center text-sm text-text-muted">{note}</p>}
    </form>
  );
}
