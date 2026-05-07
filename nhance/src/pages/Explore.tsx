import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLocale } from '@/lib/locale-context';
import { usePortfolios, useCategories } from '@/lib/hooks';
import { getAllDemoPortfolios } from '@/lib/demo-portfolios';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import * as Icons from 'lucide-react';

type SortOption = 'featured' | 'newest' | 'rating';

export const Explore: React.FC = () => {
  const { t } = useLocale();
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  
  const { data: portfolios, isLoading: portfoliosLoading } = usePortfolios();
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const demoPortfolios = getAllDemoPortfolios();
  
  // Filter and sort portfolios
  const filteredPortfolios = useMemo(() => {
    if (!portfolios) return [];
    
    let filtered = [...portfolios];
    
    // Apply category filter
    if (categoryFilter) {
      filtered = filtered.filter(p => p.categoryId === categoryFilter);
    }
    
    // Apply search filter
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        p.owner.toLowerCase().includes(searchLower) ||
        p.tagline.toLowerCase().includes(searchLower) ||
        p.location.toLowerCase().includes(searchLower)
      );
    }
    
    // Sort
    switch (sortBy) {
      case 'featured':
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
      case 'newest':
        // In real app, would sort by creation date
        filtered.reverse();
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
    }
    
    return filtered;
  }, [portfolios, categoryFilter, search, sortBy]);
  
  const selectedCategory = categories?.find(c => c.id === categoryFilter);
  
  return (
    <div className="min-h-screen pb-24">
      <div className="container py-12">
        {/* Header */}
        <div className="mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors">
            {t('nav.explore').toUpperCase()}
          </Badge>
          <h1 className="mb-4 text-4xl font-bold md:text-6xl tracking-tight">
            Discover Talent
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Find the perfect professional for your next project from our global community.
          </p>
        </div>
        
        {/* Filters */}
        <div className="mb-12 space-y-6 bg-muted/30 p-6 rounded-3xl border border-border/50 backdrop-blur-sm">
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <Icons.Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t('explore.search')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-12 h-14 rounded-2xl border-2 focus-visible:ring-primary/20 bg-background/50 shadow-sm"
              />
            </div>
            <div className="flex gap-4">
               <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-2xl border-2 border-input bg-background/50 px-6 py-2 text-sm font-bold shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 h-14"
              >
                <option value="featured">✨ {t('explore.sort.featured')}</option>
                <option value="newest">🆕 {t('explore.sort.newest')}</option>
                <option value="rating">⭐️ {t('explore.sort.rating')}</option>
              </select>
            </div>
          </div>
          
          {/* Category chips */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground mr-2">Categories:</span>
            <Link to="/explore">
              <Badge
                variant={!categoryFilter ? 'default' : 'outline'}
                className={cn(
                  "cursor-pointer px-4 py-1.5 rounded-full text-xs font-bold transition-all",
                  !categoryFilter ? "shadow-lg shadow-primary/20" : "hover:bg-muted"
                )}
              >
                {t('categories.all')}
              </Badge>
            </Link>
            {categoriesLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-8 w-24 rounded-full" />
              ))
            ) : (
              categories?.map((category) => (
                <Link key={category.id} to={`/explore?category=${category.id}`}>
                  <Badge
                    variant={categoryFilter === category.id ? 'default' : 'outline'}
                    className={cn(
                      "cursor-pointer px-4 py-1.5 rounded-full text-xs font-bold transition-all",
                      categoryFilter === category.id ? "shadow-lg shadow-primary/20" : "hover:bg-muted"
                    )}
                  >
                    {category.name}
                  </Badge>
                </Link>
              ))
            )}
          </div>
        </div>
        
        {/* Results count */}
        {selectedCategory && (
          <div className="mb-8 flex items-center gap-3">
             <div className="h-10 w-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${selectedCategory.color}20`, color: selectedCategory.color }}>
                {React.createElement(Icons[selectedCategory.icon as keyof typeof Icons] as any || Icons.Grid3X3, { className: "h-5 w-5" })}
             </div>
             <div>
                <p className="text-sm text-muted-foreground">
                  Showing <span className="font-bold text-foreground">{filteredPortfolios.length}</span> portfolios in{' '}
                  <span className="font-bold text-foreground">{selectedCategory.name}</span>
                </p>
             </div>
          </div>
        )}
        
        {/* Results Grid */}
        <section>
          <div className="mb-8 flex items-center gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Our Professional Community</h2>
            <div className="h-px flex-1 bg-border/50" />
          </div>
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {portfoliosLoading ? (
              Array.from({ length: 9 }).map((_, i) => (
                <Card key={i} className="p-8 rounded-[2rem]">
                  <div className="mb-6 flex items-start justify-between">
                    <Skeleton className="h-6 w-24 rounded-full" />
                    <Skeleton className="h-5 w-12 rounded-full" />
                  </div>
                  <div className="flex items-center gap-4 mb-6">
                     <Skeleton className="h-12 w-12 rounded-xl" />
                     <div className="flex-1 space-y-2">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                     </div>
                  </div>
                  <Skeleton className="mb-4 h-4 w-1/3" />
                  <Skeleton className="h-20 w-full rounded-xl" />
                </Card>
              ))
            ) : filteredPortfolios.length === 0 ? (
              <div className="col-span-full py-24 text-center bg-muted/20 rounded-[3rem] border-2 border-dashed border-border/50">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                  <Icons.SearchX className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">No portfolios found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
                <Button variant="outline" onClick={() => {setSearch(''); window.history.pushState({}, '', '/explore')}} className="mt-6 rounded-xl border-2">
                   Clear all filters
                </Button>
              </div>
            ) : (
              filteredPortfolios.map((portfolio) => {
                const category = categories?.find(c => c.id === portfolio.categoryId);
                const IconComponent = (category && Icons[category.icon as keyof typeof Icons] || Icons.Grid3X3) as React.ComponentType<any>;
                // Find if it's a demo to get the pattern
                const demo = demoPortfolios.find(d => d.id === portfolio.id);
                
                return (
                  <Link key={portfolio.id} to={`/portfolio/${portfolio.id}`} className="group">
                    <Card className="h-full overflow-hidden rounded-[2.5rem] border-2 border-border/50 bg-card transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/10 group-hover:-translate-y-2 group-hover:border-primary/20 flex flex-col">
                      <div className={cn('h-32 relative', demo?.heroPattern || 'bg-muted')}>
                         <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                      </div>
                      <div className="p-8 pt-6 flex-1 flex flex-col">
                        <div className="mb-4 flex items-start justify-between">
                          <Badge className="bg-primary/10 text-primary border-none text-[10px] font-bold tracking-widest uppercase">
                            {category?.name || 'PROFESSIONAL'}
                          </Badge>
                          <div className="flex items-center gap-1.5 text-sm font-bold">
                            <Icons.Star className="h-4 w-4 fill-amber text-amber" />
                            {portfolio.rating}
                          </div>
                        </div>
                        
                        <h3 className="mb-1 text-2xl font-bold group-hover:text-primary transition-colors line-clamp-1">{portfolio.name}</h3>
                        <p className="mb-4 text-sm font-medium text-foreground/80">{portfolio.owner}</p>
                        
                        <p className="mb-4 text-xs font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
                          <Icons.MapPin className="h-3.5 w-3.5" />
                          {portfolio.location}
                        </p>
                        
                        <p className="line-clamp-2 text-sm text-muted-foreground leading-relaxed italic font-display mb-8">
                           "{portfolio.tagline}"
                        </p>
                        
                        <div className="mt-auto pt-6 border-t border-border/50 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                          <div className="flex items-center gap-2">
                             <Icons.Clock className="h-3.5 w-3.5" />
                             {portfolio.yearsExperience} Years Exp.
                          </div>
                          <div className="flex items-center gap-1.5 text-emerald-500">
                             <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                             ACTIVE
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
};