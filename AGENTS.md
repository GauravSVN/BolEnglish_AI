# Project Rules: BolEnglish AI

## 1. Preserve Existing Features & Core UI
- **Never remove, disable, or redesign existing features or core UI** unless the user explicitly asks to remove or replace them.
- When optimizing layouts for mobile, keep 100% of desktop features accessible (e.g., via responsive tab switchers or clean stacking) rather than deleting controls.

## 2. Mobile-First & Zero-Overlap Layout Guardrails
- **Grid & Flex Containment**: Always add `min-w-0` to CSS Grid (`grid-cols-*`) and Flex (`flex-1`) children that hold inputs, horizontal-scroll strips, or cards so columns never expand and overlap adjacent elements.
- **Sticky & Overflow**: Use `overflow-x: clip` (`overflow-x-clip`) on `html`/`body` instead of `overflow-x: hidden` so `position: sticky` headers and mobile tab bars work reliably.
- **Search Inputs**: Wrap `<input>` + `<Search />` icon in their own dedicated `relative` container (separate from suggestion dropdowns), using `top-1/2 -translate-y-1/2 pointer-events-none` and `pl-9`/`pl-10`.
- **3D Cards**: Include `-webkit-backface-visibility: hidden` / `-webkit-transform-style: preserve-3d` and `pointer-events-none` on the inactive card face.
- **Visual Verification**: Before reporting UI fixes as complete, capture and inspect real mobile and desktop screenshots of the live app to confirm zero overlap or clipping.
