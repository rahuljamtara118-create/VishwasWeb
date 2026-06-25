import {
  Mail, Layers, ShieldCheck, Users, TrendingUp, PieChart, Coins, FileText, Target,
  type LucideIcon,
} from "lucide-react";
import type { IconKey } from "@/lib/content";

const MAP: Record<IconKey, LucideIcon> = {
  mail: Mail, layers: Layers, shield: ShieldCheck, users: Users,
  trend: TrendingUp, pie: PieChart, coins: Coins, file: FileText, target: Target,
};

export function VfIcon({ name, color, size = 23 }: { name: IconKey; color: string; size?: number }) {
  const C = MAP[name];
  return <C size={size} color={color} strokeWidth={1.8} />;
}
