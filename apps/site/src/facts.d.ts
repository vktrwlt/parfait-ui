declare module "virtual:facts" {
  const facts: {
    package: string;
    components: number;
    tools: number;
    tiers: { primitive: number; semantic: number; component: number };
    brands: Record<string, { title: string }>;
    defaultBrand: string;
    brandFile: string;
    chain: { raw: string; purpose: string; component: string; style: string };
    answers: { need: string; component: "Dialog" | "DatePicker" | "Switch"; found: string; avoid: string }[];
    mistake: string;
    note: string;
    messages: string[];
    foundations: number;
    decisions: number;
    decision: string;
    rules: string;
    belongs: string;
    steps: number;
  };
  export default facts;
}
