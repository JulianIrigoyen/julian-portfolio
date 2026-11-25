"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL } from "../portfolio/projects";

export default function CopyEmail({ className }: { className?: string }) {
  const [message, setMessage] = useState("Copy email");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button type="button" className={className} onClick={async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        setMessage("Email copied");
      } catch { setMessage("Select the address to copy"); }
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMessage("Copy email"), 3000);
    }}><span aria-live="polite">{message}</span></button>
  );
}
