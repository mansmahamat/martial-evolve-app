import { Category } from "@/lib/db/models/Product";
import { SelectOption } from "@/types/shared";

export const uppercaseFirstLetter = (str: string): string => {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const calculateCurrentBeltDuration = (belts) => {
  const latest = belts[belts.length - 1];
  if (latest.duration !== "current belt") return latest.duration;
  
  const days = Math.floor((new Date() - new Date(latest.date)) / (1000 * 60 * 60 * 24));
  const months = Math.floor(days / 30.44);
  const years = days / 365.25;
  
  if (days < 30) return `${days} ${days === 1 ? 'day' : 'days'}`;
  if (months < 12) return `${months} ${months === 1 ? 'month' : 'months'}`;
  return `${years.toFixed(1)} ${years >= 1.1 ? 'years' : 'year'}`;
};

