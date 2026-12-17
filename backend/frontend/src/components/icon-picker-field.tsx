"use client";

import { useMemo, useState } from "react";
import * as LucideIcons from "lucide-react";
import dynamicIconImports from "lucide-react/dynamicIconImports";
import { ChevronsUpDown, HelpCircle, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { BRAND_ICONS, BRAND_ICON_NAMES } from "@/lib/brand-icons";

function kebabToPascal(kebab: string) {
  return kebab
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

const ALL_ICON_NAMES = [
  ...new Set([...BRAND_ICON_NAMES, ...Object.keys(dynamicIconImports).map(kebabToPascal)]),
].sort();

const DEFAULT_ICON_NAMES = [
  ...BRAND_ICON_NAMES,
  "BatteryCharging", "Battery", "BatteryFull", "Car", "Truck", "Bus", "Ship", "Anchor", "Zap", "ZapOff",
  "Wrench", "Settings", "Hammer", "Cog", "ShieldCheck", "Shield", "Award", "Star", "ThumbsUp", "CheckCircle",
  "Clock", "Timer", "Phone", "PhoneCall", "MessageSquare", "Mail", "MapPin", "Navigation", "Truck2", "Package",
  "Boxes", "Tag", "Tags", "Percent", "DollarSign", "CreditCard", "Users", "User", "UserCheck", "Building2",
  "Factory", "Warehouse", "Gauge", "Activity", "TrendingUp", "BarChart", "Sparkles", "Sun", "Wind", "Droplet",
  "Flame", "AlertTriangle", "Info", "HelpCircle", "Home", "Globe", "Send", "ArrowRight", "ChevronRight", "Plus",
  "Recycle", "Leaf", "Heart", "Handshake", "Target",
];

function IconPreview({ name, className }: { name: string; className?: string }) {
  const BrandIcon = BRAND_ICONS[name];
  if (BrandIcon) return <BrandIcon className={className} />;
  const Icon = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name];
  if (!Icon) return <HelpCircle className={className} />;
  return <Icon className={className} />;
}

interface IconPickerFieldProps {
  value: string;
  onChange: (name: string) => void;
}

export function IconPickerField({ value, onChange }: IconPickerFieldProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const results = useMemo(() => {
    if (!search.trim()) return DEFAULT_ICON_NAMES;
    const query = search.trim().toLowerCase();
    return ALL_ICON_NAMES.filter((name) => name.toLowerCase().includes(query)).slice(0, 150);
  }, [search]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button type="button" variant="outline" className="w-full justify-between font-normal">
          <span className="flex items-center gap-2">
            <IconPreview name={value} className="h-4 w-4" />
            {value || "İkon seçin"}
          </span>
          <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="start">
        <div className="border-b border-border/70 p-2">
          <div className="relative">
            <Search className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              autoFocus
              placeholder="İkon ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8 pl-8 text-sm"
            />
          </div>
        </div>
        <div className="grid max-h-72 grid-cols-6 gap-1 overflow-y-auto p-2">
          {results.map((name) => (
            <button
              key={name}
              type="button"
              title={name}
              onClick={() => {
                onChange(name);
                setOpen(false);
                setSearch("");
              }}
              className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-muted ${
                name === value ? "bg-primary/10 text-primary ring-1 ring-primary/30" : "text-foreground/80"
              }`}
            >
              <IconPreview name={name} className="h-[18px] w-[18px]" />
            </button>
          ))}
          {results.length === 0 && (
            <p className="col-span-6 py-6 text-center text-xs text-muted-foreground">Sonuç bulunamadı.</p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
