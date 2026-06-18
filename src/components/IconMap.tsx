import { Heart, Shield, Users, MapPin, BadgeCheck, Headphones, ClipboardCheck, Hospital, LucideIcon } from "lucide-react";

const iconRegistry: Record<string, LucideIcon> = {
  Heart,
  Shield,
  Users,
  MapPin,
  BadgeCheck,
  Headphones,
  ClipboardCheck,
  Hospital,
  Facebook: Heart,
  Instagram: Heart,
  Linkedin: Heart,
  Youtube: Heart,
};

export function iconFor(name: string): LucideIcon {
  return iconRegistry[name] ?? Shield;
}
