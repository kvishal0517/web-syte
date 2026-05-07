import React from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { useLocale } from '@/lib/locale-context';
import { BrandMark } from '@/components/BrandMark';
import { LocaleSwitcher } from '@/components/LocalePicker';
import { ThemePicker } from '@/components/ThemePicker';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Home,
  Search,
  Grid3X3,
  DollarSign,
  Shield,
  LayoutDashboard,
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'nav.home', icon: Home },
  { path: '/explore', label: 'nav.explore', icon: Search },
  { path: '/categories', label: 'nav.categories', icon: Grid3X3 },
  { path: '/pricing', label: 'nav.pricing', icon: DollarSign },
  { path: '/security', label: 'nav.security', icon: Shield },
  { path: '/dashboard', label: 'nav.dashboard', icon: LayoutDashboard },
];

export const Layout: React.FC = () => {
  const { t } = useLocale();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 transition-all duration-300">
        <div className="container flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <BrandMark size="md" className="hover:scale-105 transition-transform" />
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-muted/50 p-1 rounded-2xl border border-border/50">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      cn(
                        'group flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200',
                        isActive 
                          ? 'bg-background text-primary shadow-sm' 
                          : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
                      )
                    }
                  >
                    <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                    {t(item.label)}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-3 pr-3 border-r border-border/50">
              <ThemePicker />
              <LocaleSwitcher />
            </div>
            <Button className="rounded-xl px-6 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all active:scale-95">
              {t('nav.getStarted')}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="lg:hidden border-t bg-background/50 backdrop-blur-sm">
          <div className="container">
            <div className="flex gap-2 overflow-x-auto py-3 scrollbar-hide no-scrollbar">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all whitespace-nowrap border-2',
                        isActive 
                          ? 'bg-primary/10 border-primary text-primary' 
                          : 'bg-muted/50 border-transparent text-muted-foreground hover:border-border'
                      )
                    }
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {t(item.label).toUpperCase()}
                  </NavLink>
                );
              })}
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t py-16 mt-24 bg-muted/30">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 mb-12">
            <div className="lg:col-span-2">
              <BrandMark size="md" className="mb-6" />
              <p className="text-muted-foreground max-w-sm leading-relaxed">
                nHänce is the premier portfolio platform for professionals who want to showcase their expertise and connect with the world.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Product</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><Link to="/explore" className="hover:text-primary transition-colors">Explore</Link></li>
                <li><Link to="/categories" className="hover:text-primary transition-colors">Categories</Link></li>
                <li><Link to="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><Link to="/security" className="hover:text-primary transition-colors">Security</Link></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-12 border-t border-border/50 text-sm text-muted-foreground">
            <p>© 2024 nHänce. All rights reserved.</p>
            <div className="flex gap-8">
              <ThemePicker />
              <LocaleSwitcher />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

/* Add this CSS to hide scrollbar on mobile nav */
const style = document.createElement('style');
style.textContent = `
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;
document.head.appendChild(style);