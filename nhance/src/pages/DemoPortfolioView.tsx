import React, { useState } from 'react';
import { useLocale } from '@/lib/locale-context';
import { DemoPortfolio } from '@/lib/demo-portfolios';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InquiryForm } from '@/components/InquiryForm';
import { cn } from '@/lib/utils';
import * as Icons from 'lucide-react';

interface DemoPortfolioViewProps {
  portfolio: DemoPortfolio;
}

export const DemoPortfolioView: React.FC<DemoPortfolioViewProps> = ({ portfolio }) => {
  const { t, formatPrice } = useLocale();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  
  return (
    <div className="min-h-screen bg-background">
      {/* Premium Hero Section */}
      <section className={cn('relative overflow-hidden py-32 md:py-48', portfolio.heroPattern)}>
        {/* Animated background elements */}
        <div className="absolute top-0 right-0 w-[50%] h-[100%] bg-white/5 blur-[120px] -z-0 rounded-full animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[30%] h-[50%] bg-primary/10 blur-[100px] -z-0 rounded-full" />
        
        <div className="container relative z-10 text-white">
          <div className="max-w-4xl">
            <Badge className="mb-6 bg-white/10 text-white border-white/20 backdrop-blur-xl px-4 py-1.5 text-xs font-bold tracking-widest uppercase">
              {t('demo.badge.live')}
            </Badge>
            <h1 className="mb-6 text-6xl md:text-8xl font-bold tracking-tight leading-[0.85] drop-shadow-2xl">
              {portfolio.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-10">
               <div className="h-14 w-14 rounded-2xl border-2 border-white/30 overflow-hidden flex items-center justify-center bg-white/10 backdrop-blur-md shadow-inner">
                  <Icons.User className="w-7 h-7 text-white" />
               </div>
               <div>
                  <p className="text-2xl font-bold">{portfolio.owner}</p>
                  <p className="text-sm opacity-80 uppercase tracking-widest font-bold">{portfolio.ownerTitle}</p>
               </div>
            </div>
            
            <p className="mb-12 text-2xl md:text-4xl font-display italic leading-tight text-white/90 max-w-3xl border-l-4 border-white/30 pl-8">
              "{portfolio.tagline}"
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 items-center">
               <Button 
                size="lg"
                onClick={() => document.getElementById('inquiry-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="h-16 px-10 rounded-2xl bg-white text-slate-900 font-bold text-xl shadow-2xl hover:bg-slate-100 transition-all active:scale-95 flex items-center gap-3 group"
               >
                  Schedule Private Consultation <Icons.ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
               </Button>
               <div className="flex flex-wrap gap-3 items-center">
                {portfolio.categoryId === 'cat-ai' && (
                  <Badge className="h-12 px-6 bg-violet-500/20 text-violet-100 border-violet-500/30 backdrop-blur-md animate-pulse flex items-center gap-2 font-bold tracking-widest">
                    <Icons.Cpu className="w-4 h-4" /> AI ENGINE ACTIVE
                  </Badge>
                )}
                {portfolio.categoryId === 'cat-medical' && (
                  <Badge className="h-12 px-6 bg-emerald-500/20 text-emerald-100 border-emerald-500/30 backdrop-blur-md flex items-center gap-2 font-bold tracking-widest">
                    <Icons.ShieldCheck className="w-4 h-4" /> HIPAA COMPLIANT
                  </Badge>
                )}
                {portfolio.categoryId === 'cat-academic' && (
                  <Badge className="h-12 px-6 bg-amber-500/20 text-amber-100 border-amber-500/30 backdrop-blur-md flex items-center gap-2 font-bold tracking-widest">
                    <Icons.Award className="w-4 h-4" /> TOP RANKING INSTITUTE
                  </Badge>
                )}
                {portfolio.categoryId === 'cat-finance' && (
                  <Badge className="h-12 px-6 bg-blue-500/20 text-blue-100 border-blue-500/30 backdrop-blur-md flex items-center gap-2 font-bold tracking-widest">
                    <Icons.TrendingUp className="w-4 h-4" /> SEC REGULATED
                  </Badge>
                )}
                {portfolio.badges.slice(0, 2).map((badge, i) => (
                  <Badge key={i} variant="secondary" className="bg-white/10 text-white border-white/20 backdrop-blur-md h-12 px-6 text-sm font-semibold">
                    {badge.text}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Impact Highlights / Value Stack */}
      <section className="relative -mt-20 z-20 pb-12">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-4">
            {portfolio.highlights.map((highlight, i) => (
              <Card key={i} className="p-10 rounded-[2.5rem] border-2 border-border/50 bg-background/90 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:border-primary/40 transition-all group overflow-hidden relative">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
                <p className="text-5xl font-display font-bold tracking-tighter mb-2 group-hover:scale-110 transition-transform origin-left" style={{ color: portfolio.accentColor }}>
                  {highlight.value}
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{highlight.label}</p>
                <div className="mt-6 h-1.5 w-10 rounded-full bg-muted group-hover:w-full transition-all duration-700" style={{ backgroundColor: `${portfolio.accentColor}30` }} />
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Main Content Layout */}
      <div className="container py-24">
        <div className="grid gap-20 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-32">
            
            {/* Philosophical About Section */}
            <section className="relative">
              <div className="mb-12">
                <h2 className="text-5xl font-bold tracking-tight mb-6">The {portfolio.name} Approach</h2>
                <p className="text-2xl text-muted-foreground font-medium leading-relaxed max-w-2xl">
                  Redefining excellence through specialized mastery and a commitment to transformative results.
                </p>
              </div>
              
              <div className="grid gap-12">
                <div className="space-y-8">
                  {portfolio.about.split('\n\n').map((paragraph, i) => (
                    <p key={i} className="text-xl text-muted-foreground/90 leading-relaxed font-light">
                      {paragraph}
                    </p>
                  ))}
                </div>
                
                <div className="p-16 rounded-[4rem] bg-muted/20 border-2 border-dashed border-border/50 relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                      <Icons.Quote className="w-48 h-48" />
                   </div>
                   <Icons.Target className="w-16 h-16 mb-8 text-primary opacity-60" />
                   <h3 className="text-3xl font-bold mb-6">Our Mission Profile</h3>
                   <p className="text-2xl md:text-3xl font-display italic text-foreground leading-snug">
                      "{portfolio.vision}"
                   </p>
                </div>
              </div>
            </section>
            
            {/* Premium Services / Program Grid */}
            <section>
              <div className="mb-16">
                <h2 className="text-5xl font-bold tracking-tight mb-6">Specialized Programs</h2>
                <p className="text-2xl text-muted-foreground font-medium">World-class solutions engineered for precision and scale.</p>
              </div>
              <div className="grid gap-8">
                {portfolio.offers.map((offer, i) => (
                  <Card key={i} className="p-12 rounded-[3rem] border-2 border-border/40 hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] hover:border-primary/30 transition-all flex flex-col lg:flex-row justify-between items-center gap-12 group relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-2 h-full transition-all group-hover:w-4" style={{ backgroundColor: portfolio.accentColor }} />
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-6">
                         <Badge variant="outline" className="border-primary/20 text-primary font-bold">PROGRAM 0{i+1}</Badge>
                         <div className="h-px w-12 bg-border" />
                      </div>
                      <h3 className="text-3xl font-bold mb-6 group-hover:text-primary transition-colors">{offer.title}</h3>
                      <p className="text-xl text-muted-foreground leading-relaxed font-light">
                        {offer.description}
                      </p>
                    </div>
                    <div className="text-center lg:text-right min-w-[240px] bg-muted/30 p-10 rounded-[2.5rem] border border-border/50 group-hover:bg-muted/50 transition-colors">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-2">Tier Pricing From</p>
                      <p className="text-6xl font-display font-bold tracking-tighter" style={{ color: portfolio.accentColor }}>
                        {formatPrice(offer.price)}
                      </p>
                      <Button variant="ghost" className="mt-6 font-bold uppercase tracking-widest text-xs hover:bg-transparent text-primary">
                        View Details <Icons.ChevronRight className="ml-1 w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
            
            {/* Professional Timeline / Journey */}
            <section className="bg-muted/10 p-16 rounded-[4rem] border border-border/30">
              <div className="mb-16 flex items-center justify-between">
                <div>
                  <h2 className="text-4xl font-bold tracking-tight mb-2">Heritage of Excellence</h2>
                  <p className="text-lg text-muted-foreground font-medium">A timeline of landmark achievements and growth.</p>
                </div>
                <Icons.Award className="w-12 h-12 text-primary opacity-40" />
              </div>
              <div className="relative space-y-12 ml-4">
                <div
                  className="absolute left-0 top-2 h-[calc(100%-1rem)] w-0.5"
                  style={{ backgroundColor: `${portfolio.accentColor}30` }}
                />
                {portfolio.timeline.map((item, i) => (
                  <div key={i} className="relative flex gap-10 items-start group">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-background border-2 shadow-lg group-hover:scale-110 transition-transform z-10"
                      style={{ borderColor: portfolio.accentColor }}
                    >
                      <div
                        className="h-4 w-4 rounded-full"
                        style={{ backgroundColor: portfolio.accentColor }}
                      />
                    </div>
                    <div className="flex-1 pt-2">
                      <span className="text-sm font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-muted mb-3 inline-block">
                        {item.year}
                      </span>
                      <h4 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{item.title}</h4>
                      {item.org && (
                        <p className="text-lg text-muted-foreground font-medium italic">{item.org}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
            
            {/* Global Testimonials */}
            <section>
              <div className="mb-16 flex items-center gap-6">
                <h2 className="text-4xl font-bold tracking-tight">Client Intelligence</h2>
                <div className="h-px flex-1 bg-border/50" />
              </div>
              <div className="grid gap-8 md:grid-cols-2">
                {portfolio.testimonials.map((testimonial, i) => (
                  <Card key={i} className="p-12 rounded-[3rem] bg-background border-2 border-border/40 relative hover-lift">
                    <Icons.Quote className="absolute top-10 right-10 h-10 w-10 text-primary/10" />
                    <p className="mb-10 text-2xl italic font-display leading-relaxed text-foreground/90 font-medium">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center gap-5">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg font-bold text-xl text-white" style={{ backgroundColor: portfolio.accentColor }}>
                        {testimonial.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-xl">{testimonial.name}</p>
                        <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{testimonial.role}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
            
            {/* Technical FAQ */}
            <section>
              <div className="mb-12">
                <h2 className="text-4xl font-bold tracking-tight mb-4">Strategic FAQ</h2>
                <p className="text-lg text-muted-foreground">Addressing the critical inquiries of our sophisticated clientele.</p>
              </div>
              <div className="space-y-6">
                {portfolio.faqs.map((faq, i) => (
                  <Card
                    key={i}
                    className={cn(
                      "p-10 rounded-[2.5rem] cursor-pointer transition-all border-2",
                      expandedFaq === i ? "border-primary shadow-2xl" : "border-border/40 hover:border-primary/30"
                    )}
                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  >
                    <div className="flex items-start justify-between gap-6">
                      <h3 className="text-xl font-bold group-hover:text-primary">{faq.question}</h3>
                      <div className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted transition-transform",
                        expandedFaq === i && "rotate-180 bg-primary text-white"
                      )}>
                        <Icons.ChevronDown className="h-6 w-6" />
                      </div>
                    </div>
                    {expandedFaq === i && (
                      <div className="mt-8 pt-8 border-t border-border animate-in fade-in slide-in-from-top-4 duration-300">
                        <p className="text-xl text-muted-foreground leading-relaxed font-light">{faq.answer}</p>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </section>
          </div>
          
          {/* High-Conversion Sticky Contact Rail */}
          <div id="inquiry-section" className="lg:sticky lg:top-24 lg:h-fit">
            <Card className="p-10 rounded-[4rem] shadow-[0_40px_100px_rgba(0,0,0,0.12)] border-none glass overflow-hidden relative group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -z-10 rounded-full group-hover:bg-primary/20 transition-colors" />
              
              <div className="mb-10 text-center">
                <div
                  className="mx-auto mb-8 flex h-28 w-24 items-center justify-center rounded-[2.5rem] text-4xl font-bold text-white shadow-2xl shadow-primary/20 rotate-6 hover:rotate-0 transition-all duration-500 relative"
                  style={{ backgroundColor: portfolio.accentColor }}
                >
                  {portfolio.owner.split(' ').map(n => n[0]).join('')}
                  <div className="absolute -bottom-2 -right-2 bg-emerald-500 h-8 w-8 rounded-full border-4 border-white flex items-center justify-center">
                     <div className="h-2.5 w-2.5 rounded-full bg-white animate-pulse" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-2 tracking-tight">{portfolio.owner}</h3>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-[0.2em]">{portfolio.ownerTitle}</p>
              </div>
              
              <div className="mb-10 space-y-6 text-base">
                <div className="flex items-center gap-4 group/item">
                  <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center group-hover/item:bg-primary/10 transition-colors">
                    <Icons.MapPin className="h-5 w-5 text-muted-foreground group-hover/item:text-primary" />
                  </div>
                  <span className="font-medium text-foreground/80">{portfolio.location}</span>
                </div>
                <div className="flex items-center gap-4 group/item">
                  <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center group-hover/item:bg-primary/10 transition-colors">
                    <Icons.Phone className="h-5 w-5 text-muted-foreground group-hover/item:text-primary" />
                  </div>
                  <span className="font-bold text-foreground">+{portfolio.phoneSuffix}</span>
                </div>
                <div className="flex items-center gap-4 group/item">
                  <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center group-hover/item:bg-primary/10 transition-colors">
                    <Icons.Mail className="h-5 w-5 text-muted-foreground group-hover/item:text-primary" />
                  </div>
                  <span className="font-medium text-foreground/80 truncate">{portfolio.email}</span>
                </div>
                <div className="flex items-center gap-4 group/item">
                  <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center group-hover/item:bg-primary/10 transition-colors">
                    <Icons.Clock className="h-5 w-5 text-muted-foreground group-hover/item:text-primary" />
                  </div>
                  <span className="font-medium text-foreground/80">{portfolio.hours}</span>
                </div>
                <div className="flex items-center gap-4 group/item">
                  <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center group-hover/item:bg-primary/10 transition-colors">
                    <Icons.Star className="h-5 w-5 fill-amber text-amber" />
                  </div>
                  <span className="font-bold text-foreground">{portfolio.rating} <span className="text-muted-foreground font-normal ml-1">({portfolio.reviews} verified reviews)</span></span>
                </div>
              </div>
              
              <hr className="my-10 border-border/50" />
              
              <h4 className="mb-6 text-2xl font-bold tracking-tight">Express Inquiry</h4>
              <InquiryForm variant="compact" portfolioId={portfolio.id} />
              
              <div className="mt-10 p-6 bg-primary/5 rounded-3xl border border-primary/10">
                 <div className="flex items-center gap-3 mb-2">
                    <Icons.ShieldCheck className="w-5 h-5 text-primary" />
                    <p className="text-sm font-bold uppercase tracking-widest text-primary">Secure Channel</p>
                 </div>
                 <p className="text-xs text-muted-foreground leading-relaxed">
                    Your information is protected by enterprise-grade encryption and will be handled by our executive team.
                 </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
