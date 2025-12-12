import { Link } from 'react-router-dom';
import { Candy, ShoppingBag, Shield, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';

const Index = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="container relative py-24 md:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        
        <div className="relative mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium">
            <Sparkles className="h-4 w-4 text-accent" />
            Welcome to the sweetest place online
          </div>
          
          <h1 className="font-display text-5xl font-bold tracking-tight text-foreground md:text-7xl">
            Discover the{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Magic
            </span>{' '}
            of Sweets
          </h1>
          
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Explore our handcrafted collection of chocolates, gummies, caramels, and more. 
            Each treat is made with love and the finest ingredients.
          </p>
          
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {isAuthenticated ? (
              <Link to="/shop">
                <Button size="lg" className="gap-2 text-lg shadow-warm">
                  <ShoppingBag className="h-5 w-5" />
                  Start Shopping
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/register">
                  <Button size="lg" className="gap-2 text-lg shadow-warm">
                    <ShoppingBag className="h-5 w-5" />
                    Get Started
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline" className="text-lg">
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Floating candies decoration */}
        <div className="pointer-events-none absolute left-10 top-1/4 animate-float">
          <div className="h-12 w-12 rounded-full bg-candy-pink opacity-60" />
        </div>
        <div className="pointer-events-none absolute right-20 top-1/3 animate-float" style={{ animationDelay: '1s' }}>
          <div className="h-8 w-8 rounded-full bg-candy-mint opacity-60" />
        </div>
        <div className="pointer-events-none absolute bottom-20 left-1/4 animate-float" style={{ animationDelay: '2s' }}>
          <div className="h-10 w-10 rounded-full bg-candy-lemon opacity-60" />
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t bg-card py-24">
        <div className="container">
          <h2 className="mb-12 text-center font-display text-3xl font-bold md:text-4xl">
            Why Choose Our Sweet Shop?
          </h2>
          
          <div className="grid gap-8 md:grid-cols-3">
            <div className="group rounded-2xl bg-background p-8 text-center shadow-card transition-all hover:shadow-warm">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                <Candy className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 font-display text-xl font-semibold">Premium Quality</h3>
              <p className="text-muted-foreground">
                Only the finest ingredients go into our handcrafted sweets, ensuring every bite is pure joy.
              </p>
            </div>

            <div className="group rounded-2xl bg-background p-8 text-center shadow-card transition-all hover:shadow-warm">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 transition-colors group-hover:bg-accent/20">
                <ShoppingBag className="h-8 w-8 text-accent" />
              </div>
              <h3 className="mb-2 font-display text-xl font-semibold">Easy Shopping</h3>
              <p className="text-muted-foreground">
                Browse our collection, search by category, and purchase your favorites with just a few clicks.
              </p>
            </div>

            <div className="group rounded-2xl bg-background p-8 text-center shadow-card transition-all hover:shadow-warm">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-candy-mint/20 transition-colors group-hover:bg-candy-mint/30">
                <Shield className="h-8 w-8 text-candy-mint" />
              </div>
              <h3 className="mb-2 font-display text-xl font-semibold">Secure & Fresh</h3>
              <p className="text-muted-foreground">
                Your orders are handled with care, ensuring fresh delivery every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container">
          <div className="rounded-3xl gradient-candy p-12 text-center text-primary-foreground md:p-16">
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Ready to Satisfy Your Sweet Tooth?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg opacity-90">
              Join thousands of happy customers who have discovered their new favorite treats.
            </p>
            <Link to={isAuthenticated ? "/shop" : "/register"}>
              <Button size="lg" variant="secondary" className="mt-8 text-lg">
                {isAuthenticated ? 'Browse Sweets' : 'Create Account'}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
