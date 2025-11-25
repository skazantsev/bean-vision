import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, ShoppingBag } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";

interface Order {
  id: string;
  customer_name: string;
  pickup_time: string;
  total_price: number;
  items: Array<{ name: string; quantity: number }>;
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

const Orders = () => {
  const { getItemCount } = useCart();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error && data) {
      setOrders(data as Order[]);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/signin");
      return;
    }

    if (!user) return;

    fetchOrders();

    const interval = setInterval(fetchOrders, 3000);

    return () => clearInterval(interval);
  }, [user, authLoading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        <Navbar cartCount={getItemCount()} />
        <main className="container py-20 text-center">
          <p className="text-lg text-muted-foreground">Loading orders...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar cartCount={getItemCount()} />
      
      <main className="container py-8">
        <h1 className="mb-8 text-4xl font-bold text-foreground">All Orders</h1>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <ShoppingBag className="mb-4 h-24 w-24 text-muted-foreground" />
            <p className="mb-6 text-lg text-muted-foreground">No orders yet</p>
            <Link to="/menu">
              <Button>Browse Menu</Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {orders.map((order) => (
              <Card key={order.id} className="transition-all hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="truncate">{order.customer_name}</span>
                    <span className="text-lg text-primary">${order.total_price.toFixed(2)}</span>
                  </CardTitle>
                  <div className="mt-2">
                    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold text-white ${getStatusColor(order.status)}`}>
                      {order.status.toUpperCase()}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Pickup: {order.pickup_time}</span>
                  </div>
                  
                  <div className="text-sm">
                    <p className="mb-1 font-semibold">Items:</p>
                    {order.items.map((item, idx) => (
                      <p key={idx} className="text-muted-foreground">
                        {item.name} x {item.quantity}
                      </p>
                    ))}
                  </div>

                  <Link to={`/order/${order.id}`}>
                    <Button variant="outline" className="w-full">View Details</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Orders;
