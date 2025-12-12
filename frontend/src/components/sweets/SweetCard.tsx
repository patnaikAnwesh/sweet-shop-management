import { useState } from 'react';
import { ShoppingCart, Package } from 'lucide-react';
import { Sweet } from '@/types/sweet';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSweets } from '@/contexts/SweetsContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SweetCardProps {
  sweet: Sweet;
}

const categoryColors: Record<string, string> = {
  'Chocolate': 'bg-chocolate text-primary-foreground',
  'Gummies': 'bg-candy-pink text-foreground',
  'Hard Candy': 'bg-candy-lemon text-foreground',
  'Caramels': 'bg-caramel-light text-foreground',
  'Lollipops': 'bg-candy-grape text-primary-foreground',
  'Mints': 'bg-candy-mint text-foreground',
};

export function SweetCard({ sweet }: SweetCardProps) {
  const { purchaseSweet } = useSweets();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [purchaseQuantity, setPurchaseQuantity] = useState(1);

  const isOutOfStock = sweet.quantity === 0;
  const maxQuantity = Math.min(sweet.quantity, 10);

  const handlePurchase = async () => {
    if (purchaseQuantity > sweet.quantity) {
      toast({
        title: "Not enough stock",
        description: `Only ${sweet.quantity} items available.`,
        variant: "destructive",
      });
      return;
    }

    const success = await purchaseSweet(sweet.id, purchaseQuantity);
    if (success) {
      toast({
        title: "Purchase successful!",
        description: `You bought ${purchaseQuantity}x ${sweet.name}`,
      });
      setIsDialogOpen(false);
      setPurchaseQuantity(1);
    } else {
      toast({
        title: "Purchase failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <Card className="group overflow-hidden transition-all duration-300 hover:shadow-warm hover:-translate-y-1">
        <div className="relative aspect-square overflow-hidden bg-secondary">
          <div className="absolute inset-0 flex items-center justify-center">
            <Package className="h-20 w-20 text-muted-foreground/30" />
          </div>
          <Badge className={`absolute right-3 top-3 ${categoryColors[sweet.category] || 'bg-primary'}`}>
            {sweet.category}
          </Badge>
          {isOutOfStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80">
              <Badge variant="destructive" className="text-lg">Out of Stock</Badge>
            </div>
          )}
        </div>
        
        <CardContent className="p-4">
          <h3 className="font-display text-xl font-semibold text-foreground line-clamp-1">
            {sweet.name}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {sweet.description || 'A delicious sweet treat.'}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-2xl font-bold text-primary">
              ${sweet.price.toFixed(2)}
            </span>
            <span className="text-sm text-muted-foreground">
              {sweet.quantity} in stock
            </span>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Button
            className="w-full gap-2"
            disabled={isOutOfStock || !isAuthenticated}
            onClick={() => setIsDialogOpen(true)}
          >
            <ShoppingCart className="h-4 w-4" />
            {isOutOfStock ? 'Out of Stock' : 'Purchase'}
          </Button>
        </CardFooter>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">Purchase {sweet.name}</DialogTitle>
            <DialogDescription>
              ${sweet.price.toFixed(2)} each • {sweet.quantity} available
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min={1}
                max={maxQuantity}
                value={purchaseQuantity}
                onChange={(e) => setPurchaseQuantity(Math.max(1, Math.min(maxQuantity, parseInt(e.target.value) || 1)))}
              />
            </div>
            <div className="rounded-lg bg-secondary p-4">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>${(sweet.price * purchaseQuantity).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handlePurchase}>
              Confirm Purchase
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
