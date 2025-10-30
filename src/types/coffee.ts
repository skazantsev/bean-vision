export interface CoffeeItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "espresso" | "latte" | "cappuccino" | "specialty" | "iced";
  image?: string;
  available: boolean;
}

export interface CartItem extends CoffeeItem {
  quantity: number;
}
