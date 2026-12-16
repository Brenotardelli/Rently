import type { ComponentProps } from "react";
import { Select } from "../ui/form/FormField";

type GuestsSelectProps = Pick<ComponentProps<typeof Select>, "label" | "variant" | "defaultValue" | "value" | "onChange">;

export default function GuestsSelect(props: GuestsSelectProps) {
  return (
    <Select {...props} name="guests">
      <option value="1">1 adult</option>
      <option value="2">2 adults</option>
      <option value="3">3 adults</option>
      <option value="4">4 adults</option>
    </Select>
  );
}
