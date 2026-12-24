/**
 * Lets any plain button open a widget without loading the widgets first:
 * give it data-ui="palette" (or "scheduler", "inspect"). Requests made before
 * the widgets have loaded wait here and run as soon as they're ready.
 */
export type UIAction = "palette" | "scheduler" | "inspect";

let handler: ((a: UIAction) => void) | null = null;
const waiting: UIAction[] = [];

export function requestUI(action: UIAction) {
  if (handler) handler(action);
  else waiting.push(action);
}

export function setUIHandler(next: ((a: UIAction) => void) | null) {
  handler = next;
  if (next) waiting.splice(0).forEach(next);
}
