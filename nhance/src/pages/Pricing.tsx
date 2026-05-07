import React from 'react';
import { useLocale } from '@/lib/locale-context';
import { regions } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface PricingTier {
  name: string;
  price: number; // USD base
  features: string[];
  accent: string;
  popular?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    name: 'pricing.starter.name',
    price: 0,
    features: [
      'pricing.feature.portfolio',
      'pricing.feature.customization',
      'pricing.feature.analytics',
      'pricing.feature.seo',
      'pricing.feature.support',
    ],
    accent: 'mint',
  },
  {
    name: 'pricing.growth.name',
    price: 19,
    features: [
      'pricing.feature.portfolio',
      'pricing.feature.customization',
      'pricing.feature.analytics',
      'pricing.feature.seo',
      'pricing.feature.booking',
      'pricing.feature.priority',
    ],
    accent: 'primary',
    popular: true,
  },
  {
    name: 'pricing.pro.name',
    price: 49,
    features: [
      'pricing.feature.portfolio',
      'pricing.feature.customization',
      'pricing.feature.analytics',
      'pricing.feature.seo',
      'pricing.feature.booking',
      'pricing.feature.api',
      'pricing.feature.whitelabel',
      'pricing.feature.priority',
    ],
    accent: 'coral',
  },
];

export const Pricing: React.FC = () => {
  const { t, region, formatPrice } = useLocale();
  const currentRegion = regions[region];
  
  return (
    <div className="min-h-screen">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-3xl md:text-5xl font-bold tracking-tight">
            {t('pricing.title')}
          </h1>
          <p className="mb-6 text-lg text-muted-foreground">
            {t('pricing.subtitle')}
          </p>
          
          {/* Region indicator */}
          <p className="text-sm text-muted-foreground">
            {currentRegion.flag} {currentRegion.name} · <span className="font-mono">{currentRegion.currency}</span> · {currentRegion.taxLabel}
          </p>
        </div>
        
        {/* Pricing Cards */}
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-3">
          {pricingTiers.map((tier) => {
            const accentColor = `var(--${tier.accent})`;
            const isGrowth = tier.popular;
            
            return (
              <Card
                key={tier.name}
                className={cn(
                  'relative p-8 rounded-3xl transition-all hover:shadow-xl hover:-translate-y-0.5',
                  isGrowth && 'border-2 border-primary shadow-md scale-105 lg:scale-110'
                )}
              >
                {/* Popular badge */}
                {isGrowth && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-primary to-violet px-4 py-1">
                      {t('pricing.mostPopular')}
                    </Badge>
                  </div>
                )}
                
                {/* Tier name */}
                <h3 className="mb-2 text-2xl font-bold">
                  {t(tier.name)}
                </h3>
                
                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-display font-bold tracking-tight" style={{ color: accentColor }}>
                    {formatPrice(tier.price)}
                  </span>
                  <span className="text-muted-foreground"> /month</span>
                </div>
                
                {/* Features */}
                <ul className="mb-8 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 h-5 w-5 flex-shrink-0"
                        style={{ color: accentColor }}
                      />
                      <span className="text-sm">{t(feature)}</span>
                    </li>
                  ))}
                </ul>
                
                {/* CTA */}
                <Button
                  className="w-full"
                  variant={isGrowth ? 'default' : 'outline'}
                  style={{
                    borderColor: !isGrowth ? accentColor : undefined,
                    color: !isGrowth ? accentColor : undefined,
                  }}
                >
                  Get started
                </Button>
              </Card>
            );
          })}
        </div>
        
        {/* Custom pricing CTA */}
        <div className="mt-16">
          <Card className="bg-secondary/40 border-y p-8 text-center rounded-3xl">
            <h3 className="mb-2 text-2xl font-semibold">
              {t('pricing.custom.title')}
            </h3>
            <p className="mb-6 text-muted-foreground">
              For enterprise needs, custom integrations, or high-volume usage
            </p>
            <Button size="lg">
              {t('pricing.custom.cta')}
            </Button>
          </Card>
        </div>
        
        {/* FAQ-style additional info */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <div>
            <h4 className="mb-3 font-semibold">What's included in all plans?</h4>
            <p className="text-sm text-muted-foreground">
              All plans include unlimited portfolio updates, mobile-responsive design,
              SSL security, and basic customer support. Higher tiers unlock advanced
              features and priority support.
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-semibold">Can I change plans anytime?</h4>
            <p className="text-sm text-muted-foreground">
              Yes! You can upgrade or downgrade your plan at any time. Changes take
              effect immediately, and we'll prorate any payments.
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-semibold">Do you offer refunds?</h4>
            <p className="text-sm text-muted-foreground">
              We offer a 30-day money-back guarantee on all paid plans. If you're not
              satisfied, contact our support team for a full refund.
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-semibold">What payment methods do you accept?</h4>
            <p className="text-sm text-muted-foreground">
              We accept all major credit cards, debit cards, and PayPal. Enterprise
              customers can also pay by invoice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};