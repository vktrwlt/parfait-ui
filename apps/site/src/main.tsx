import "@parfait-ui/react/styles.css";
import "./app.css";
import { Provider, Toaster, type Brand } from "@parfait-ui/react";
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import facts from "virtual:facts";
import { Page } from "./Page";

function App() {
  const [flavor, setFlavor] = useState(facts.defaultBrand as Brand);
  return (
    <Provider brand={flavor} defaultTheme="system">
      <Page flavor={flavor} onFlavorChange={setFlavor} />
      <Toaster />
    </Provider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
