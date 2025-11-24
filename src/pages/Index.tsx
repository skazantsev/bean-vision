import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Coffee, Clock, Award, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";
import heroImage from "@/assets/coffee-hero.jpg";

const Index = () => {
  const { getItemCount } = useCart();
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/signin");
    }
  }, [user, loading, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar cartCount={getItemCount()} />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Coffee shop" 
            className="h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/70" />
        </div>
        
        <div className="container relative py-20 md:py-32">
          <div className="max-w-2xl">
            <h1 className="mb-6 text-5xl font-bold leading-tight text-foreground md:text-6xl">
              Your Perfect Coffee,
              <span className="text-primary"> Pre-Ordered</span>
            </h1>
            <p className="mb-8 text-xl text-muted-foreground">
              Skip the wait. Order ahead and pick up your handcrafted coffee exactly when you need it.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/menu">
                <Button size="lg" className="text-lg">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Order Now
                </Button>
              </Link>
              <Link to="/menu">
                <Button size="lg" variant="outline" className="text-lg">
                  View Menu
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-16">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">Why Choose Us?</h2>
          <p className="text-lg text-muted-foreground">Quality coffee, modern convenience</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-2 transition-all hover:shadow-lg">
            <CardHeader>
              <Coffee className="mb-2 h-12 w-12 text-primary" />
              <CardTitle>Premium Quality</CardTitle>
              <CardDescription>
                2 professional grinders and 2 coffee machines ensure the perfect brew every time
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 transition-all hover:shadow-lg">
            <CardHeader>
              <Clock className="mb-2 h-12 w-12 text-primary" />
              <CardTitle>Skip the Wait</CardTitle>
              <CardDescription>
                Pre-order your coffee and pick it up at your chosen time - no queuing required
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 transition-all hover:shadow-lg">
            <CardHeader>
              <Award className="mb-2 h-12 w-12 text-primary" />
              <CardTitle>Expert Baristas</CardTitle>
              <CardDescription>
                Every cup is crafted with care by our experienced team using premium beans
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary/5 py-16">
        <div className="container text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground">Ready to Order?</h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Browse our full menu and place your pre-order today
          </p>
          <Link to="/menu">
            <Button size="lg" className="text-lg">
              Explore Our Menu
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
