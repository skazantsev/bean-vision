export interface CoffeeItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "espresso" | "latte" | "cappuccino" | "specialty" | "iced";
  image?: string;
  available: boolean;
  gramsNeeded: number; // Grams of coffee needed per serving
}

export interface CartItem extends CoffeeItem {
  quantity: number;
}

export interface StockItem {
  id: string;
  name: string;
  roastedGrams: number;
  unroastedGrams: number;
  lastUpdated: Date;
}
