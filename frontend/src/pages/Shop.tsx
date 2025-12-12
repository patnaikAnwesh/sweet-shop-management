import { useState, useMemo } from 'react';
import { Package } from 'lucide-react';
import { SweetCard } from '@/components/sweets/SweetCard';
import { SweetFilters } from '@/components/sweets/SweetFilters';
import { useSweets } from '@/contexts/SweetsContext';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';

const Shop = () => {
  const { sweets, isLoading } = useSweets();
  const { isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading) {
    return (
      <div className="container py-8 md:py-12">
        <div className="flex items-center justify-center py-16">
          <p className="text-muted-foreground">Loading sweets...</p>
        </div>
      </div>
    );
  }

  const filteredSweets = useMemo(() => {
    return sweets.filter((sweet) => {
      const matchesSearch = sweet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sweet.description?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || sweet.category === selectedCategory;
      
      const minPrice = priceRange.min ? parseFloat(priceRange.min) : 0;
      const maxPrice = priceRange.max ? parseFloat(priceRange.max) : Infinity;
      const matchesPrice = sweet.price >= minPrice && sweet.price <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [sweets, searchQuery, selectedCategory, priceRange]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceRange({ min: '', max: '' });
  };

  return (
    <div className="container py-8 md:py-12">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-foreground md:text-5xl">
          Our Sweet Collection
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Browse our delicious selection of handcrafted treats
        </p>
      </div>

      <div className="mb-8">
        <SweetFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          onClearFilters={handleClearFilters}
        />
      </div>

      {filteredSweets.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-card py-16 text-center">
          <Package className="mb-4 h-16 w-16 text-muted-foreground/50" />
          <h3 className="font-display text-xl font-semibold">No sweets found</h3>
          <p className="mt-1 text-muted-foreground">
            Try adjusting your search or filter criteria
          </p>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-muted-foreground">
            Showing {filteredSweets.length} of {sweets.length} sweets
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredSweets.map((sweet, index) => (
              <div 
                key={sweet.id} 
                className="animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <SweetCard sweet={sweet} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Shop;
