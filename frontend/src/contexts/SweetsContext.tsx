import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Sweet } from '@/types/sweet';
import { apiService } from '@/services/api';

interface SweetsContextType {
  sweets: Sweet[];
  isLoading: boolean;
  addSweet: (sweet: Omit<Sweet, 'id'>) => Promise<void>;
  updateSweet: (id: string, sweet: Partial<Sweet>) => Promise<void>;
  deleteSweet: (id: string) => Promise<void>;
  purchaseSweet: (id: string, quantity: number) => Promise<boolean>;
  restockSweet: (id: string, quantity: number) => Promise<void>;
  refreshSweets: () => Promise<void>;
}

const SweetsContext = createContext<SweetsContextType | undefined>(undefined);

export function SweetsProvider({ children }: { children: React.ReactNode }) {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refreshSweets = useCallback(async () => {
    try {
      setIsLoading(true);
      const fetchedSweets = await apiService.getSweets();
      setSweets(fetchedSweets);
    } catch (error) {
      console.error('Failed to fetch sweets:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSweets();
  }, [refreshSweets]);

  const addSweet = useCallback(async (sweetData: Omit<Sweet, 'id'>) => {
    try {
      const newSweet = await apiService.createSweet(sweetData);
      setSweets(prev => [...prev, newSweet]);
    } catch (error) {
      console.error('Failed to add sweet:', error);
      throw error;
    }
  }, []);

  const updateSweet = useCallback(async (id: string, updates: Partial<Sweet>) => {
    try {
      const existingSweet = sweets.find(s => s.id === id);
      if (!existingSweet) {
        throw new Error('Sweet not found');
      }
      
      const updatedData = { ...existingSweet, ...updates };
      const updatedSweet = await apiService.updateSweet(id, {
        name: updatedData.name,
        category: updatedData.category,
        price: updatedData.price,
        quantity: updatedData.quantity,
        description: updatedData.description,
        imageUrl: updatedData.imageUrl,
      });
      
      setSweets(prev => prev.map(sweet => 
        sweet.id === id ? updatedSweet : sweet
      ));
    } catch (error) {
      console.error('Failed to update sweet:', error);
      throw error;
    }
  }, [sweets]);

  const deleteSweet = useCallback(async (id: string) => {
    try {
      await apiService.deleteSweet(id);
      setSweets(prev => prev.filter(sweet => sweet.id !== id));
    } catch (error) {
      console.error('Failed to delete sweet:', error);
      throw error;
    }
  }, []);

  const purchaseSweet = useCallback(async (id: string, quantity: number): Promise<boolean> => {
    try {
      const updatedSweet = await apiService.purchaseSweet(id, quantity);
      setSweets(prev => prev.map(s => 
        s.id === id ? updatedSweet : s
      ));
      return true;
    } catch (error) {
      console.error('Failed to purchase sweet:', error);
      return false;
    }
  }, []);

  const restockSweet = useCallback(async (id: string, quantity: number) => {
    try {
      const updatedSweet = await apiService.restockSweet(id, quantity);
      setSweets(prev => prev.map(sweet => 
        sweet.id === id ? updatedSweet : sweet
      ));
    } catch (error) {
      console.error('Failed to restock sweet:', error);
      throw error;
    }
  }, []);

  return (
    <SweetsContext.Provider value={{ sweets, isLoading, addSweet, updateSweet, deleteSweet, purchaseSweet, restockSweet, refreshSweets }}>
      {children}
    </SweetsContext.Provider>
  );
}

export function useSweets() {
  const context = useContext(SweetsContext);
  if (context === undefined) {
    throw new Error('useSweets must be used within a SweetsProvider');
  }
  return context;
}
