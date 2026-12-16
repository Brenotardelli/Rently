import type { ComponentProps } from "react";
import Input from "../../components/ui/form/Input";
import type { RegisterErrors } from "../../types/auth";

type RegisterInputProps = ComponentProps<typeof Input> & {
  name: keyof RegisterErrors;
  error?: string;
};

export default function RegisterInput({ error, name, ...props }: RegisterInputProps) {
  const errorId = `register-${name}-error`;
  const description = [props["aria-describedby"], error && errorId].filter(Boolean).join(" ");

  return (
    <div className="grid content-start gap-1">
      <Input
        {...props}
        name={name}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={description || undefined}
      />
      {error && <p id={errorId} role="alert" className="text-sm text-red-700">{error}</p>}
    </div>
  );
}
