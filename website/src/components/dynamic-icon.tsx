import * as LucideIcons from "lucide-react";
import { HelpCircle, type LucideProps } from "lucide-react";

type IconName = keyof typeof LucideIcons;

export function DynamicIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = (LucideIcons[name as IconName] as React.ComponentType<LucideProps>) ?? HelpCircle;
  return <Icon {...props} />;
}
