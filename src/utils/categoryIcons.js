import {
  Sparkles,
  Wrench,
  Truck,
  Sprout,
  PartyPopper,
  PawPrint,
  GraduationCap,
  Scissors,
} from 'lucide-react';

// Category icon key -> Lucide component. Keeps data files free of JSX.
export const categoryIcons = {
  sparkles: Sparkles,
  wrench: Wrench,
  truck: Truck,
  sprout: Sprout,
  party: PartyPopper,
  paw: PawPrint,
  cap: GraduationCap,
  scissors: Scissors,
};

export function getCategoryIcon(key) {
  return categoryIcons[key] || Sparkles;
}
