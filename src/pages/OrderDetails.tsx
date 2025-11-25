import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Clock, Coffee } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";

interface Order {
  id: string;
  customer_name: string;
  pickup_time: string;
  total_price: number;
  items: Array<{ id: string; name: string; price: number; quantity: number }>;
  status: string;
  created_at: string;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "pending": return "bg-yellow-500";
    case "preparing": return "bg-blue-500";
    case "ready": return "bg-green-500";
    case "completed": return "bg-gray-500";
    case "cancelled": return "bg-red-500";
    default: return "bg-gray-500";
  }
};

const OrderDetails = () => {
  const { orderId } = useParams();
  const { getItemCount } = useCart();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchOrder = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .eq("user_id", user.id)
      .single();

    if (!error && data) {
      setOrder(data as Order);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/signin");
      return;
    }

    if (!user) return;

    fetchOrder();

    const interval = setInterval(fetchOrder, 3000);

    return () => clearInterval(interval);
  }, [orderId, user, authLoading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        <Navbar cartCount={getItemCount()} />
        <main className="container py-20 text-center">
          <p className="text-lg text-muted-foreground">Loading order...</p>
        </main>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        <Navbar cartCount={getItemCount()} />
        <main className="container py-20 text-center">
          <p className="text-lg text-muted-foreground">Order not found</p>
          <Link to="/menu">
            <Button className="mt-4">Back to Menu</Button>
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar cartCount={getItemCount()} />
      
      <main className="container py-8">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 text-center">
            <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-500" />
            <h1 className="mb-2 text-4xl font-bold text-foreground">Order Confirmed!</h1>
            <p className="text-lg text-muted-foreground">Your pre-order has been placed successfully</p>
            <div className="mt-4">
              <span className={`inline-block rounded-full px-4 py-2 text-sm font-semibold text-white ${getStatusColor(order.status)}`}>
                {order.status.toUpperCase()}
              </span>
            </div>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Order Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <Coffee className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Customer Name</p>
                  <p className="font-semibold">{order.customer_name}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Pickup Time</p>
                  <p className="font-semibold">{order.pickup_time}</p>
                </div>
              </div>

              <Separator />

              <div>
                <p className="mb-3 font-semibold">Order Items</p>
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between py-2">
                    <span>
                      {item.name} x {item.quantity}
                    </span>
                    <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">${order.total_price.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Link to="/menu" className="flex-1">
              <Button variant="outline" className="w-full">Order More</Button>
            </Link>
            <Link to="/" className="flex-1">
              <Button className="w-full">Back to Home</Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrderDetails;
