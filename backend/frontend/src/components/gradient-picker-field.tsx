"use client";

import { useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const GRADIENT_REGEX = /^linear-gradient\((\d+)deg,\s*(#[0-9a-fA-F]{3,8}),\s*(#[0-9a-fA-F]{3,8})\)$/;

interface ParsedGradient {
  angle: number;
  color1: string;
  color2: string;
}

function parseGradient(value: string): ParsedGradient {
  const match = value.match(GRADIENT_REGEX);
  if (match) {
    return { angle: Number(match[1]), color1: match[2], color2: match[3] };
  }
  return { angle: 135, color1: "#1e3a5f", color2: "#e85d26" };
}

function buildGradient({ angle, color1, color2 }: ParsedGradient) {
  return `linear-gradient(${angle}deg, ${color1}, ${color2})`;
}

interface GradientPickerFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export function GradientPickerField({ value, onChange }: GradientPickerFieldProps) {
  const isLegacy = value.length > 0 && !GRADIENT_REGEX.test(value);
  const parsed = useMemo(() => parseGradient(value), [value]);

  function update(partial: Partial<ParsedGradient>) {
    onChange(buildGradient({ ...parsed, ...partial }));
  }

  return (
    <div className="space-y-3 rounded-xl border border-border/70 p-3">
      <div
        className="h-16 w-full rounded-lg ring-1 ring-border"
        style={{ background: isLegacy ? undefined : buildGradient(parsed) }}
      >
        {isLegacy && (
          <div className={`flex h-full w-full items-center justify-center rounded-lg bg-gradient-to-br ${value} text-center text-[11px] font-medium text-white/90`}>
            Eski format — bir renk değiştirin
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Renk 1</Label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={parsed.color1}
              onChange={(e) => update({ color1: e.target.value })}
              className="h-8 w-9 shrink-0 cursor-pointer rounded-md border border-input bg-transparent p-0.5"
            />
            <Input
              value={parsed.color1}
              onChange={(e) => update({ color1: e.target.value })}
              className="h-8 text-xs"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Renk 2</Label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={parsed.color2}
              onChange={(e) => update({ color2: e.target.value })}
              className="h-8 w-9 shrink-0 cursor-pointer rounded-md border border-input bg-transparent p-0.5"
            />
            <Input
              value={parsed.color2}
              onChange={(e) => update({ color2: e.target.value })}
              className="h-8 text-xs"
            />
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs text-muted-foreground">Açı</Label>
          <span className="text-xs font-medium text-foreground">{parsed.angle}°</span>
        </div>
        <input
          type="range"
          min={0}
          max={360}
          step={5}
          value={parsed.angle}
          onChange={(e) => update({ angle: Number(e.target.value) })}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-muted accent-foreground"
        />
      </div>
    </div>
  );
}
