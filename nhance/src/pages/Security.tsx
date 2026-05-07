import React from 'react';
import { useLocale } from '@/lib/locale-context';
import { Card } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import * as Icons from 'lucide-react';

interface SecurityPillar {
  icon: keyof typeof Icons;
  titleKey: string;
  description: string;
  color: string;
}

const securityPillars: SecurityPillar[] = [
  {
    icon: 'Lock',
    titleKey: 'security.encryption',
    description: 'All data is encrypted at rest and in transit using industry-standard AES-256 encryption.',
    color: 'text-primary',
  },
  {
    icon: 'Shield',
    titleKey: 'security.compliance',
    description: 'We maintain SOC2 Type II certification and undergo regular third-party security audits.',
    color: 'text-violet',
  },
  {
    icon: 'Database',
    titleKey: 'security.backup',
    description: 'Your data is automatically backed up every hour with point-in-time recovery available.',
    color: 'text-mint',
  },
  {
    icon: 'Activity',
    titleKey: 'security.monitoring',
    description: 'Our security team monitors for threats around the clock to keep your data safe.',
    color: 'text-coral',
  },
  {
    icon: 'UserCheck',
    titleKey: 'security.access',
    description: 'Granular access controls ensure only authorized users can view or modify your data.',
    color: 'text-amber',
  },
  {
    icon: 'FileCheck',
    titleKey: 'security.audit',
    description: 'We conduct quarterly security audits and penetration testing to identify vulnerabilities.',
    color: 'text-primary',
  },
  {
    icon: 'Globe',
    titleKey: 'security.gdpr',
    description: 'Fully compliant with GDPR, CCPA, and other data protection regulations worldwide.',
    color: 'text-violet',
  },
  {
    icon: 'Users',
    titleKey: 'security.support',
    description: 'Our dedicated security team is available 24/7 to address any concerns or incidents.',
    color: 'text-mint',
  },
];

const complianceBadges = [
  { name: 'SOC2 Type II', icon: 'Award' },
  { name: 'ISO 27001', icon: 'Shield' },
  { name: 'GDPR', icon: 'FileCheck' },
  { name: 'HIPAA', icon: 'Heart' },
  { name: 'PCI DSS', icon: 'CreditCard' },
  { name: 'CCPA', icon: 'Globe' },
];

export const Security: React.FC = () => {
  const { t } = useLocale();
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-muted/30 py-16">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Icons.Shield className="h-8 w-8 text-primary" />
            </div>
            <h1 className="mb-4 text-3xl font-bold md:text-4xl">
              {t('security.title')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t('security.subtitle')}
            </p>
          </div>
        </div>
      </section>
      
      {/* Security Pillars */}
      <section className="py-16">
        <div className="container">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {securityPillars.map((pillar) => {
              const IconComponent = Icons[pillar.icon] as React.ComponentType<any>;
              return (
                <Card key={pillar.titleKey} className="p-6">
                  <IconComponent className={cn('mb-4 h-8 w-8', pillar.color)} />
                  <h3 className="mb-2 font-semibold">
                    {t(pillar.titleKey)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {pillar.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* Compliance Badges */}
      <section className="border-y bg-muted/30 py-16">
        <div className="container">
          <h2 className="mb-8 text-center text-2xl font-semibold">
            Compliance & Certifications
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {complianceBadges.map((badge) => {
              const IconComponent = Icons[badge.icon as keyof typeof Icons] as React.ComponentType<any>;
              return (
                <div
                  key={badge.name}
                  className="flex flex-col items-center gap-2 rounded-lg border bg-background p-4 text-center"
                >
                  <IconComponent className="h-6 w-6 text-muted-foreground" />
                  <span className="text-sm font-medium">{badge.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* Our Promise */}
      <section className="py-16">
        <div className="container">
          <Card className="bg-gradient-to-br from-primary/5 via-violet/5 to-coral/5 p-8 md:p-12">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-2xl font-bold md:text-3xl">
                {t('security.promise.title')}
              </h2>
              <p className="mb-8 text-lg text-muted-foreground">
                {t('security.promise.desc')}
              </p>
              
              <div className="grid gap-6 text-left md:grid-cols-3">
                <div>
                  <Icons.CheckCircle className="mb-3 h-6 w-6 text-mint" />
                  <h4 className="mb-2 font-semibold">Transparency</h4>
                  <p className="text-sm text-muted-foreground">
                    We're open about our security practices and will notify you immediately of any incidents.
                  </p>
                </div>
                <div>
                  <Icons.CheckCircle className="mb-3 h-6 w-6 text-mint" />
                  <h4 className="mb-2 font-semibold">Privacy First</h4>
                  <p className="text-sm text-muted-foreground">
                    Your data is yours. We never sell or share your information with third parties.
                  </p>
                </div>
                <div>
                  <Icons.CheckCircle className="mb-3 h-6 w-6 text-mint" />
                  <h4 className="mb-2 font-semibold">Continuous Improvement</h4>
                  <p className="text-sm text-muted-foreground">
                    We constantly update our security measures to stay ahead of emerging threats.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
      
      {/* Security Features List */}
      <section className="py-16">
        <div className="container">
          <h2 className="mb-8 text-center text-2xl font-semibold">
            Additional Security Features
          </h2>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-4">
              {[
                'Two-factor authentication (2FA) for all accounts',
                'IP allowlisting for enterprise customers',
                'Session management and automatic timeouts',
                'Detailed audit logs for all actions',
                'Data residency options in multiple regions',
                'Regular security training for all employees',
                'Bug bounty program with security researchers',
                'Incident response team available 24/7',
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Icons.Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-mint" />
                  <p>{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};