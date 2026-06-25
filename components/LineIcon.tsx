import {
  TrendingUp, Coins, FileText, Monitor, Users, Heart, Zap, Award, ShieldCheck,
  Mail, BarChart3, Phone, RefreshCw, Lock, Headset, Stethoscope, Car, Scroll,
  Building2, FolderOpen, MapPin, Smartphone, type LucideIcon,
} from "lucide-react";

export type LineKey =
  | "trend" | "coins" | "file" | "monitor" | "users" | "heart" | "zap" | "award" | "shield"
  | "mail" | "bars" | "phone" | "refresh" | "lock" | "headset" | "hospital" | "car" | "scroll"
  | "building" | "folder" | "pin" | "smartphone";

const MAP: Record<LineKey, LucideIcon> = {
  trend: TrendingUp, coins: Coins, file: FileText, monitor: Monitor, users: Users,
  heart: Heart, zap: Zap, award: Award, shield: ShieldCheck, mail: Mail, bars: BarChart3,
  phone: Phone, refresh: RefreshCw, lock: Lock, headset: Headset, hospital: Stethoscope,
  car: Car, scroll: Scroll, building: Building2, folder: FolderOpen, pin: MapPin, smartphone: Smartphone,
};

export function LineIcon({ name, color, size = 22 }: { name: LineKey; color: string; size?: number }) {
  const C = MAP[name];
  return <C size={size} color={color} strokeWidth={1.8} />;
}
