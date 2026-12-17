"use client";

import { Textarea } from "@/components/ui/textarea";

interface LinesInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  rows?: number;
}

export function LinesInput({ value, onChange, placeholder, rows = 4 }: LinesInputProps) {
  return (
    <Textarea
      value={value.join("\n")}
      onChange={(e) => onChange(e.target.value.split("\n"))}
      onBlur={(e) => onChange(e.target.value.split("\n").map((l) => l.trim()).filter(Boolean))}
      placeholder={placeholder}
      rows={rows}
    />
  );
}
