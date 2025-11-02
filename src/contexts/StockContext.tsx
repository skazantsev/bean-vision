import React, { createContext, useContext, useState, ReactNode } from "react";
import { StockItem } from "@/types/coffee";

interface StockContextType {
  stock: StockItem[];
  updateStock: (id: string, roasted: number, unroasted: number) => void;
  getTotalRoasted: () => number;
  getTotalUnroasted: () => number;
}

const StockContext = createContext<StockContextType | undefined>(undefined);

export const useStock = () => {
  const context = useContext(StockContext);
  if (!context) {
    throw new Error("useStock must be used within StockProvider");
  }
  return context;
};

export const StockProvider = ({ children }: { children: ReactNode }) => {
  const [stock, setStock] = useState<StockItem[]>([
    {
      id: "1",
      name: "House Blend",
      roastedGrams: 5000,
      unroastedGrams: 10000,
      lastUpdated: new Date(),
    },
  ]);

  const updateStock = (id: string, roasted: number, unroasted: number) => {
    setStock((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, roastedGrams: roasted, unroastedGrams: unroasted, lastUpdated: new Date() }
          : item
      )
    );
  };

  const getTotalRoasted = () => stock.reduce((sum, item) => sum + item.roastedGrams, 0);
  const getTotalUnroasted = () => stock.reduce((sum, item) => sum + item.unroastedGrams, 0);

  return (
    <StockContext.Provider value={{ stock, updateStock, getTotalRoasted, getTotalUnroasted }}>
      {children}
    </StockContext.Provider>
  );
};
