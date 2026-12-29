import type { PagefindInput } from "@pagefind/component-ui";
import { searchMessages } from "../i18n/zh-hans";

const trigger = document.querySelector<HTMLButtonElement>(".search-trigger")!;
const dialog = document.querySelector<HTMLDialogElement>(".search-dialog")!;
const input = dialog.querySelector<PagefindInput>("pagefind-input")!;
const error = dialog.querySelector<HTMLElement>('[role="alert"]')!;

function unavailable() {
  error.hidden = false;
  input.hidden = true;
  if (dialog.open) dialog.querySelector<HTMLButtonElement>("button[command=close]")?.focus();
}

async function loadSearch() {
  const { getInstanceManager } = await import("@pagefind/component-ui");
  const instance = getInstanceManager().getInstance();
  if (document.documentElement.lang === "zh-Hans") instance.setTranslations(searchMessages);
  instance.on("error", unavailable);
  instance.on("search", () => dialog.scrollTo(0, 0));

  // Pagefind appends its live regions to the body, which is inert outside a modal.
  const announcements = document.querySelector("[data-pagefind-announcer]");
  if (announcements) dialog.append(announcements);
  await instance.triggerLoad();
  if (!error.hidden) return;
  input.hidden = false;
  if (dialog.open) input.focus();
}

input.addEventListener(
  "input",
  (event) => {
    if (!(event instanceof InputEvent && event.isComposing)) return;
    // Pagefind reads the field after its delay. Cancel any pending search before it sees preedit text.
    input.searchID++;
    event.stopPropagation();
  },
  { capture: true },
);
input.addEventListener("compositionend", (event) => {
  event.target?.dispatchEvent(new InputEvent("input", { bubbles: true }));
});

// Once the input exists, the dialog focuses it on its own.
dialog.addEventListener(
  "beforetoggle",
  () => {
    loadSearch().catch(unavailable);
  },
  { once: true },
);

dialog.addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (event.target instanceof Element && event.target.closest("a")) dialog.close();
});

document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.isComposing || event.altKey || event.shiftKey) return;
  if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
  event.preventDefault();
  if (dialog.open) input.focus();
  else dialog.showModal();
});

trigger.hidden = false;
