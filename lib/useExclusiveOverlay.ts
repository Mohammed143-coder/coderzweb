"use client";
import { useEffect, useState } from "react";

const OVERLAY_EVENT = "coderzweb:overlay-open";

/** Coordinate floating overlays so only one popup or mobile menu is open at a time. */
export function useExclusiveOverlay(id: string) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onOverlayOpen = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id) setIsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener(OVERLAY_EVENT, onOverlayOpen);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener(OVERLAY_EVENT, onOverlayOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [id]);

  const setOpen = (next: boolean) => {
    if (next) {
      window.dispatchEvent(new CustomEvent(OVERLAY_EVENT, { detail: id }));
    }
    setIsOpen(next);
  };

  return [isOpen, setOpen] as const;
}
