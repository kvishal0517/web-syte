import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '@/lib/locale-context';
import { useCategories, usePortfolios } from '@/lib/hooks';
import { getAllDemoPortfolios } from '@/lib/demo-portfolios';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
// import { cn } from '@/lib/utils';
import * as Icons from 'lucide-react';

export const Categories: React.FC = () => {
  const { t } = useLocale();
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const { data: portfolios, isLoading: portfoliosLoading } = usePortfolios();
  const demoPortfolios = getAllDemoPortfolios();
  
  // Count portfolios per category
  const portfolioCounts = useMemo(() => {
    if (!portfolios || !categories) return {};
    
    const counts: Record<string, number> = {};
    
    // Initialize counts
    categories.forEach(cat => {
      counts[cat.id] = 0;
    });
    
    // Count real portfolios
    portfolios.forEach(portfolio => {
      if (counts[portfolio.categoryId] !== undefined) {
        counts[portfolio.categoryId]++;
      }
    });
    
    // Count demo portfolios
    demoPortfolios.forEach(demo => {
      if (counts[demo.categoryId] !== undefined) {
        counts[demo.categoryId]++;
      }
    });
    
    return counts;
  }, [portfolios, categories, demoPortfolios]);
  
  const totalPortfolios = useMemo(() => {
    return (portfolios?.length || 0) + demoPortfolios.length;
  }, [portfolios, demoPortfolios]);
  
  return (
    <div className="min-h-screen">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-3xl font-bold md:text-4xl">
            {t('nav.categories')}
          </h1>
          <p className="text-lg text-muted-foreground">
            Browse portfolios by professional category
          </p>
          {!portfoliosLoading && (
            <p className="mt-2 text-sm text-muted-foreground">
              {totalPortfolios} total portfolios across all categories
            </p>
          )}
        </div>
        
        {/* Categories Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categoriesLoading ? (
            Array.from({ length: 10 }).map((_, i) => (
              <Card key={i} className="p-6">
                <Skeleton className="mb-4 h-12 w-12 rounded-xl" />
                <Skeleton className="mb-2 h-6 w-3/4" />
                <Skeleton className="mb-4 h-4 w-full" />
                <Skeleton className="h-4 w-1/3" />
              </Card>
            ))
          ) : (
            categories?.map((category) => {
              const IconComponent = Icons[category.icon as keyof typeof Icons] as React.ComponentType<any> || Icons.Grid3X3;
              const count = portfolioCounts[category.id] || 0;
              
              return (
                <Link
                  key={category.id}
                  to={`/explore?category=${category.id}`}
                  className="group"
                >
                  <Card className="h-full p-6 transition-all hover:shadow-lg hover:-translate-y-1">
                    <div
                      className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${category.color}20`, color: category.color }}
                    >
                      <IconComponent className="h-6 w-6" />
                    </div>
                    
                    <h3 className="mb-2 text-lg font-semibold">
                      {category.name}
                    </h3>
                    
                    <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
                      {category.description}
                    </p>
                    
                    <p className="text-sm font-medium">
                      {t('categories.count', { count: count.toString() })}
                    </p>
                  </Card>
                </Link>
              );
            })
          )}
        </div>
        
        {/* All Portfolios Link */}
        <div className="mt-12 text-center">
          <Link to="/explore">
            <Card className="inline-flex items-center gap-3 px-6 py-4 transition-all hover:shadow-lg hover:-translate-y-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icons.Grid3X3 className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="font-semibold">View all portfolios</p>
                <p className="text-sm text-muted-foreground">
                  Browse without category filter
                </p>
              </div>
              <Icons.ArrowRight className="h-5 w-5 text-muted-foreground" />
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
};