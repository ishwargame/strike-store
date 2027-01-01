import { useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { CheckIcon, CopyIcon } from "./icons";

type CopyState = "idle" | "ok" | "fail";

type CopyButtonProps = {
  value: string;
  label?: string;
  copiedLabel?: string;
  failedLabel?: string;
  /** Element id whose text should be selected if the clipboard is unavailable. */
  targetId?: string;
  className?: string;
  ariaLabel?: string;
};

function legacyCopy(value: string): boolean {
  try {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

function selectText(id: string) {
  try {
    const el = document.getElementById(id);
    const selection = window.getSelection();
    if (!el || !selection) return;
    const range = document.createRange();
    range.selectNodeContents(el);
    selection.removeAllRanges();
    selection.addRange(range);
  } catch {
    /* selecting is a best-effort fallback */
  }
}

export function CopyButton({
  value,
  label = "Copy IP",
  copiedLabel = "Copied!",
  failedLabel = "Copy failed",
  targetId,
  className,
  ariaLabel,
}: CopyButtonProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    []
  );

  const handleClick = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) ok = legacyCopy(value);
    if (!ok && targetId) selectText(targetId);

    setState(ok ? "ok" : "fail");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), ok ? 2200 : 4000);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel ?? label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-bolt px-5 py-3",
        "font-display text-base font-bold tracking-[0.08em] text-night uppercase",
        "shadow-[0_5px_0_0_#9c6600] transition-[transform,background-color,box-shadow] duration-150",
        "hover:bg-bolt-soft active:translate-y-[3px] active:shadow-[0_2px_0_0_#9c6600]",
        state === "fail" && "bg-rose-400 shadow-[0_5px_0_0_#8c2b3e] hover:bg-rose-300",
        className
      )}
    >
      {state === "ok" ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
      <span aria-live="polite">{state === "ok" ? copiedLabel : state === "fail" ? failedLabel : label}</span>
    </button>
  );
}
