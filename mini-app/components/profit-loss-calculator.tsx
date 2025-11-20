"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function ProfitLossCalculator() {
  const [token, setToken] = useState<string>("");
  const [amount, setAmount] = useState<number>(0);
  const [purchasePrice, setPurchasePrice] = useState<number>(0);
  const [currentPrice, setCurrentPrice] = useState<number>(0);
  const [profitLoss, setProfitLoss] = useState<number | null>(null);

  const calculate = () => {
    const profit = (currentPrice - purchasePrice) * amount;
    setProfitLoss(profit);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <h2 className="text-xl font-semibold">Profit / Loss Calculator</h2>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="token">Token</Label>
          <Input
            id="token"
            type="text"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="e.g., BTC"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="amount">Amount Invested</Label>
          <Input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(parseFloat(e.target.value))}
            placeholder="e.g., 2.5"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="purchasePrice">Purchase Price (USD)</Label>
          <Input
            id="purchasePrice"
            type="number"
            value={purchasePrice}
            onChange={(e) => setPurchasePrice(parseFloat(e.target.value))}
            placeholder="e.g., 30000"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="currentPrice">Current Price (USD)</Label>
          <Input
            id="currentPrice"
            type="number"
            value={currentPrice}
            onChange={(e) => setCurrentPrice(parseFloat(e.target.value))}
            placeholder="e.g., 35000"
          />
        </div>
        <Button variant="outline" onClick={calculate} className="w-full">
          Calculate
        </Button>
      </CardContent>
      {profitLoss !== null && (
        <CardFooter>
          <p className="text-center text-lg">
            {profitLoss >= 0
              ? `Profit: $${profitLoss.toFixed(2)}`
              : `Loss: $${Math.abs(profitLoss).toFixed(2)}`}
          </p>
        </CardFooter>
      )}
    </Card>
  );
}
