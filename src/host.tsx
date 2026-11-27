// OpenCode remaps runtime imports during its TSX transform. Keep these here:
// imports in plain .ts helpers can resolve to the plugin's private dependencies.
export { addDefaultParsers, getTreeSitterClient, pathToFiletype, RGBA, SyntaxStyle } from "@opentui/core"
export { createMemo, onCleanup } from "solid-js"
