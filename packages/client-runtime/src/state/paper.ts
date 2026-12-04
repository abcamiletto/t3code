import { WS_METHODS } from "@t3tools/contracts";
import type { Atom } from "effect/reactivity";

import type * as EnvironmentRegistry from "../connection/registry.ts";
import {
  createEnvironmentRpcCommand,
  createEnvironmentRpcQueryAtomFamily,
  createEnvironmentRpcSubscriptionAtomFamily,
} from "./runtime.ts";

export function createPaperEnvironmentAtoms<R, E>(
  runtime: Atom.AtomRuntime<EnvironmentRegistry.EnvironmentRegistry | R, E>,
) {
  return {
    state: createEnvironmentRpcSubscriptionAtomFamily(runtime, {
      label: "paper:state",
      tag: WS_METHODS.paperSubscribe,
    }),
    build: createEnvironmentRpcCommand(runtime, {
      label: "paper:build",
      tag: WS_METHODS.paperBuild,
    }),
    selectEntryPoint: createEnvironmentRpcCommand(runtime, {
      label: "paper:select-entry-point",
      tag: WS_METHODS.paperSelectEntryPoint,
    }),
    // The input carries the build revision, so a cached preview never outlives its document.
    preview: createEnvironmentRpcQueryAtomFamily(runtime, {
      label: "paper:preview",
      tag: WS_METHODS.paperPreview,
      staleTimeMs: Infinity,
      idleTtlMs: 10 * 60_000,
    }),
    // Typeset once per proposal and entry point; the server keeps the result.
    typesetProposal: createEnvironmentRpcQueryAtomFamily(runtime, {
      label: "paper:typeset-proposal",
      tag: WS_METHODS.paperTypesetProposal,
      staleTimeMs: Infinity,
      idleTtlMs: 10 * 60_000,
    }),
    locateSource: createEnvironmentRpcCommand(runtime, {
      label: "paper:locate-source",
      tag: WS_METHODS.paperLocateSource,
    }),
    resolveProposal: createEnvironmentRpcCommand(runtime, {
      label: "paper:resolve-proposal",
      tag: WS_METHODS.paperResolveProposal,
    }),
  };
}
