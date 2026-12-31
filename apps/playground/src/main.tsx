import "@parfait-ui/react/styles.css";
import "./app.css";
import { Button, Dialog, Field, Heading, Provider, useProvider } from "@parfait-ui/react";
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";

const variants = ["primary", "secondary", "ghost", "danger"] as const;
const modes = ["system", "light", "dark"] as const;
const densities = ["compact", "normal", "comfortable"] as const;

function Samples({ title, theme }: { title: string; theme?: "light" | "dark" }) {
  const [saving, setSaving] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <section className="sample" data-theme={theme} aria-label={title}>
      <Heading level={2}>{title}</Heading>
      <div className="row">
        {variants.map((v) => (
          <Button key={v} appearance={v}>
            {v}
          </Button>
        ))}
      </div>
      <div className="row">
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
        <Button isDisabled>Disabled</Button>
        <Button className="square">Square</Button>
        <Button isPending={saving} onPress={() => setSaving(true)}>
          Save
        </Button>
        <Button appearance="secondary" onPress={() => setCount(count + 1)}>
          Pressed {count}
        </Button>
      </div>
      <div className="row fields">
        <Field label="City" name="city" defaultValue="Lisbon" description="Where you live now." />
        <Field label="Postcode" isInvalid defaultValue="abc" errorMessage="Use numbers only." />
        <Field label="Country" isDisabled placeholder="Not available" />
      </div>
      <div className="row">
        <EditProfile />
        <DeleteAccount />
        <LongDialog />
      </div>
    </section>
  );
}

function EditProfile() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  return (
    <>
      <Dialog
        trigger={<Button appearance="secondary">Edit profile</Button>}
        isOpen={open}
        onOpenChange={setOpen}
        title="Edit profile"
        onSubmit={(e) => {
          e.preventDefault();
          setEmail(String(new FormData(e.currentTarget).get("email")));
          setOpen(false);
        }}
        actions={
          <>
            <Button appearance="ghost" slot="close">
              Cancel
            </Button>
            <Button type="submit">Update</Button>
          </>
        }
      >
        <Field label="Email" name="email" type="email" isRequired autoFocus placeholder="you@example.com" description="We only use this to sign you in." />
      </Dialog>
      {email && <span>Email: {email}</span>}
    </>
  );
}

function DeleteAccount() {
  return (
    <Dialog
      trigger={<Button appearance="danger">Delete account</Button>}
      title="Delete your account?"
      role="alertdialog"
      size="sm"
      actions={
        <>
          <Button appearance="ghost" slot="close" autoFocus>
            Keep it
          </Button>
          <Button appearance="danger" slot="close">
            Delete
          </Button>
        </>
      }
    >
      You can't undo this.
    </Dialog>
  );
}

function LongDialog() {
  return (
    <Dialog trigger={<Button appearance="ghost">Read terms</Button>} title="Terms" actions={<Button slot="close">Done</Button>}>
      {Array.from({ length: 40 }, (_, i) => (
        <p key={i}>Paragraph {i + 1}</p>
      ))}
    </Dialog>
  );
}

function App() {
  const { theme: mode, setTheme, density, setDensity } = useProvider();
  return (
    <main>
      <Heading level={1}>Parfait UI playground</Heading>
      <div className="row" role="group" aria-label="Page theme">
        {modes.map((m) => (
          <Button key={m} size="sm" appearance={m === mode ? "primary" : "secondary"} onPress={() => setTheme(m)}>
            {`Use ${m}`}
          </Button>
        ))}
      </div>
      <div className="row" role="group" aria-label="Page density">
        {densities.map((d) => (
          <Button key={d} size="sm" appearance={d === density ? "primary" : "secondary"} onPress={() => setDensity(d)}>
            {`Use ${d}`}
          </Button>
        ))}
      </div>
      <Samples title="Page theme sample" />
      <Samples title="Always light" theme="light" />
      <Samples title="Always dark" theme="dark" />
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider>
      <App />
    </Provider>
  </StrictMode>,
);
