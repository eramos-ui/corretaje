// Matches the Supabase `properties` table schema (snake_case)
export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  currency: string;
  type: "SALE" | "RENT";
  period?: "mo" | "yr" | null;
  beds: number;
  baths: number;
  area: number; // in m²
  image_url: string;
  image_alt: string;
  tags?: string[] | null;
  is_featured?: boolean | null;
  created_at?: string | null;
}
