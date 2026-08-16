"use client";

import { useRef } from "react";

export function OTPInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digits = value.padEnd(6, " ").slice(0, 6).split("");

  function setDigit(index: number, digit: string) {
    const next = digits.map((item) => item.trim());
    next[index] = digit.replace(/\D/g, "").slice(-1);
    onChange(next.join("").slice(0, 6));
    if (digit && index < 5) refs.current[index + 1]?.focus();
  }

  return (
    <div className="flex gap-2" role="group" aria-label="6 digit verification code">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(node) => { refs.current[index] = node; }}
          value={digit.trim()}
          onChange={(event) => setDigit(index, event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Backspace" && !digits[index].trim() && index > 0) refs.current[index - 1]?.focus();
          }}
          onPaste={(event) => {
            event.preventDefault();
            const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
            onChange(pasted);
            refs.current[Math.min(pasted.length, 5)]?.focus();
          }}
          inputMode="numeric"
          aria-label={`OTP digit ${index + 1}`}
          className="h-12 w-11 rounded-xl border border-neutral-200 text-center text-lg font-semibold outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100 sm:h-14 sm:w-12"
        />
      ))}
    </div>
  );
}
