import {
  GraduationCap,
  Languages,
  Sparkles,
  HeartHandshake,
  MonitorSmartphone,
  FlaskConical,
  Trophy,
  Music,
  BookOpenCheck,
  ShieldCheck,
  Laptop,
  Dumbbell,
  Palette,
  School,
  Bus,
  BookOpen,
  Utensils,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  GraduationCap,
  Languages,
  Sparkles,
  HeartHandshake,
  MonitorSmartphone,
  FlaskConical,
  Trophy,
  Music,
  BookOpenCheck,
  ShieldCheck,
  Laptop,
  Dumbbell,
  Palette,
  School,
  Bus,
  BookOpen,
  Utensils,
  Stethoscope,
};

export default function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = map[name] ?? Sparkles;
  return <Cmp className={className} />;
}
