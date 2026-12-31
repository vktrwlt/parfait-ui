/** A whole form, with a server error. The browser checks the fields; submit runs only when they are valid. */
import { Box, Button, Checkbox, Field, Form, Select } from "@parfait-ui/react";
import { useState } from "react";

export function SignUpForm({ signUp }: { signUp: (data: FormData) => Promise<void> }) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string>();
  return (
    <Box maxWidth="sm">
      <Form
        onSubmit={async (event) => {
          event.preventDefault();
          if (sending) return;
          setSending(true);
          setError(undefined);
          try {
            await signUp(new FormData(event.currentTarget));
          } catch (e) {
            setError(e instanceof Error ? e.message : "Something went wrong. Try again.");
          } finally {
            setSending(false);
          }
        }}
        actions={
          <Button type="submit" isPending={sending}>
            Create account
          </Button>
        }
      >
        <Field label="Name" name="name" isRequired autoComplete="name" />
        <Field label="Email" name="email" type="email" isRequired serverError={error} autoComplete="email" />
        <Select
          label="What do you do?"
          name="role"
          isRequired
          options={[
            { value: "design", label: "Design" },
            { value: "engineering", label: "Engineering" },
            { value: "other", label: "Something else" },
          ]}
        />
        <Checkbox name="news">Send me product news</Checkbox>
      </Form>
    </Box>
  );
}
