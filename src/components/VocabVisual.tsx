import React from 'react';
import {
  Activity,
  AlarmClock,
  Award,
  Backpack,
  Bike,
  BookOpen,
  Briefcase,
  Building2,
  Bus,
  Camera,
  Car,
  Cloud,
  CloudRain,
  Coffee,
  Compass,
  Crown,
  Droplets,
  Dumbbell,
  Earth,
  Flame,
  Flower2,
  Gamepad2,
  Gift,
  Glasses,
  Globe,
  GraduationCap,
  Heart,
  Home,
  KeyRound,
  Lamp,
  Laptop,
  Leaf,
  Lightbulb,
  MapPin,
  MessageCircle,
  Microscope,
  Moon,
  Mountain,
  Music,
  Newspaper,
  Palette,
  PenLine,
  Plane,
  Recycle,
  Ruler,
  Scissors,
  ShieldCheck,
  Ship,
  ShoppingBag,
  Smile,
  Snowflake,
  Sparkles,
  Star,
  Sun,
  Telescope,
  Ticket,
  TrainFront,
  Trees,
  Trophy,
  Umbrella,
  Users,
  Utensils,
  Wallet,
  Watch,
  Wind,
  Zap,
  type LucideIcon,
} from 'lucide-react';

interface VocabVisualProps {
  word: string;
  tr?: string;
  category?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', { box: string; icon: string; radius: string }> = {
  sm: { box: 'w-11 h-11', icon: 'w-5 h-5', radius: 'rounded-xl' },
  md: { box: 'w-20 h-20', icon: 'w-9 h-9', radius: 'rounded-2xl' },
  lg: { box: 'w-28 h-28', icon: 'w-12 h-12', radius: 'rounded-3xl' },
};

function stripArticle(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/^(der|die|das|ein|eine|einen|the|a|an)\s+/i, '')
    .trim();
}

function normalizeText(word: string, tr?: string): string {
  const cleanWord = stripArticle(word);
  const cleanTr = (tr ?? '').toLowerCase().trim();
  return `${cleanWord} | ${cleanTr}`;
}

function hasAny(hay: string, terms: string[]): boolean {
  const tokens = hay
    .split(/[^a-z0-9äöüßçğıöşü]+/i)
    .filter(Boolean);
  return terms.some((t) => {
    const lt = t.toLowerCase();
    if (lt.includes(' ')) return hay.includes(lt);
    return tokens.includes(lt);
  });
}

/* ---------- 1. COLOR SWATCHES ---------- */
const COLOR_MAP: { terms: string[]; hex: string; border: string; bg: string; label?: string }[] = [
  { terms: ['red', 'rot', 'kırmızı', 'crimson'], hex: '#EF4444', border: 'border-red-200', bg: 'bg-red-50' },
  { terms: ['blue', 'blau', 'mavi', 'navy'], hex: '#2563EB', border: 'border-blue-200', bg: 'bg-blue-50' },
  { terms: ['green', 'grün', 'gruen', 'yeşil'], hex: '#10B981', border: 'border-emerald-200', bg: 'bg-emerald-50' },
  { terms: ['yellow', 'gelb', 'sarı'], hex: '#FACC15', border: 'border-amber-200', bg: 'bg-amber-50' },
  { terms: ['orange', 'turuncu'], hex: '#F97316', border: 'border-orange-200', bg: 'bg-orange-50' },
  { terms: ['purple', 'violet', 'lila', 'violett', 'mor'], hex: '#8B5CF6', border: 'border-violet-200', bg: 'bg-violet-50' },
  { terms: ['pink', 'rosa', 'pembe'], hex: '#EC4899', border: 'border-pink-200', bg: 'bg-pink-50' },
  { terms: ['brown', 'braun', 'kahverengi'], hex: '#92400E', border: 'border-amber-300', bg: 'bg-amber-50' },
  { terms: ['black', 'schwarz', 'siyah'], hex: '#0F172A', border: 'border-slate-300', bg: 'bg-slate-100' },
  { terms: ['white', 'weiß', 'weiss', 'beyaz'], hex: '#FFFFFF', border: 'border-slate-300', bg: 'bg-slate-50' },
  { terms: ['grey', 'gray', 'grau', 'gri'], hex: '#64748B', border: 'border-slate-300', bg: 'bg-slate-100' },
];

/* ---------- 2. NUMBERS ---------- */
const NUMBER_MAP: Record<string, number> = {
  zero: 0, null: 0, sıfır: 0,
  one: 1, eins: 1, ein: 1, bir: 1,
  two: 2, zwei: 2, iki: 2,
  three: 3, drei: 3, üç: 3,
  four: 4, vier: 4, dört: 4,
  five: 5, fünf: 5, fuenf: 5, beş: 5,
  six: 6, sechs: 6, altı: 6,
  seven: 7, sieben: 7, yedi: 7,
  eight: 8, acht: 8, sekiz: 8,
  nine: 9, neun: 9, dokuz: 9,
  ten: 10, zehn: 10, on: 10,
  eleven: 11, elf: 11,
  twelve: 12, zwölf: 12, zwoelf: 12,
  thirteen: 13, dreizehn: 13,
  fourteen: 14, vierzehn: 14,
  fifteen: 15, fünfzehn: 15,
  twenty: 20, zwanzig: 20, yirmi: 20,
  thirty: 30, dreißig: 30, otuz: 30,
  fifty: 50, fünfzig: 50, elli: 50,
  hundred: 100, hundert: 100,
};

function findNumber(word: string, tr?: string): number | null {
  const cleanW = stripArticle(word);
  if (cleanW in NUMBER_MAP) return NUMBER_MAP[cleanW];
  if (/^\d{1,3}$/.test(cleanW)) return Number(cleanW);
  const trFirst = (tr ?? '').toLowerCase().trim().split(/[,/]/)[0]?.trim();
  if (trFirst && trFirst in NUMBER_MAP) return NUMBER_MAP[trFirst];
  return null;
}

/* ---------- 3. BESPOKE SVG ILLUSTRATIONS ---------- */
function renderCustomSvg(hay: string): { bg: string; border: string; svg: React.ReactNode } | null {
  // ANIMALS
  if (hasAny(hay, ['cat', 'kitten', 'katze', 'kedi'])) {
    return {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <path d="M16 26 L14 10 L27 20 Z" fill="#F59E0B" />
          <path d="M48 26 L50 10 L37 20 Z" fill="#F59E0B" />
          <path d="M18 24 L17 15 L25 21 Z" fill="#FDE68A" />
          <path d="M46 24 L47 15 L39 21 Z" fill="#FDE68A" />
          <circle cx="32" cy="36" r="19" fill="#FBBF24" />
          <circle cx="25" cy="33" r="3" fill="#1E293B" />
          <circle cx="39" cy="33" r="3" fill="#1E293B" />
          <circle cx="26" cy="32" r="1" fill="#FFF" />
          <circle cx="40" cy="32" r="1" fill="#FFF" />
          <path d="M29 40 L35 40 L32 43.5 Z" fill="#F43F5E" />
          <path d="M27 45 Q32 49 37 45" stroke="#78350F" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M12 37 L22 39 M12 42 L22 41 M52 37 L42 39 M52 42 L42 41" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['dog', 'puppy', 'hund', 'köpek'])) {
    return {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <ellipse cx="16" cy="31" rx="8" ry="15" transform="rotate(14 16 31)" fill="#92400E" />
          <ellipse cx="48" cy="31" rx="8" ry="15" transform="rotate(-14 48 31)" fill="#92400E" />
          <circle cx="32" cy="33" r="18" fill="#D97706" />
          <ellipse cx="32" cy="40" rx="11" ry="8.5" fill="#FDE68A" />
          <circle cx="25" cy="29" r="3" fill="#1E293B" />
          <circle cx="39" cy="29" r="3" fill="#1E293B" />
          <circle cx="26" cy="28" r="1" fill="#FFF" />
          <circle cx="40" cy="28" r="1" fill="#FFF" />
          <ellipse cx="32" cy="37" rx="4" ry="3" fill="#1E293B" />
          <path d="M28 43 Q32 47 36 43" stroke="#78350F" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['bird', 'vogel', 'kuş'])) {
    return {
      bg: 'bg-sky-50',
      border: 'border-sky-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <ellipse cx="31" cy="36" rx="17" ry="13" fill="#0EA5E9" />
          <circle cx="42" cy="25" r="10" fill="#0284C7" />
          <path d="M51 24 L60 27 L51 30 Z" fill="#F59E0B" />
          <circle cx="45" cy="23" r="2.2" fill="#FFF" />
          <circle cx="45.8" cy="23" r="1.2" fill="#0F172A" />
          <path d="M22 36 Q30 24 38 38 Q29 44 22 36 Z" fill="#38BDF8" />
          <path d="M16 33 L8 27 L11 38 Z" fill="#0369A1" />
          <path d="M28 48 L26 55 M35 48 L36 55" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['fish', 'fisch', 'balık'])) {
    return {
      bg: 'bg-cyan-50',
      border: 'border-cyan-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <path d="M16 32 L5 20 L8 32 L5 44 Z" fill="#06B6D4" />
          <ellipse cx="34" cy="32" rx="20" ry="13" fill="#22D3EE" />
          <path d="M28 19 Q34 11 40 20" fill="#0891B2" />
          <circle cx="45" cy="29" r="3" fill="#FFF" />
          <circle cx="46" cy="29" r="1.5" fill="#0F172A" />
          <path d="M31 24 Q25 32 31 40" stroke="#0891B2" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M24 27 Q19 32 24 37" stroke="#0E7490" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['rabbit', 'bunny', 'hase', 'kaninchen', 'tavşan'])) {
    return {
      bg: 'bg-pink-50',
      border: 'border-pink-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <ellipse cx="24" cy="18" rx="6" ry="14" transform="rotate(-10 24 18)" fill="#E2E8F0" />
          <ellipse cx="40" cy="18" rx="6" ry="14" transform="rotate(10 40 18)" fill="#E2E8F0" />
          <ellipse cx="24" cy="19" rx="3" ry="9" transform="rotate(-10 24 19)" fill="#F9A8D4" />
          <ellipse cx="40" cy="19" rx="3" ry="9" transform="rotate(10 40 19)" fill="#F9A8D4" />
          <circle cx="32" cy="39" r="16" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="26" cy="36" r="2.6" fill="#0F172A" />
          <circle cx="38" cy="36" r="2.6" fill="#0F172A" />
          <circle cx="32" cy="42" r="2.5" fill="#F472B6" />
          <path d="M28 46 Q32 49 36 46" stroke="#64748B" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['bear', 'bär', 'baer', 'ayı'])) {
    return {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <circle cx="17" cy="20" r="8" fill="#78350F" />
          <circle cx="47" cy="20" r="8" fill="#78350F" />
          <circle cx="17" cy="20" r="4" fill="#D97706" />
          <circle cx="47" cy="20" r="4" fill="#D97706" />
          <circle cx="32" cy="35" r="19" fill="#92400E" />
          <ellipse cx="32" cy="41" rx="9" ry="7" fill="#FDE68A" />
          <circle cx="25" cy="31" r="2.8" fill="#0F172A" />
          <circle cx="39" cy="31" r="2.8" fill="#0F172A" />
          <ellipse cx="32" cy="38.5" rx="3.5" ry="2.5" fill="#1E293B" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['lion', 'löwe', 'loewe', 'aslan'])) {
    return {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <circle cx="32" cy="32" r="23" fill="#D97706" />
          <circle cx="32" cy="33" r="15" fill="#FCD34D" />
          <circle cx="26" cy="30" r="2.5" fill="#1E293B" />
          <circle cx="38" cy="30" r="2.5" fill="#1E293B" />
          <path d="M29 36 L35 36 L32 39.5 Z" fill="#92400E" />
          <path d="M27 42 Q32 45 37 42" stroke="#92400E" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['frog', 'frosch', 'kurbağa'])) {
    return {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <circle cx="21" cy="21" r="8" fill="#22C55E" />
          <circle cx="43" cy="21" r="8" fill="#22C55E" />
          <circle cx="21" cy="21" r="4.5" fill="#FFF" />
          <circle cx="43" cy="21" r="4.5" fill="#FFF" />
          <circle cx="21" cy="21" r="2.2" fill="#0F172A" />
          <circle cx="43" cy="21" r="2.2" fill="#0F172A" />
          <ellipse cx="32" cy="37" rx="21" ry="15" fill="#4ADE80" />
          <path d="M20 40 Q32 47 44 40" stroke="#166534" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['bee', 'biene', 'arı', 'insect', 'böcek'])) {
    return {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <ellipse cx="27" cy="20" rx="10" ry="7" transform="rotate(-25 27 20)" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
          <ellipse cx="39" cy="20" rx="10" ry="7" transform="rotate(25 39 20)" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
          <ellipse cx="32" cy="36" rx="18" ry="13" fill="#FACC15" />
          <rect x="21" y="25" width="5" height="22" rx="2.5" fill="#1E293B" />
          <rect x="31" y="24" width="5" height="24" rx="2.5" fill="#1E293B" />
          <circle cx="44" cy="33" r="2.3" fill="#1E293B" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['butterfly', 'schmetterling', 'kelebek'])) {
    return {
      bg: 'bg-violet-50',
      border: 'border-violet-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <ellipse cx="20" cy="24" rx="12" ry="10" transform="rotate(-20 20 24)" fill="#A78BFA" />
          <ellipse cx="44" cy="24" rx="12" ry="10" transform="rotate(20 44 24)" fill="#A78BFA" />
          <ellipse cx="22" cy="41" rx="9" ry="8" fill="#F472B6" />
          <ellipse cx="42" cy="41" rx="9" ry="8" fill="#F472B6" />
          <rect x="29.5" y="18" width="5" height="30" rx="2.5" fill="#312E81" />
          <path d="M30 18 Q25 10 21 12 M34 18 Q39 10 43 12" stroke="#312E81" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['elephant', 'elefant', 'fil'])) {
    return {
      bg: 'bg-slate-100',
      border: 'border-slate-300',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <circle cx="16" cy="29" r="11" fill="#94A3B8" />
          <circle cx="48" cy="29" r="11" fill="#94A3B8" />
          <circle cx="16" cy="29" r="6" fill="#CBD5E1" />
          <circle cx="48" cy="29" r="6" fill="#CBD5E1" />
          <circle cx="32" cy="30" r="16" fill="#64748B" />
          <path d="M29 36 Q29 52 38 51 Q41 50 40 46" stroke="#64748B" strokeWidth="7" fill="none" strokeLinecap="round" />
          <circle cx="26" cy="26" r="2.4" fill="#0F172A" />
          <circle cx="38" cy="26" r="2.4" fill="#0F172A" />
        </svg>
      ),
    };
  }

  // FRUITS & FOODS
  if (hasAny(hay, ['apple', 'apfel', 'elma'])) {
    return {
      bg: 'bg-rose-50',
      border: 'border-rose-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <path d="M32 18 Q33 10 38 9" stroke="#78350F" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <ellipse cx="40" cy="14" rx="7" ry="4" transform="rotate(-22 40 14)" fill="#22C55E" />
          <path d="M32 21 C20 15 11 26 13 38 C15 51 25 56 32 52 C39 56 49 51 51 38 C53 26 44 15 32 21 Z" fill="#EF4444" />
          <path d="M21 29 Q19 36 22 42" stroke="#FCA5A5" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['banana', 'banane', 'muz'])) {
    return {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <path d="M16 18 C14 42 30 54 50 47 C43 44 31 38 25 18 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M16 18 L18 12" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['strawberry', 'erdbeere', 'çilek'])) {
    return {
      bg: 'bg-rose-50',
      border: 'border-rose-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <path d="M32 18 L20 14 L26 21 L32 11 L38 21 L44 14 Z" fill="#16A34A" />
          <path d="M15 28 C15 19 49 19 49 28 C49 41 37 54 32 54 C27 54 15 41 15 28 Z" fill="#F43F5E" />
          <circle cx="26" cy="30" r="1.6" fill="#FEF08A" />
          <circle cx="38" cy="30" r="1.6" fill="#FEF08A" />
          <circle cx="32" cy="37" r="1.6" fill="#FEF08A" />
          <circle cx="25" cy="41" r="1.6" fill="#FEF08A" />
          <circle cx="39" cy="41" r="1.6" fill="#FEF08A" />
          <circle cx="32" cy="47" r="1.6" fill="#FEF08A" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['watermelon', 'wassermelone', 'karpuz'])) {
    return {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <path d="M8 26 A24 24 0 0 0 56 26 Z" fill="#15803D" />
          <path d="M12 26 A20 20 0 0 0 52 26 Z" fill="#F43F5E" />
          <circle cx="24" cy="32" r="2" fill="#0F172A" />
          <circle cx="32" cy="37" r="2" fill="#0F172A" />
          <circle cx="40" cy="32" r="2" fill="#0F172A" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['lemon', 'zitrone', 'limon'])) {
    return {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <ellipse cx="32" cy="32" rx="22" ry="15" transform="rotate(-28 32 32)" fill="#FDE047" stroke="#EAB308" strokeWidth="2.5" />
          <path d="M22 28 Q29 22 36 22" stroke="#FEF9C3" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['grape', 'traube', 'üzüm'])) {
    return {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <path d="M32 14 L32 8" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="39" cy="12" rx="6" ry="3.5" fill="#22C55E" />
          <circle cx="24" cy="24" r="7" fill="#7C3AED" />
          <circle cx="38" cy="24" r="7" fill="#8B5CF6" />
          <circle cx="20" cy="35" r="7" fill="#6D28D9" />
          <circle cx="32" cy="35" r="7" fill="#7C3AED" />
          <circle cx="44" cy="35" r="7" fill="#8B5CF6" />
          <circle cx="27" cy="46" r="7" fill="#6D28D9" />
          <circle cx="38" cy="46" r="7" fill="#7C3AED" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['cheese', 'käse', 'kaese', 'peynir'])) {
    return {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <path d="M10 30 L48 16 L54 44 L10 48 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="24" cy="36" r="4" fill="#EAB308" />
          <circle cx="40" cy="34" r="5" fill="#EAB308" />
          <circle cx="34" cy="43" r="2.8" fill="#EAB308" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['bread', 'brot', 'bakery', 'bäckerei', 'ekmek', 'fırın'])) {
    return {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <rect x="10" y="24" width="44" height="24" rx="12" fill="#D97706" />
          <path d="M22 25 L26 35 M32 25 L36 35 M42 25 L45 34" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="32" cy="28" rx="18" ry="5" fill="#F59E0B" opacity="0.55" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['milk', 'milch', 'süt'])) {
    return {
      bg: 'bg-sky-50',
      border: 'border-sky-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <path d="M22 14 L42 14 L46 22 L46 52 L18 52 L18 22 Z" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="18" y="30" width="28" height="14" fill="#38BDF8" />
          <rect x="24" y="10" width="16" height="4" rx="2" fill="#0284C7" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['egg', 'ei', 'yumurta'])) {
    return {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <path d="M32 10 C45 10 50 30 50 39 C50 49 42 54 32 54 C22 54 14 49 14 39 C14 30 19 10 32 10 Z" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="32" cy="36" r="9" fill="#F59E0B" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['broccoli', 'brokkoli', 'brokoli'])) {
    return {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <rect x="27" y="34" width="10" height="20" rx="4" fill="#86EFAC" />
          <circle cx="22" cy="28" r="10" fill="#16A34A" />
          <circle cx="42" cy="28" r="10" fill="#16A34A" />
          <circle cx="32" cy="20" r="12" fill="#22C55E" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['cake', 'kuchen', 'pasta', 'dessert', 'tatlı'])) {
    return {
      bg: 'bg-pink-50',
      border: 'border-pink-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <rect x="14" y="30" width="36" height="22" rx="4" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2" />
          <path d="M14 30 Q20 38 26 30 Q32 38 38 30 Q44 38 50 30 L50 26 L14 26 Z" fill="#F472B6" />
          <rect x="30" y="16" width="4" height="10" fill="#38BDF8" />
          <circle cx="32" cy="13" r="3.5" fill="#F59E0B" />
        </svg>
      ),
    };
  }

  // WEATHER & NATURE
  if (hasAny(hay, ['rainbow', 'regenbogen', 'gökkuşağı'])) {
    return {
      bg: 'bg-sky-50',
      border: 'border-sky-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <path d="M8 46 A24 24 0 0 1 56 46" stroke="#EF4444" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M14 46 A18 18 0 0 1 50 46" stroke="#F59E0B" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M20 46 A12 12 0 0 1 44 46" stroke="#10B981" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M26 46 A6 6 0 0 1 38 46" stroke="#3B82F6" strokeWidth="5" fill="none" strokeLinecap="round" />
        </svg>
      ),
    };
  }
  if (hasAny(hay, ['planet', 'earth', 'erde', 'welt', 'gezegen', 'dünya'])) {
    return {
      bg: 'bg-indigo-50',
      border: 'border-indigo-200',
      svg: (
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <ellipse cx="32" cy="34" rx="26" ry="8" transform="rotate(-18 32 34)" stroke="#F59E0B" strokeWidth="4" fill="none" />
          <circle cx="32" cy="32" r="15" fill="#0EA5E9" />
          <path d="M24 24 Q30 30 25 39 Q32 42 38 35 Q35 28 40 22 Z" fill="#22C55E" />
        </svg>
      ),
    };
  }

  return null;
}

/* ---------- 4. LUCIDE ICON MATCHER ---------- */
interface IconMatch {
  icon: LucideIcon;
  bg: string;
  border: string;
  color: string;
}

const ICON_RULES: { terms: string[]; match: IconMatch }[] = [
  // Weather & Nature
  { terms: ['sun', 'sunny', 'sonne', 'sonnig', 'güneş'], match: { icon: Sun, bg: 'bg-amber-50', border: 'border-amber-200', color: 'text-amber-500' } },
  { terms: ['moon', 'mond', 'ay'], match: { icon: Moon, bg: 'bg-indigo-50', border: 'border-indigo-200', color: 'text-indigo-500' } },
  { terms: ['star', 'stern', 'yıldız'], match: { icon: Star, bg: 'bg-amber-50', border: 'border-amber-200', color: 'text-amber-400' } },
  { terms: ['cloud', 'wolke', 'bulut'], match: { icon: Cloud, bg: 'bg-sky-50', border: 'border-sky-200', color: 'text-sky-500' } },
  { terms: ['rain', 'regen', 'yağmur', 'flood', 'sel'], match: { icon: CloudRain, bg: 'bg-blue-50', border: 'border-blue-200', color: 'text-blue-500' } },
  { terms: ['snow', 'schnee', 'kar', 'avalanche', 'çığ'], match: { icon: Snowflake, bg: 'bg-cyan-50', border: 'border-cyan-200', color: 'text-cyan-500' } },
  { terms: ['wind', 'windy', 'rüzgar'], match: { icon: Wind, bg: 'bg-teal-50', border: 'border-teal-200', color: 'text-teal-500' } },
  { terms: ['tree', 'forest', 'baum', 'wald', 'ağaç', 'orman', 'deforestation'], match: { icon: Trees, bg: 'bg-emerald-50', border: 'border-emerald-200', color: 'text-emerald-600' } },
  { terms: ['flower', 'blume', 'çiçek'], match: { icon: Flower2, bg: 'bg-pink-50', border: 'border-pink-200', color: 'text-pink-500' } },
  { terms: ['leaf', 'blatt', 'yaprak', 'environment', 'umwelt', 'çevre', 'nature', 'natur', 'doğa', 'ecosystem', 'sustainable'], match: { icon: Leaf, bg: 'bg-emerald-50', border: 'border-emerald-200', color: 'text-emerald-600' } },
  { terms: ['mountain', 'berg', 'dağ', 'hill'], match: { icon: Mountain, bg: 'bg-slate-100', border: 'border-slate-300', color: 'text-slate-600' } },
  { terms: ['water', 'wasser', 'su', 'river', 'fluss', 'nehir', 'sea', 'ocean', 'meer', 'deniz'], match: { icon: Droplets, bg: 'bg-cyan-50', border: 'border-cyan-200', color: 'text-cyan-600' } },
  { terms: ['recycle', 'recycling', 'geri dönüşüm'], match: { icon: Recycle, bg: 'bg-emerald-50', border: 'border-emerald-200', color: 'text-emerald-600' } },
  { terms: ['fire', 'feuer', 'ateş', 'hot', 'heiß', 'sıcak'], match: { icon: Flame, bg: 'bg-orange-50', border: 'border-orange-200', color: 'text-orange-500' } },
  { terms: ['energy', 'energie', 'enerji', 'lightning', 'electricity', 'renewable'], match: { icon: Zap, bg: 'bg-amber-50', border: 'border-amber-200', color: 'text-amber-500' } },

  // School & Study
  { terms: ['book', 'buch', 'textbook', 'notebook', 'heft', 'dictionary', 'wörterbuch', 'library', 'bibliothek', 'kitap', 'defter', 'sözlük', 'kütüphane', 'read', 'lesen', 'okumak', 'story', 'geschichte'], match: { icon: BookOpen, bg: 'bg-teal-50', border: 'border-teal-200', color: 'text-[#065666]' } },
  { terms: ['pencil', 'pen', 'bleistift', 'kugelschreiber', 'write', 'schreiben', 'kalem', 'yazmak', 'homework', 'hausaufgabe', 'ödev'], match: { icon: PenLine, bg: 'bg-indigo-50', border: 'border-indigo-200', color: 'text-indigo-600' } },
  { terms: ['school', 'schule', 'classroom', 'klassenzimmer', 'teacher', 'lehrer', 'lehrerin', 'student', 'schüler', 'graduate', 'diploma', 'okul', 'sınıf', 'öğretmen', 'öğrenci'], match: { icon: GraduationCap, bg: 'bg-teal-50', border: 'border-teal-200', color: 'text-[#065666]' } },
  { terms: ['backpack', 'rucksack', 'bag', 'tasche', 'çanta'], match: { icon: Backpack, bg: 'bg-orange-50', border: 'border-orange-200', color: 'text-orange-600' } },
  { terms: ['ruler', 'lineal', 'cetvel'], match: { icon: Ruler, bg: 'bg-sky-50', border: 'border-sky-200', color: 'text-sky-600' } },
  { terms: ['scissors', 'schere', 'makas'], match: { icon: Scissors, bg: 'bg-rose-50', border: 'border-rose-200', color: 'text-rose-600' } },
  { terms: ['microscope', 'mikroskop', 'experiment', 'laboratory', 'science', 'deney'], match: { icon: Microscope, bg: 'bg-violet-50', border: 'border-violet-200', color: 'text-violet-600' } },
  { terms: ['telescope', 'teleskop', 'universe', 'evren', 'orbit', 'satellite'], match: { icon: Telescope, bg: 'bg-indigo-50', border: 'border-indigo-200', color: 'text-indigo-600' } },
  { terms: ['idea', 'idee', 'fikir', 'invention', 'icat', 'creative', 'yaratıcı', 'imagine'], match: { icon: Lightbulb, bg: 'bg-amber-50', border: 'border-amber-200', color: 'text-amber-500' } },

  // Transport & Travel
  { terms: ['car', 'auto', 'traffic', 'araba'], match: { icon: Car, bg: 'bg-rose-50', border: 'border-rose-200', color: 'text-rose-600' } },
  { terms: ['bus', 'bushaltestelle', 'otobüs'], match: { icon: Bus, bg: 'bg-amber-50', border: 'border-amber-200', color: 'text-amber-600' } },
  { terms: ['train', 'zug', 'tram', 'bahnhof', 'tren', 'tramvay'], match: { icon: TrainFront, bg: 'bg-sky-50', border: 'border-sky-200', color: 'text-sky-600' } },
  { terms: ['bicycle', 'bike', 'cycling', 'fahrrad', 'bisiklet'], match: { icon: Bike, bg: 'bg-emerald-50', border: 'border-emerald-200', color: 'text-emerald-600' } },
  { terms: ['plane', 'airplane', 'flugzeug', 'flight', 'uçak'], match: { icon: Plane, bg: 'bg-sky-50', border: 'border-sky-200', color: 'text-sky-600' } },
  { terms: ['ship', 'boat', 'ferry', 'schiff', 'gemi', 'vapur', 'harbor', 'liman'], match: { icon: Ship, bg: 'bg-cyan-50', border: 'border-cyan-200', color: 'text-cyan-700' } },
  { terms: ['ticket', 'fahrkarte', 'bilet', 'passport', 'pasaport'], match: { icon: Ticket, bg: 'bg-amber-50', border: 'border-amber-200', color: 'text-amber-600' } },
  { terms: ['map', 'karte', 'directions', 'yol tarifi', 'destination', 'itinerary', 'journey', 'travel', 'reisen', 'seyahat'], match: { icon: Compass, bg: 'bg-teal-50', border: 'border-teal-200', color: 'text-teal-600' } },
  { terms: ['city', 'stadt', 'museum', 'building', 'castle', 'square', 'bridge', 'brücke', 'şehir', 'müze', 'kale', 'meydan', 'köprü', 'apartment', 'wohnung'], match: { icon: Building2, bg: 'bg-slate-100', border: 'border-slate-300', color: 'text-slate-700' } },

  // Home, Objects & Tech
  { terms: ['house', 'home', 'haus', 'room', 'zimmer', 'kitchen', 'küche', 'bedroom', 'bathroom', 'balcony', 'balkon', 'ev', 'oda', 'mutfak', 'banyo'], match: { icon: Home, bg: 'bg-orange-50', border: 'border-orange-200', color: 'text-orange-600' } },
  { terms: ['clock', 'time', 'zeit', 'uhr', 'wake up', 'morning', 'morgen', 'zaman', 'saat', 'sabah', 'punctual', 'pünktlich'], match: { icon: AlarmClock, bg: 'bg-sky-50', border: 'border-sky-200', color: 'text-sky-600' } },
  { terms: ['watch', 'armbanduhr'], match: { icon: Watch, bg: 'bg-slate-100', border: 'border-slate-300', color: 'text-slate-700' } },
  { terms: ['computer', 'laptop', 'browser', 'internet', 'download', 'upload', 'bilgisayar', 'technologie', 'technology'], match: { icon: Laptop, bg: 'bg-indigo-50', border: 'border-indigo-200', color: 'text-indigo-600' } },
  { terms: ['phone', 'telefon', 'smartphone', 'message', 'mesaj'], match: { icon: MessageCircle, bg: 'bg-emerald-50', border: 'border-emerald-200', color: 'text-emerald-600' } },
  { terms: ['camera', 'kamera', 'photo', 'photography', 'fotoğraf'], match: { icon: Camera, bg: 'bg-slate-100', border: 'border-slate-300', color: 'text-slate-700' } },
  { terms: ['glasses', 'brille', 'gözlük'], match: { icon: Glasses, bg: 'bg-slate-100', border: 'border-slate-300', color: 'text-slate-700' } },
  { terms: ['umbrella', 'regenschirm', 'şemsiye'], match: { icon: Umbrella, bg: 'bg-sky-50', border: 'border-sky-200', color: 'text-sky-600' } },
  { terms: ['key', 'schlüssel', 'anahtar'], match: { icon: KeyRound, bg: 'bg-amber-50', border: 'border-amber-200', color: 'text-amber-600' } },
  { terms: ['lamp', 'lampe', 'lamba'], match: { icon: Lamp, bg: 'bg-amber-50', border: 'border-amber-200', color: 'text-amber-500' } },
  { terms: ['password', 'parola', 'cybersecurity', 'safe', 'security', 'güvenlik'], match: { icon: ShieldCheck, bg: 'bg-emerald-50', border: 'border-emerald-200', color: 'text-emerald-600' } },
  { terms: ['grocery', 'shopping', 'einkaufen', 'market', 'alışveriş', 'souvenir'], match: { icon: ShoppingBag, bg: 'bg-pink-50', border: 'border-pink-200', color: 'text-pink-600' } },
  { terms: ['wallet', 'money', 'geld', 'affordable', 'cüzdan', 'para'], match: { icon: Wallet, bg: 'bg-emerald-50', border: 'border-emerald-200', color: 'text-emerald-700' } },

  // Food & Drink
  { terms: ['coffee', 'kaffee', 'tea', 'tee', 'beverage', 'drink', 'kahve', 'çay', 'içecek'], match: { icon: Coffee, bg: 'bg-amber-50', border: 'border-amber-200', color: 'text-amber-800' } },
  { terms: ['food', 'essen', 'meal', 'recipe', 'ingredient', 'chop', 'boil', 'cook', 'kochen', 'bake', 'fry', 'roast', 'delicious', 'spicy', 'waiter', 'yemek', 'tarif', 'malzeme', 'garson'], match: { icon: Utensils, bg: 'bg-orange-50', border: 'border-orange-200', color: 'text-orange-600' } },

  // People, Feelings, Sports & Culture
  { terms: ['family', 'familie', 'parent', 'mother', 'mutter', 'father', 'vater', 'sister', 'schwester', 'brother', 'bruder', 'grandparent', 'cousin', 'aunt', 'uncle', 'sibling', 'neighbor', 'nachbar', 'friend', 'freund', 'friendship', 'aile', 'anne', 'baba', 'kardeş', 'arkadaş', 'komşu'], match: { icon: Users, bg: 'bg-teal-50', border: 'border-teal-200', color: 'text-teal-600' } },
  { terms: ['happy', 'glücklich', 'cheerful', 'smile', 'laugh', 'mutlu', 'neşeli', 'friendly', 'freundlich', 'polite', 'kind'], match: { icon: Smile, bg: 'bg-amber-50', border: 'border-amber-200', color: 'text-amber-500' } },
  { terms: ['heart', 'herz', 'love', 'liebe', 'kalp', 'sevgi', 'gratitude', 'empathy', 'healthy', 'gesundheit', 'sağlık'], match: { icon: Heart, bg: 'bg-rose-50', border: 'border-rose-200', color: 'text-rose-500' } },
  { terms: ['music', 'musik', 'instrument', 'song', 'guitar', 'piano', 'müzik', 'şarkı'], match: { icon: Music, bg: 'bg-violet-50', border: 'border-violet-200', color: 'text-violet-600' } },
  { terms: ['sport', 'football', 'basketball', 'gymnasium', 'strong', 'stark', 'spor', 'antrenman'], match: { icon: Dumbbell, bg: 'bg-sky-50', border: 'border-sky-200', color: 'text-sky-600' } },
  { terms: ['champion', 'tournament', 'trophy', 'prize', 'success', 'achieve', 'şampiyon', 'turnuva', 'başarı', 'başarmak'], match: { icon: Trophy, bg: 'bg-amber-50', border: 'border-amber-200', color: 'text-amber-500' } },
  { terms: ['game', 'play', 'oyun', 'hobby', 'hobi'], match: { icon: Gamepad2, bg: 'bg-indigo-50', border: 'border-indigo-200', color: 'text-indigo-600' } },
  { terms: ['gift', 'geschenk', 'celebration', 'hediye', 'kutlama', 'einladung', 'invite'], match: { icon: Gift, bg: 'bg-pink-50', border: 'border-pink-200', color: 'text-pink-500' } },
  { terms: ['art', 'palette', 'color', 'farbe', 'paint', 'renk', 'resim', 'sanat'], match: { icon: Palette, bg: 'bg-violet-50', border: 'border-violet-200', color: 'text-violet-600' } },
  { terms: ['job', 'career', 'beruf', 'work', 'arbeit', 'meslek', 'iş', 'interview'], match: { icon: Briefcase, bg: 'bg-slate-100', border: 'border-slate-300', color: 'text-slate-700' } },
  { terms: ['news', 'headline', 'journalism', 'newspaper', 'manşet', 'gazete', 'brief', 'letter'], match: { icon: Newspaper, bg: 'bg-slate-100', border: 'border-slate-300', color: 'text-slate-700' } },
  { terms: ['king', 'queen', 'crown', 'royal', 'kral', 'taç', 'brave', 'cesur'], match: { icon: Crown, bg: 'bg-amber-50', border: 'border-amber-200', color: 'text-amber-500' } },
  { terms: ['activity', 'running', 'routine', 'plan', 'balance', 'denge', 'rutin'], match: { icon: Activity, bg: 'bg-teal-50', border: 'border-teal-200', color: 'text-teal-600' } },
  { terms: ['location', 'place', 'ort', 'yer', 'country', 'land', 'ülke', 'region'], match: { icon: MapPin, bg: 'bg-rose-50', border: 'border-rose-200', color: 'text-rose-500' } },
  { terms: ['goal', 'ziel', 'hedef', 'reward', 'award', 'scholarship', 'ödül', 'burs'], match: { icon: Award, bg: 'bg-amber-50', border: 'border-amber-200', color: 'text-amber-600' } },
];

const CATEGORY_FALLBACKS: { match: RegExp; icon: LucideIcon; bg: string; border: string; color: string }[] = [
  { match: /school|schule|education|core/i, icon: BookOpen, bg: 'bg-teal-50', border: 'border-teal-200', color: 'text-[#065666]' },
  { match: /food|essen|kitchen/i, icon: Utensils, bg: 'bg-orange-50', border: 'border-orange-200', color: 'text-orange-600' },
  { match: /nature|natur|science/i, icon: Earth, bg: 'bg-emerald-50', border: 'border-emerald-200', color: 'text-emerald-600' },
  { match: /city|stadt|travel/i, icon: Globe, bg: 'bg-sky-50', border: 'border-sky-200', color: 'text-sky-600' },
  { match: /family|familie|home|wohnen|people/i, icon: Users, bg: 'bg-indigo-50', border: 'border-indigo-200', color: 'text-indigo-600' },
  { match: /sport|culture|beruf|future/i, icon: Sparkles, bg: 'bg-violet-50', border: 'border-violet-200', color: 'text-violet-600' },
  { match: /color|farbe/i, icon: Palette, bg: 'bg-pink-50', border: 'border-pink-200', color: 'text-pink-600' },
];

export const VocabVisual: React.FC<VocabVisualProps> = ({
  word,
  tr,
  category,
  size = 'md',
  className = '',
}) => {
  const sz = SIZE_CLASSES[size];
  const hay = normalizeText(word, tr);

  // 1. Exact color swatch
  const colorMatch = COLOR_MAP.find((c) => hasAny(hay, c.terms));
  if (colorMatch) {
    return (
      <div
        className={`${sz.box} ${sz.radius} ${colorMatch.bg} ${colorMatch.border} border-2 flex items-center justify-center shrink-0 shadow-xs ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]">
          <path
            d="M32 8 C32 8 12 31 12 42 A20 20 0 0 0 52 42 C52 31 32 8 32 8 Z"
            fill={colorMatch.hex}
            stroke={colorMatch.hex === '#FFFFFF' ? '#CBD5E1' : 'rgba(15,23,42,0.12)'}
            strokeWidth="2.5"
          />
          <path
            d="M23 41 Q22 33 27 28"
            stroke={colorMatch.hex === '#FFFFFF' ? '#E2E8F0' : 'rgba(255,255,255,0.55)'}
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    );
  }

  // 2. Number card tile
  const num = findNumber(word, tr);
  if (num !== null) {
    return (
      <div
        className={`${sz.box} ${sz.radius} bg-gradient-to-br from-sky-50 to-indigo-50 border-2 border-indigo-200 flex flex-col items-center justify-center shrink-0 shadow-xs ${className}`}
        aria-hidden="true"
      >
        <span
          className={`font-display font-extrabold text-indigo-700 leading-none tabular-nums ${
            size === 'sm' ? 'text-lg' : size === 'md' ? 'text-3xl' : 'text-4xl'
          }`}
        >
          {num}
        </span>
        {size !== 'sm' && num > 0 && num <= 10 && (
          <div className="flex flex-wrap justify-center gap-0.5 mt-1.5 max-w-[75%]">
            {Array.from({ length: num }).map((_, i) => (
              <span key={i} className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
            ))}
          </div>
        )}
      </div>
    );
  }

  // 3. Bespoke flat-vector SVG illustration
  const custom = renderCustomSvg(hay);
  if (custom) {
    return (
      <div
        className={`${sz.box} ${sz.radius} ${custom.bg} ${custom.border} border-2 flex items-center justify-center shrink-0 shadow-xs ${className}`}
        aria-hidden="true"
      >
        {custom.svg}
      </div>
    );
  }

  // 4. Semantic Lucide icon match
  const iconRule = ICON_RULES.find((r) => hasAny(hay, r.terms));
  if (iconRule) {
    const Icon = iconRule.match.icon;
    return (
      <div
        className={`${sz.box} ${sz.radius} ${iconRule.match.bg} ${iconRule.match.border} border-2 flex items-center justify-center shrink-0 shadow-xs ${className}`}
        aria-hidden="true"
      >
        <Icon className={`${sz.icon} ${iconRule.match.color}`} strokeWidth={2.2} />
      </div>
    );
  }

  // 5. Category-tinted fallback icon card
  const catFallback =
    CATEGORY_FALLBACKS.find((c) => c.match.test(category ?? '')) ?? {
      icon: Sparkles,
      bg: 'bg-[#E0F2F4]',
      border: 'border-teal-200',
      color: 'text-[#065666]',
    };
  const FallbackIcon = catFallback.icon;
  return (
    <div
      className={`${sz.box} ${sz.radius} ${catFallback.bg} ${catFallback.border} border-2 flex items-center justify-center shrink-0 shadow-xs ${className}`}
      aria-hidden="true"
    >
      <FallbackIcon className={`${sz.icon} ${catFallback.color}`} strokeWidth={2.1} />
    </div>
  );
};

export default VocabVisual;
