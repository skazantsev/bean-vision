import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { useCart } from "@/contexts/CartContext";
import { useStock } from "@/contexts/StockContext";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { coffeeMenu } from "@/data/coffeeMenu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Package, Coffee, TrendingDown, AlertTriangle } from "lucide-react";

const StockManagement = () => {
  const { getItemCount } = useCart();
  const { stock, updateStock, getTotalRoasted } = useStock();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [editingStock, setEditingStock] = useState<{ [key: string]: { roasted: string; unroasted: string } }>({});

  useEffect(() => {
    if (!loading && !user) {
      navigate("/signin");
    }
  }, [user, loading, navigate]);

  const currentStock = stock[0]; // Using first stock item for simplicity
  const totalRoasted = getTotalRoasted();

  // Calculate how many servings can be made with current stock
  const calculateServings = (gramsNeeded: number) => {
    return Math.floor(totalRoasted / gramsNeeded);
  };

  const handleStockUpdate = () => {
    const roasted = parseFloat(editingStock[currentStock.id]?.roasted || String(currentStock.roastedGrams));
    const unroasted = parseFloat(editingStock[currentStock.id]?.unroasted || String(currentStock.unroastedGrams));
    updateStock(currentStock.id, roasted, unroasted);
    setEditingStock({});
  };

  const handleInputChange = (field: "roasted" | "unroasted", value: string) => {
    setEditingStock({
      ...editingStock,
      [currentStock.id]: {
        roasted: field === "roasted" ? value : editingStock[currentStock.id]?.roasted || String(currentStock.roastedGrams),
        unroasted: field === "unroasted" ? value : editingStock[currentStock.id]?.unroasted || String(currentStock.unroastedGrams),
      },
    });
  };

  const getStockStatus = () => {
    if (totalRoasted < 1000) return { color: "destructive", label: "Critical" };
    if (totalRoasted < 3000) return { color: "secondary", label: "Low" };
    return { color: "default", label: "Good" };
  };

  const stockStatus = getStockStatus();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Navbar cartCount={getItemCount()} />
      
      <main className="container py-8">
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-foreground">Stock Management</h1>
          <p className="text-lg text-muted-foreground">Monitor and forecast your coffee bean inventory</p>
        </div>

        {/* Current Stock Overview */}
        <div className="mb-8 grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Coffee className="h-5 w-5 text-primary" />
                Roasted Coffee
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2">
                <p className="text-3xl font-bold text-foreground">{totalRoasted.toLocaleString()}</p>
                <p className="mb-1 text-muted-foreground">grams</p>
              </div>
              <Badge variant={stockStatus.color as any} className="mt-2">
                {stockStatus.label}
              </Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Package className="h-5 w-5 text-primary" />
                Green Beans
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2">
                <p className="text-3xl font-bold text-foreground">{currentStock.unroastedGrams.toLocaleString()}</p>
                <p className="mb-1 text-muted-foreground">grams</p>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">Available for roasting</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingDown className="h-5 w-5 text-primary" />
                Total Stock Value
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-2">
                <p className="text-3xl font-bold text-foreground">
                  {((totalRoasted + currentStock.unroastedGrams) / 1000).toFixed(1)}
                </p>
                <p className="mb-1 text-muted-foreground">kg</p>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">Combined inventory</p>
            </CardContent>
          </Card>
        </div>

        {/* Update Stock Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Update Inventory</CardTitle>
            <CardDescription>Adjust your current stock levels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="roasted">Roasted Coffee (grams)</Label>
                <Input
                  id="roasted"
                  type="number"
                  value={editingStock[currentStock.id]?.roasted || currentStock.roastedGrams}
                  onChange={(e) => handleInputChange("roasted", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="unroasted">Green Beans (grams)</Label>
                <Input
                  id="unroasted"
                  type="number"
                  value={editingStock[currentStock.id]?.unroasted || currentStock.unroastedGrams}
                  onChange={(e) => handleInputChange("unroasted", e.target.value)}
                />
              </div>
              <div className="flex items-end">
                <Button onClick={handleStockUpdate} className="w-full">
                  Update Stock
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Beverage Forecast */}
        <Card>
          <CardHeader>
            <CardTitle>Beverage Forecast</CardTitle>
            <CardDescription>Estimated servings based on current roasted coffee stock</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Beverage</TableHead>
                  <TableHead>Coffee Required</TableHead>
                  <TableHead>Possible Servings</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {coffeeMenu.map((item) => {
                  const servings = calculateServings(item.gramsNeeded);
                  const isLow = servings < 20;
                  return (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.gramsNeeded}g</TableCell>
                      <TableCell className="text-lg font-semibold">{servings}</TableCell>
                      <TableCell>
                        {isLow ? (
                          <Badge variant="destructive" className="flex w-fit items-center gap-1">
                            <AlertTriangle className="h-3 w-3" />
                            Low
                          </Badge>
                        ) : (
                          <Badge variant="default">Available</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default StockManagement;
