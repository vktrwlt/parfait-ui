import type { Component } from "../../packages/mcp/src/types.ts";
import type { ComponentMetadata } from "../../packages/react/src/metadata.ts";

export declare const usualSlots: Record<string, string[]>;
export declare const holding: (props: Component["parts"][number]["props"]) => string[];
export declare function wholeMetadata(metadata: ComponentMetadata, props: Component["parts"][number]["props"]): Component["metadata"];
