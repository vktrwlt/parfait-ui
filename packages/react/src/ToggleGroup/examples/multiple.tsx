/** Icons that turn on and off, such as in an editor. */
import { IconBold, IconItalic } from "@parfait-ui/icons";
import { ToggleGroup } from "@parfait-ui/react";

export function TextStyle(props: { onChange: (styles: string[]) => void }) {
  return (
    <ToggleGroup
      aria-label="Text style"
      allowsMultiple
      isIconOnly
      defaultValue={["bold"]}
      onChange={props.onChange}
      options={[
        { value: "bold", label: "Bold", icon: <IconBold /> },
        { value: "italic", label: "Italic", icon: <IconItalic /> },
      ]}
    />
  );
}
