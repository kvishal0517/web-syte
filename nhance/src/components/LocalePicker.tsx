import React, { useState, useEffect } from 'react';
import { useLocale } from '@/lib/locale-context';
import { regions, languages } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BrandMark } from './BrandMark';
import { cn } from '@/lib/utils';
import { Check, ChevronRight, Globe, MapPin, Languages } from 'lucide-react';

const STORAGE_KEY = 'nhance.locale.v1';

export const LocalePicker: React.FC = () => {
  const { setLocale } = useLocale();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRegion, setSelectedRegion] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('');
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Check if locale is already set
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const handleRegionSelect = (regionCode: string) => {
    setSelectedRegion(regionCode);
    setStep(2);
  };

  const handleLanguageSelect = (languageCode: string) => {
    setSelectedLanguage(languageCode);
  };

  const handleContinue = () => {
    if (selectedRegion && selectedLanguage) {
      setLocale(selectedRegion, selectedLanguage);
      setShow(false);
    }
  };

  const handleBack = () => {
    setStep(1);
    setSelectedLanguage('');
  };

  const selectedRegionData = regions[selectedRegion];
  const recommendedLanguages = selectedRegionData?.languages || [];
  const otherLanguages = Object.keys(languages).filter(
    (lang) => !recommendedLanguages.includes(lang)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/40 backdrop-blur-md animate-in fade-in duration-500" />
      
      {/* Background mesh */}
      <div className="absolute inset-0 bg-mesh opacity-30 animate-in zoom-in-125 duration-1000" />

      {/* Modal */}
      <div className="relative w-full max-w-5xl animate-in zoom-in-95 slide-in-from-bottom-4 duration-500">
        <Card className="overflow-hidden border-2 shadow-2xl rounded-[2.5rem]">
          <div className="grid lg:grid-cols-5 min-h-[600px]">
            {/* Sidebar / Info */}
            <div className="lg:col-span-2 bg-muted/50 p-8 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border/50">
              <div>
                <BrandMark size="lg" className="mb-12" />
                <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight">
                  Welcome to <span className="text-gradient-brand italic font-display">nHänce</span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Join a global community of professionals. Select your region to get localized pricing and services.
                </p>
              </div>

              <div className="mt-12 space-y-6">
                <div className="flex items-center gap-4 text-sm font-medium">
                  <div className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full transition-colors",
                    step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted-foreground/10 text-muted-foreground"
                  )}>
                    {step > 1 ? <Check className="h-5 w-5" /> : "1"}
                  </div>
                  <div className="flex flex-col">
                    <span>Region</span>
                    <span className="text-xs text-muted-foreground font-normal">Choose your country</span>
                  </div>
                </div>
                <div className="h-8 w-px bg-border ml-5" />
                <div className="flex items-center gap-4 text-sm font-medium">
                  <div className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full transition-colors",
                    step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted-foreground/10 text-muted-foreground"
                  )}>
                    2
                  </div>
                  <div className="flex flex-col">
                    <span>Language</span>
                    <span className="text-xs text-muted-foreground font-normal">Pick your preference</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-3 p-8 lg:p-12 flex flex-col">
              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {step === 1 && (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className="flex items-center gap-2 mb-8">
                      <MapPin className="h-5 w-5 text-primary" />
                      <h2 className="text-2xl font-bold">Select your region</h2>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {Object.entries(regions).map(([code, region]) => (
                        <button
                          key={code}
                          onClick={() => handleRegionSelect(code)}
                          className={cn(
                            'group relative rounded-2xl border-2 p-5 text-left transition-all hover:shadow-xl hover:-translate-y-1',
                            selectedRegion === code
                              ? 'border-primary bg-primary/5 ring-1 ring-primary'
                              : 'border-border bg-card hover:border-primary/50'
                          )}
                        >
                          <div className="mb-4 flex items-center justify-between">
                            <span className="text-4xl grayscale-[0.2] group-hover:grayscale-0 transition-all">{region.flag}</span>
                            {selectedRegion === code && (
                              <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                                <Check className="h-3.5 w-3.5 text-primary-foreground" />
                              </div>
                            )}
                          </div>
                          <div className="font-bold text-lg mb-1">{region.name}</div>
                          <div className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                            <span className="text-primary/70">{region.currencySymbol}</span>
                            {region.currency}
                            <span className="text-[10px] opacity-60 ml-auto">{region.taxLabel}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && selectedRegionData && (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className="flex items-center gap-2 mb-8">
                      <Languages className="h-5 w-5 text-primary" />
                      <h2 className="text-2xl font-bold">Choose your language</h2>
                    </div>
                    
                    {/* Recommended languages */}
                    {recommendedLanguages.length > 0 && (
                      <div className="mb-10">
                        <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                          <span className="h-px w-4 bg-muted-foreground/30" />
                          Recommended for {selectedRegionData.name}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {recommendedLanguages.map((langCode) => {
                            const lang = languages[langCode];
                            return (
                              <button
                                key={langCode}
                                onClick={() => handleLanguageSelect(langCode)}
                                className={cn(
                                  'group relative flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all hover:shadow-lg',
                                  selectedLanguage === langCode
                                    ? 'border-primary bg-primary/5 ring-1 ring-primary'
                                    : 'border-border bg-card hover:border-primary/30'
                                )}
                              >
                                <div className={cn(
                                  "flex h-10 w-10 items-center justify-center rounded-xl text-lg transition-colors",
                                  selectedLanguage === langCode ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                                )}>
                                  {langCode.toUpperCase()}
                                </div>
                                <div className="flex-1">
                                  <div className="font-bold">{lang.nativeName}</div>
                                  <div className="text-sm text-muted-foreground">{lang.name}</div>
                                </div>
                                {selectedLanguage === langCode && (
                                  <Check className="h-5 w-5 text-primary" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Other languages */}
                    <div>
                      <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                        <span className="h-px w-4 bg-muted-foreground/30" />
                        Other languages
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {otherLanguages.map((langCode) => {
                          const lang = languages[langCode];
                          return (
                            <button
                              key={langCode}
                              onClick={() => handleLanguageSelect(langCode)}
                              className={cn(
                                'group relative flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all hover:shadow-lg',
                                selectedLanguage === langCode
                                  ? 'border-primary bg-primary/5 ring-1 ring-primary'
                                  : 'border-border bg-card hover:border-primary/30'
                              )}
                            >
                                <div className={cn(
                                  "flex h-10 w-10 items-center justify-center rounded-xl text-lg transition-colors",
                                  selectedLanguage === langCode ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                                )}>
                                  {langCode.toUpperCase()}
                                </div>
                                <div className="flex-1">
                                  <div className="font-bold">{lang.nativeName}</div>
                                  <div className="text-sm text-muted-foreground">{lang.name}</div>
                                </div>
                                {selectedLanguage === langCode && (
                                  <Check className="h-5 w-5 text-primary" />
                                )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="mt-8 pt-8 border-t flex items-center justify-between">
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  disabled={step === 1}
                  className="rounded-xl px-6"
                >
                  {step === 2 ? 'Back to Regions' : ''}
                </Button>
                <Button
                  onClick={step === 1 ? () => {} : handleContinue}
                  disabled={
                    (step === 1 && !selectedRegion) ||
                    (step === 2 && !selectedLanguage)
                  }
                  size="lg"
                  className="rounded-xl px-8 gap-2 group"
                >
                  {step === 1 ? 'Select Region' : 'Continue'}
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: var(--border);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: var(--muted-foreground);
        }
      `}</style>
    </div>
  );
};

export const LocaleSwitcher: React.FC = () => {
  const { region, language, resetLocale } = useLocale();
  const currentRegion = regions[region];
  const currentLanguage = languages[language];

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={resetLocale}
      className="h-10 gap-2.5 rounded-xl border-2 px-3 hover:bg-muted transition-all active:scale-95"
    >
      <div className="flex items-center gap-1.5 border-r pr-2 border-border">
        <span className="text-lg leading-none">{currentRegion.flag}</span>
        <span className="text-xs font-bold tracking-tight uppercase">{region}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <Globe className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="text-sm font-medium">{currentLanguage.nativeName}</span>
      </div>
    </Button>
  );
};