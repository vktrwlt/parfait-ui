/** Several files, with a check on their size. */
import { FileField } from "@parfait-ui/react";
import { useState } from "react";

const limit = 5_000_000;

export function Attachments({ isRequired, isDisabled }: { isRequired?: boolean; isDisabled?: boolean }) {
  const [tooBig, setTooBig] = useState<string>();
  return (
    <FileField
      label="Attachments"
      name="files"
      allowsMultiple
      accept={["image/*", ".pdf"]}
      isRequired={isRequired}
      isDisabled={isDisabled}
      isInvalid={!!tooBig}
      onChange={(files) => setTooBig(files.find((file) => file.size > limit)?.name)}
      description="Pictures or PDFs, up to 5 MB each."
      errorMessage={tooBig && `${tooBig} is over 5 MB.`}
    />
  );
}
