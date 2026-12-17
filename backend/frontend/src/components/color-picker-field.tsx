"use client";

import { Input } from "@/components/ui/input";

const DEFAULT_COLOR = "#1e3a5f";

interface ColorPickerFieldProps {
  value: string | null;
  onChange: (value: string | null) => void;
}

export function ColorPickerField({ value, onChange }: ColorPickerFieldProps) {
  const swatchValue = value && /^#[0-9a-fA-F]{3,8}$/.test(value) ? value : DEFAULT_COLOR;

  return (
    <div className="flex items-center gap-2">
      <input
        type="color"
        value={swatchValue}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-10 shrink-0 cursor-pointer rounded-md border border-input bg-transparent p-0.5"
      />
      <Input
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value || null)}
        placeholder="Varsayılan (#1e3a5f)"
        className="text-xs"
      />
    </div>
  );
}
