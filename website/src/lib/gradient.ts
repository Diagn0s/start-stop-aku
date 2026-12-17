import type { CSSProperties } from "react";

/**
 * Gradients are either a legacy Tailwind fragment (e.g. "from-blue-500 to-cyan-400")
 * or a CMS-generated CSS value (e.g. "linear-gradient(135deg, #1e3a5f, #e85d26)").
 * Tailwind's build-time scanner can't see admin-picked hex colors, so the CSS form
 * is rendered via inline style instead of a utility class.
 */
function isCssGradient(gradient: string) {
  return gradient.startsWith("linear-gradient(");
}

export function gradientClass(gradient: string, direction: string = "br"): string {
  return isCssGradient(gradient) ? "" : `bg-gradient-to-${direction} ${gradient}`;
}

export function gradientStyle(gradient: string): CSSProperties | undefined {
  return isCssGradient(gradient) ? { background: gradient } : undefined;
}
