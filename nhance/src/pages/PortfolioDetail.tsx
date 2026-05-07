import React from 'react';
import { useParams } from 'react-router-dom';
import { useLocale } from '@/lib/locale-context';
import { usePortfolio } from '@/lib/hooks';
import { getDemoPortfolio } from '@/lib/demo-portfolios';
import { DemoPortfolioView } from './DemoPortfolioView';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { InquiryForm } from '@/components/InquiryForm';
import { cn } from '@/lib/utils';
import * as Icons from 'lucide-react';

export const PortfolioDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { } = useLocale();
  
  // Check if it's a demo portfolio
  const demoPortfolio = id ? getDemoPortfolio(id) : null;
  if (demoPortfolio) {
    return <DemoPortfolioView portfolio={demoPortfolio} />;
  }
  
  // Otherwise, load real portfolio
  const { data: portfolio, isLoading } = usePortfolio(id || '');
  
  if (isLoading) {
    return (
      <div className="min-h-screen">
        <div className="container py-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Skeleton className="mb-4 h-12 w-3/4" />
              <Skeleton className="mb-2 h-6 w-1/2" />
              <Skeleton className="mb-6 h-5 w-1/3" />
              <Skeleton className="mb-4 h-32 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
            <div>
              <Card className="p-6">
                <Skeleton className="mb-4 h-8 w-1/2" />
                <Skeleton className="mb-4 h-10 w-full" />
                <Skeleton className="mb-4 h-10 w-full" />
                <Skeleton className="mb-4 h-10 w-full" />
                <Skeleton className="h-24 w-full" />
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  if (!portfolio) {
    return (
      <div className="min-h-screen">
        <div className="container py-16 text-center">
          <h1 className="mb-4 text-2xl font-bold">Portfolio not found</h1>
          <p className="text-muted-foreground">The portfolio you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen">
      <div className="container py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-8">
              <h1 className="mb-4 text-3xl font-bold">{portfolio.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Icons.User className="h-4 w-4" />
                  {portfolio.owner}
                </div>
                <div className="flex items-center gap-2">
                  <Icons.MapPin className="h-4 w-4" />
                  {portfolio.location}
                </div>
                <div className="flex items-center gap-2">
                  <Icons.Star className="h-4 w-4 fill-current text-amber" />
                  {portfolio.rating} rating
                </div>
                <div className="flex items-center gap-2">
                  <Icons.Briefcase className="h-4 w-4" />
                  {portfolio.yearsExperience} years experience
                </div>
              </div>
              
              <p className="mt-4 text-lg font-medium">{portfolio.tagline}</p>
            </div>
            
            {/* About */}
            <Card className="mb-8 p-6">
              <h2 className="mb-4 text-xl font-semibold">About</h2>
              <p className="whitespace-pre-wrap">{portfolio.about}</p>
            </Card>
            
            {/* Vision */}
            <Card className="mb-8 p-6">
              <h2 className="mb-4 text-xl font-semibold">Our Vision</h2>
              <p className="text-lg italic">"{portfolio.vision}"</p>
            </Card>
            
            {/* Services */}
            <Card className="p-6">
              <h2 className="mb-4 text-xl font-semibold">Services Offered</h2>
              <div className="flex flex-wrap gap-2">
                {portfolio.services.map((service) => {
                  const icons = {
                    Consultation: Icons.MessageSquare,
                    Booking: Icons.Calendar,
                    Online: Icons.Globe,
                    InPerson: Icons.Users,
                    Workshops: Icons.Presentation,
                    Delivery: Icons.Package,
                  };
                  const Icon = icons[service] || Icons.Grid3X3;
                  
                  return (
                    <Badge key={service} variant="secondary" className="gap-1">
                      <Icon className="h-3 w-3" />
                      {service}
                    </Badge>
                  );
                })}
              </div>
            </Card>
          </div>
          
          {/* Sidebar */}
          <div className="lg:sticky lg:top-20 lg:h-fit">
            {/* Contact Card */}
            <Card className="mb-6 p-6">
              <h3 className="mb-4 text-lg font-semibold">Get in Touch</h3>
              <div className="mb-6 space-y-3">
                <div className="flex items-center gap-3">
                  <Icons.Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{portfolio.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icons.MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{portfolio.location}</span>
                </div>
                <Badge
                  variant="outline"
                  className={cn(
                    'w-fit',
                    portfolio.status === 'Active' && 'border-mint text-mint'
                  )}
                >
                  {portfolio.status}
                </Badge>
              </div>
              
              <InquiryForm variant="compact" portfolioId={portfolio.id} />
            </Card>
            
            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold">Quick Actions</h3>
              <div className="space-y-2">
                <Button className="w-full" variant="outline">
                  <Icons.Share2 className="mr-2 h-4 w-4" />
                  Share Portfolio
                </Button>
                <Button className="w-full" variant="outline">
                  <Icons.Heart className="mr-2 h-4 w-4" />
                  Save to Favorites
                </Button>
                <Button className="w-full" variant="outline">
                  <Icons.FileText className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};