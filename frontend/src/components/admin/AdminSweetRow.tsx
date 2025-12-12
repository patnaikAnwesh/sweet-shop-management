import { useState } from 'react';
import { Edit, Trash2, Plus, Minus } from 'lucide-react';
import { Sweet } from '@/types/sweet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TableCell, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useSweets } from '@/contexts/SweetsContext';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

interface AdminSweetRowProps {
  sweet: Sweet;
  onEdit: (sweet: Sweet) => void;
}

export function AdminSweetRow({ sweet, onEdit }: AdminSweetRowProps) {
  const { deleteSweet, restockSweet } = useSweets();
  const { toast } = useToast();
  const [restockAmount, setRestockAmount] = useState('10');
  const [isRestockOpen, setIsRestockOpen] = useState(false);

  const handleDelete = async () => {
    try {
      await deleteSweet(sweet.id);
      toast({
        title: 'Sweet deleted',
        description: `${sweet.name} has been removed from inventory.`,
      });
    } catch (error) {
      toast({
        title: 'Failed to delete sweet',
        description: error instanceof Error ? error.message : 'Something went wrong',
        variant: 'destructive',
      });
    }
  };

  const handleRestock = async () => {
    const amount = parseInt(restockAmount);
    if (amount > 0) {
      try {
        await restockSweet(sweet.id, amount);
        toast({
          title: 'Stock updated',
          description: `Added ${amount} units to ${sweet.name}.`,
        });
        setIsRestockOpen(false);
        setRestockAmount('10');
      } catch (error) {
        toast({
          title: 'Failed to restock',
          description: error instanceof Error ? error.message : 'Something went wrong',
          variant: 'destructive',
        });
      }
    }
  };

  return (
    <TableRow>
      <TableCell className="font-medium">{sweet.name}</TableCell>
      <TableCell>
        <Badge variant="outline">{sweet.category}</Badge>
      </TableCell>
      <TableCell>${sweet.price.toFixed(2)}</TableCell>
      <TableCell>
        <span className={sweet.quantity === 0 ? 'text-destructive font-semibold' : ''}>
          {sweet.quantity}
        </span>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <Popover open={isRestockOpen} onOpenChange={setIsRestockOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-48">
              <div className="space-y-3">
                <p className="text-sm font-medium">Restock {sweet.name}</p>
                <Input
                  type="number"
                  min="1"
                  value={restockAmount}
                  onChange={(e) => setRestockAmount(e.target.value)}
                  placeholder="Quantity"
                />
                <Button size="sm" className="w-full" onClick={handleRestock}>
                  Add Stock
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          <Button variant="outline" size="sm" onClick={() => onEdit(sweet)}>
            <Edit className="h-4 w-4" />
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete {sweet.name}?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the sweet from your inventory.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </TableCell>
    </TableRow>
  );
}
