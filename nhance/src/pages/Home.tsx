import React from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '@/lib/locale-context';
import { useCategories } from '@/lib/hooks';
import { getAllDemoPortfolios } from '@/lib/demo-portfolios';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { InquiryForm } from '@/components/InquiryForm';
import { cn } from '@/lib/utils';
import * as Icons from 'lucide-react';
import { regions } from '@/lib/i18n';

// Feature data
const features = [
  {
    key: 'security',
    icon: 'Shield',
    color: 'bg-primary/10 text-primary',
  },
  {
    key: 'customizable',
    icon: 'Palette',
    color: 'bg-violet/10 text-violet',
  },
  {
    key: 'mobile',
    icon: 'Smartphone',
    color: 'bg-coral/10 text-coral',
  },
  {
    key: 'seo',
    icon: 'Search',
    color: 'bg-mint/10 text-mint',
  },
  {
    key: 'bookings',
    icon: 'Calendar',
    color: 'bg-amber/10 text-amber',
  },
  {
    key: 'analytics',
    icon: 'BarChart3',
    color: 'bg-primary/10 text-primary',
  },
];

// Testimonial data
const testimonials = [
  {
    quote: 'nHänce transformed how I connect with clients. My bookings increased by 300% in just 3 months!',
    name: 'Dr. Sarah Chen',
    role: 'Family Physician',
    avatar: 'SC',
  },
  {
    quote: 'The analytics help me understand my audience better. I can now tailor my services to what clients really want.',
    name: 'Marcus Johnson',
    role: 'Business Coach',
    avatar: 'MJ',
  },
  {
    quote: 'Setting up my portfolio was incredibly easy. The platform is intuitive and the results speak for themselves.',
    name: 'Priya Patel',
    role: 'Interior Designer',
    avatar: 'PP',
  },
];

export const Home: React.FC = () => {
  const { t, region } = useLocale();
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const demoPortfolios = getAllDemoPortfolios();
  const currentRegion = regions[region];

  const scrollToRequest = () => {
    document.getElementById('request')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 md:pt-32 md:pb-48">
        {/* Animated background blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] animate-pulse" />
          <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px] animate-pulse delay-700" />
          <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-violet/10 blur-[100px] animate-pulse delay-1000" />
        </div>
        
        <div className="container relative">
          <div className="mx-auto max-w-5xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border bg-background/50 backdrop-blur-sm px-4 py-1.5 mb-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {t('hero.badge')}
              </span>
            </div>
            
            <h1 className="mb-8 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              Transforming <span className="text-gradient-brand italic font-display">Ideas</span> into <span className="text-gradient-warm italic font-display">Digital Reality</span>
            </h1>
            
            <p className="mx-auto mb-12 max-w-2xl text-lg text-muted-foreground md:text-xl leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
              We create tailored websites, high-performance mobile apps, and intelligent AI agents for professionals who demand excellence.
            </p>
...
      {/* Specialized Solutions Section */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="container relative z-10">
          <div className="mb-20 text-center max-w-3xl mx-auto">
            <h2 className="mb-6 text-4xl md:text-6xl font-bold tracking-tight">
              Our Specialized Solutions
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Tailored digital products designed to scale your professional presence.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Website Solution */}
            <Card className="p-8 rounded-[2.5rem] border-2 border-border/50 hover:border-primary/30 transition-all duration-500 group overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icons.Globe className="w-24 h-24" />
              </div>
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                <Icons.Globe className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Tailored Websites</h3>
              <p className="text-muted-foreground mb-6">High-performance, SEO-optimized websites built with modern frameworks like React and Next.js. Perfectly suited for schools, doctors, and firms.</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm font-medium">
                  <Icons.Check className="h-4 w-4 text-primary" /> Responsive Design
                </li>
                <li className="flex items-center gap-2 text-sm font-medium">
                  <Icons.Check className="h-4 w-4 text-primary" /> Fast Load Times
                </li>
              </ul>
              <Button variant="ghost" asChild className="p-0 hover:bg-transparent text-primary font-bold group-hover:translate-x-2 transition-transform">
                <Link to="/explore?category=cat-tech">Explore Samples <Icons.ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </Card>

            {/* Mobile App Solution */}
            <Card className="p-8 rounded-[2.5rem] border-2 border-border/50 hover:border-coral/30 transition-all duration-500 group overflow-hidden relative">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icons.Smartphone className="w-24 h-24" />
              </div>
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-coral/10 text-coral group-hover:scale-110 transition-transform">
                <Icons.Smartphone className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Android & iOS Apps</h3>
              <p className="text-muted-foreground mb-6">Cross-platform mobile applications that offer native performance. From e-commerce to internal business tools, we build it all.</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm font-medium">
                  <Icons.Check className="h-4 w-4 text-coral" /> Play Store & App Store
                </li>
                <li className="flex items-center gap-2 text-sm font-medium">
                  <Icons.Check className="h-4 w-4 text-coral" /> Push Notifications
                </li>
              </ul>
               <Button variant="ghost" asChild className="p-0 hover:bg-transparent text-coral font-bold group-hover:translate-x-2 transition-transform">
                <Link to="/explore?category=cat-mobile">Explore Apps <Icons.ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </Card>

            {/* AI Agent Solution */}
            <Card className="p-8 rounded-[2.5rem] border-2 border-border/50 hover:border-violet/30 transition-all duration-500 group overflow-hidden relative bg-violet/5">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icons.Bot className="w-24 h-24 text-violet" />
              </div>
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-violet/20 text-violet group-hover:scale-110 transition-transform relative">
                <Icons.Bot className="h-8 w-8" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-violet-500"></span>
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-4">AI Agents & Automation</h3>
              <p className="text-muted-foreground mb-6">Intelligent agents that automate your daily business workflows. Lead generation, customer support, and data entry handled by AI.</p>
              <div className="bg-background/50 rounded-xl p-4 mb-8 border border-violet/20 relative">
                 <div className="flex items-center gap-2 mb-2 text-xs font-bold text-violet animate-pulse">
                   <Icons.Activity className="h-3 w-3" /> AI WORKFLOW ACTIVE
                 </div>
                 <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-violet-500 animate-progress" style={{ width: '65%' }}></div>
                 </div>
              </div>
               <Button variant="ghost" asChild className="p-0 hover:bg-transparent text-violet font-bold group-hover:translate-x-2 transition-transform">
                <Link to="/explore?category=cat-ai">Explore AI Agents <Icons.ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </Card>
          </div>
        </div>
      </section>
            
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center items-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
              <Button size="lg" onClick={scrollToRequest} className="h-14 rounded-2xl px-10 text-lg shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all active:scale-95">
                {t('hero.cta.request')}
              </Button>
              <Button size="lg" variant="outline" asChild className="h-14 rounded-2xl px-10 text-lg border-2 hover:bg-muted transition-all active:scale-95">
                <Link to="/explore">{t('hero.cta.explore')}</Link>
              </Button>
            </div>
            
            <div className="mt-20 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-sm font-semibold text-muted-foreground/60">
              <div className="flex items-center gap-2 group cursor-default">
                <Icons.Shield className="h-5 w-5 group-hover:text-primary transition-colors" />
                {t('hero.trust.soc2')}
              </div>
              <div className="flex items-center gap-2 group cursor-default">
                <Icons.Activity className="h-5 w-5 group-hover:text-primary transition-colors" />
                {t('hero.trust.uptime')}
              </div>
              <div className="flex items-center gap-2 group cursor-default">
                <Icons.BarChart3 className="h-5 w-5 group-hover:text-primary transition-colors" />
                {t('hero.trust.analytics')}
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-muted/50 border border-border/50 text-foreground/80">
                <span className="text-lg">{currentRegion.flag}</span>
                {currentRegion.name}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Strip */}
      <section className="py-12 border-y bg-muted/20 backdrop-blur-sm relative overflow-hidden">
        <div className="container relative z-10">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10">
            {categoriesLoading ? (
              Array.from({ length: 10 }).map((_, i) => (
                <Skeleton key={i} className="h-28 rounded-2xl" />
              ))
            ) : (
              categories?.map((category) => {
                const IconComponent = Icons[category.icon as keyof typeof Icons] as React.ComponentType<any> || Icons.Grid3X3;
                return (
                  <Link
                    key={category.id}
                    to={`/explore?category=${category.id}`}
                    className="group"
                  >
                    <div className="flex flex-col items-center gap-3 p-4 rounded-2xl transition-all duration-300 hover:bg-background hover:shadow-xl hover:-translate-y-1 border border-transparent hover:border-border/50">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl shadow-inner transition-transform group-hover:scale-110"
                        style={{ backgroundColor: `${category.color}15`, color: category.color }}
                      >
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <p className="text-xs font-bold tracking-tight text-center line-clamp-2 uppercase opacity-70 group-hover:opacity-100 transition-opacity">
                        {category.name}
                      </p>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Demo Portfolios Showcase */}
      <section className="py-24 md:py-32 bg-dotgrid">
        <div className="container">
          <div className="mb-20 text-center max-w-3xl mx-auto">
            <h2 className="mb-6 text-4xl md:text-6xl font-bold tracking-tight">
              {t('demo.showcase.title')}
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {t('demo.showcase.subtitle')}
            </p>
          </div>
          
          <div className="grid gap-10 md:grid-cols-3">
            {demoPortfolios.map((demo) => (
              <Link key={demo.id} to={`/portfolio/${demo.id}`} className="group">
                <Card className="overflow-hidden rounded-[2.5rem] border-2 border-border/50 bg-card transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/10 group-hover:-translate-y-2 group-hover:border-primary/20">
                  <div className={cn('h-48 relative overflow-hidden', demo.heroPattern)}>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-6">
                      <Badge className="bg-white/20 backdrop-blur-md border-white/30 text-white hover:bg-white/30 transition-colors">
                        {t('demo.badge.live')}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="mb-2 text-2xl font-bold group-hover:text-primary transition-colors">{demo.name}</h3>
                    <div className="flex items-center gap-2 mb-4 text-sm font-medium text-muted-foreground">
                      <span className="text-foreground">{demo.owner}</span>
                      <span className="h-1 w-1 rounded-full bg-border" />
                      <span>{demo.category}</span>
                    </div>
                    <p className="line-clamp-3 text-muted-foreground leading-relaxed mb-6 italic font-display">
                      "{demo.tagline}"
                    </p>
                    <div className="flex items-center justify-between pt-6 border-t border-border/50">
                       <div className="flex items-center gap-1.5 font-bold text-sm">
                          <Icons.Star className="h-4 w-4 fill-amber text-amber" />
                          {demo.rating}
                       </div>
                       <div className="text-xs font-bold uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                          View Case Study <Icons.ArrowUpRight className="h-3 w-3" />
                       </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 md:py-32 bg-muted/40 relative">
        <div className="container relative z-10">
          <div className="mb-20 text-center max-w-3xl mx-auto">
            <h2 className="mb-6 text-4xl md:text-6xl font-bold tracking-tight">
              Everything you need to succeed
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Powerful features to help you build, grow, and manage your professional presence
            </p>
          </div>
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const IconComponent = Icons[feature.icon as keyof typeof Icons] as React.ComponentType<any> || Icons.Grid3X3;
              return (
                <div key={feature.key} className="card-premium group">
                  <div className={cn('mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl shadow-inner transition-transform group-hover:scale-110 group-hover:rotate-3', feature.color)}>
                    <IconComponent className="h-7 w-7" />
                  </div>
                  <h3 className="mb-4 text-xl font-bold">
                    {t(`features.${feature.key}.title`)}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {t(`features.${feature.key}.desc`)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
        
        <div className="container relative z-10">
          <div className="mb-20 text-center max-w-3xl mx-auto">
            <h2 className="mb-6 text-4xl md:text-6xl font-bold tracking-tight">
              Loved by professionals worldwide
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              See what our users have to say about their experience
            </p>
          </div>
          
          <div className="grid gap-10 md:grid-cols-3">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="p-10 rounded-[2.5rem] bg-muted/30 border-2 border-border/30 relative hover-lift">
                <Icons.Quote className="absolute top-8 right-8 h-8 w-8 text-primary/10" />
                <p className="mb-10 text-xl italic font-display leading-relaxed text-foreground/90">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/20 text-primary-foreground font-bold text-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-lg">{testimonial.name}</p>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry CTA Section */}
      <section id="request" className="container py-12">
        <div className="relative overflow-hidden rounded-[3rem] p-8 md:p-16 lg:p-24 shadow-2xl">
          <div className="absolute inset-0 -z-10" style={{ background: "linear-gradient(135deg, #1A73E8, #A855F7 50%, #EA4335)" }} />
          <div className="absolute inset-0 -z-10 bg-mesh-dark opacity-40 animate-pulse" />
          
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <div className="text-white">
              <Badge className="bg-white/20 backdrop-blur-md border-white/30 text-white mb-8">
                GET STARTED TODAY
              </Badge>
              <h2 className="mb-8 text-4xl md:text-6xl font-bold tracking-tight leading-[1.1]">
                Ready to showcase your expertise?
              </h2>
              <p className="mb-12 text-xl opacity-90 leading-relaxed max-w-lg">
                Join thousands of professionals who trust nHänce to build their online presence and grow their business.
              </p>
              
              <div className="grid gap-6">
                {[
                  'Get your professional portfolio online in minutes',
                  'Connect with clients from around the world',
                  'Track your growth with detailed analytics'
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-4 text-lg font-medium">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                      <Icons.Check className="h-5 w-5" />
                    </div>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <Card className="p-8 md:p-12 rounded-[2.5rem] shadow-2xl border-none glass">
              <h3 className="mb-8 text-3xl font-bold">
                Request your portfolio
              </h3>
              <InquiryForm variant="public" />
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};