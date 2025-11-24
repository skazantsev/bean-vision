import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { coffeeMenu } from "@/data/coffeeMenu";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Coffee } from "lucide-react";

const Menu = () => {
  const { addToCart, getItemCount } = useCart();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    if (!loading && !user) {
      navigate("/signin");
    }
  }, [user, loading, navigate]);

  const categories = [
    { value: "all", label: "All" },
    { value: "espresso", label: "Espresso" },
    { value: "latte", label: "Latte" },
    { value: "cappuccino", label: "Cappuccino" },
    { value: "specialty", label: "Specialty" },
    { value: "iced", label: "Iced" },
  ];

  const filteredMenu =
    selectedCategory === "all"
      ? coffeeMenu
      : coffeeMenu.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar cartCount={getItemCount()} />
      
      <main className="container py-8">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-foreground">Our Menu</h1>
          <p className="text-lg text-muted-foreground">Handcrafted coffee, made with love</p>
        </div>

        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
          <TabsList className="grid w-full grid-cols-6">
            {categories.map((cat) => (
              <TabsTrigger key={cat.value} value={cat.value}>
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredMenu.map((item) => (
            <Card key={item.id} className="overflow-hidden transition-all hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex items-center justify-between">
                  <Coffee className="h-8 w-8 text-primary" />
                  <Badge variant={item.available ? "default" : "secondary"}>
                    {item.available ? "Available" : "Sold Out"}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{item.name}</CardTitle>
                <CardDescription className="line-clamp-2">{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">${item.price.toFixed(2)}</p>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  onClick={() => addToCart(item)}
                  disabled={!item.available}
                >
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredMenu.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-lg text-muted-foreground">No items found in this category</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Menu;
