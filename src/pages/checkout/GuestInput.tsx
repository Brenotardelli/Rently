import Input from "../../components/ui/form/Input";
import type { GuestErrors } from "./GuestDetails";

interface GuestInputProps {
  name: keyof GuestErrors;
  label: string;
  placeholder: string;
  autoComplete: string;
  type?: "text" | "tel";
  onInput?: React.ComponentProps<"input">["onInput"];
  defaultValue?: string;
  error?: string;
}

export default function GuestInput({ error, ...field }: GuestInputProps) {
  const errorId = `guest-${field.name}-error`;

  return (
    <div className="grid content-start gap-1">
      <Input {...field} required aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} />
      {error && (
        <p id={errorId} role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
