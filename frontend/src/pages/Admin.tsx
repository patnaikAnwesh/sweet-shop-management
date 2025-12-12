import { useState } from 'react';
import { Plus, Package } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAuth } from '@/contexts/AuthContext';
import { useSweets } from '@/contexts/SweetsContext';
import { AdminSweetRow } from '@/components/admin/AdminSweetRow';
import { SweetForm } from '@/components/admin/SweetForm';
import { Sweet } from '@/types/sweet';
import { useToast } from '@/hooks/use-toast';

const Admin = () => {
  const { user, isAuthenticated } = useAuth();
  const { sweets, isLoading, addSweet, updateSweet } = useSweets();
  const { toast } = useToast();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSweet, setEditingSweet] = useState<Sweet | undefined>();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== 'admin') {
    return <Navigate to="/shop" replace />;
  }

  if (isLoading) {
    return (
      <div className="container py-8 md:py-12">
        <div className="flex items-center justify-center py-16">
          <p className="text-muted-foreground">Loading inventory...</p>
        </div>
      </div>
    );
  }

  const handleAddSweet = async (data: Omit<Sweet, 'id'>) => {
    try {
      await addSweet(data);
      toast({
        title: 'Sweet added',
        description: `${data.name} has been added to inventory.`,
      });
      setIsFormOpen(false);
    } catch (error) {
      toast({
        title: 'Failed to add sweet',
        description: error instanceof Error ? error.message : 'Something went wrong',
        variant: 'destructive',
      });
    }
  };

  const handleEditSweet = (sweet: Sweet) => {
    setEditingSweet(sweet);
    setIsFormOpen(true);
  };

  const handleUpdateSweet = async (data: Omit<Sweet, 'id'>) => {
    if (editingSweet) {
      try {
        await updateSweet(editingSweet.id, data);
        toast({
          title: 'Sweet updated',
          description: `${data.name} has been updated.`,
        });
        setEditingSweet(undefined);
        setIsFormOpen(false);
      } catch (error) {
        toast({
          title: 'Failed to update sweet',
          description: error instanceof Error ? error.message : 'Something went wrong',
          variant: 'destructive',
        });
      }
    }
  };

  const handleFormClose = (open: boolean) => {
    setIsFormOpen(open);
    if (!open) {
      setEditingSweet(undefined);
    }
  };

  const totalValue = sweets.reduce((sum, sweet) => sum + (sweet.price * sweet.quantity), 0);
  const outOfStock = sweets.filter(s => s.quantity === 0).length;

  return (
    <div className="container py-8 md:py-12">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-4xl font-bold text-foreground">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-muted-foreground">
            Manage your sweet shop inventory
          </p>
        </div>
        <Button onClick={() => setIsFormOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Sweet
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-card p-6 shadow-card">
          <p className="text-sm font-medium text-muted-foreground">Total Products</p>
          <p className="mt-2 font-display text-3xl font-bold">{sweets.length}</p>
        </div>
        <div className="rounded-xl bg-card p-6 shadow-card">
          <p className="text-sm font-medium text-muted-foreground">Total Inventory Value</p>
          <p className="mt-2 font-display text-3xl font-bold">${totalValue.toFixed(2)}</p>
        </div>
        <div className="rounded-xl bg-card p-6 shadow-card">
          <p className="text-sm font-medium text-muted-foreground">Out of Stock</p>
          <p className={`mt-2 font-display text-3xl font-bold ${outOfStock > 0 ? 'text-destructive' : ''}`}>
            {outOfStock}
          </p>
        </div>
      </div>

      {/* Sweets Table */}
      <div className="rounded-xl bg-card shadow-card">
        {sweets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Package className="mb-4 h-16 w-16 text-muted-foreground/50" />
            <h3 className="font-display text-xl font-semibold">No sweets yet</h3>
            <p className="mt-1 text-muted-foreground">
              Add your first sweet to get started
            </p>
            <Button onClick={() => setIsFormOpen(true)} className="mt-4 gap-2">
              <Plus className="h-4 w-4" />
              Add Sweet
            </Button>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sweets.map((sweet) => (
                <AdminSweetRow 
                  key={sweet.id} 
                  sweet={sweet} 
                  onEdit={handleEditSweet}
                />
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <SweetForm
        sweet={editingSweet}
        open={isFormOpen}
        onOpenChange={handleFormClose}
        onSubmit={editingSweet ? handleUpdateSweet : handleAddSweet}
      />
    </div>
  );
};

export default Admin;
