"use client";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setMessage("Copied"); }
    catch { setMessage("Copy failed"); }
    setTimeout(() => setMessage(""), 2000);
  };
  return (
    <button type="button" className="btn" onClick={copy}>
      <span aria-live="polite">{message || "Copy address"}</span>
      {message === "Copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
    </button>
  );
}
