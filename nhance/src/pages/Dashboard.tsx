import React, { useEffect, useRef } from 'react';
import { useLocale } from '@/lib/locale-context';
import { useInquiries, useMetrics, useMetricsSummary, usePortfolios } from '@/lib/hooks';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import * as Icons from 'lucide-react';
import * as d3 from 'd3';

// Stat card component
interface StatCardProps {
  icon: keyof typeof Icons;
  label: string;
  value: string | number;
  delta?: string;
  color: string;
  loading?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, delta, color, loading }) => {
  const IconComponent = Icons[icon] as React.ComponentType<any>;
  
  if (loading) {
    return (
      <Card className="p-6">
        <div className="flex items-start justify-between">
          <Skeleton className="h-10 w-10 rounded-lg" />
          <Skeleton className="h-4 w-16" />
        </div>
        <Skeleton className="mt-4 h-8 w-24" />
        <Skeleton className="mt-2 h-4 w-32" />
      </Card>
    );
  }
  
  return (
    <Card className="p-6 rounded-3xl hover:shadow-xl hover:-translate-y-0.5 transition-all">
      <div className="flex items-start justify-between">
        <div
          className={cn('flex h-10 w-10 items-center justify-center rounded-lg')}
          style={{ backgroundColor: `${color}20`, color }}
        >
          <IconComponent className="h-5 w-5" />
        </div>
        {delta && (
          <span className="text-sm font-medium text-mint">
            {delta}
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-2xl font-display font-bold tracking-tight">{value}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </Card>
  );
};

// D3 Chart Component
const VisitsChart: React.FC<{ data: any[] }> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!data || !svgRef.current) return;
    
    const margin = { top: 20, right: 20, bottom: 40, left: 40 };
    const width = 600 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;
    
    // Clear previous chart
    d3.select(svgRef.current).selectAll('*').remove();
    
    const svg = d3.select(svgRef.current)
      .attr('viewBox', `0 0 600 300`)
      .attr('preserveAspectRatio', 'xMidYMid meet');
    
    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);
    
    // Create gradient
    const gradient = svg.append('defs')
      .append('linearGradient')
      .attr('id', 'bar-gradient')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');
    
    gradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#A855F7');
    
    gradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#1A73E8');
    
    // Scales
    const x = d3.scaleBand()
      .range([0, width])
      .domain(data.map(d => d.day))
      .padding(0.3);
    
    const y = d3.scaleLinear()
      .range([height, 0])
      .domain([0, d3.max(data, d => d.visits) as number * 1.1]);
    
    // Axes
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x))
      .attr('class', 'text-muted-foreground')
      .style('font-size', '12px');
    
    g.append('g')
      .call(d3.axisLeft(y).ticks(5))
      .attr('class', 'text-muted-foreground')
      .style('font-size', '12px');
    
    // Bars
    const bars = g.selectAll('.bar')
      .data(data)
      .enter().append('rect')
      .attr('class', 'bar')
      .attr('x', d => x(d.day) as number)
      .attr('width', x.bandwidth())
      .attr('y', height)
      .attr('height', 0)
      .attr('fill', 'url(#bar-gradient)')
      .attr('rx', 4)
      .style('cursor', 'pointer');
    
    // Animate bars
    bars.transition()
      .duration(800)
      .delay((_, i) => i * 100)
      .attr('y', d => y(d.visits))
      .attr('height', d => height - y(d.visits));
    
    // Hover effects
    bars.on('mouseenter', function(event, d) {
      d3.select(this)
        .transition()
        .duration(200)
        .style('opacity', 0.85);
      
      // Show tooltip
      if (tooltipRef.current) {
        const rect = (event.target as Element).getBoundingClientRect();
        const tooltip = tooltipRef.current;
        tooltip.style.display = 'block';
        tooltip.style.left = `${rect.left + rect.width / 2}px`;
        tooltip.style.top = `${rect.top - 10}px`;
        tooltip.innerHTML = `
          <div class="font-semibold">${d.label}</div>
          <div>Visits: ${d.visits}</div>
          <div>Leads: ${d.leads}</div>
        `;
      }
    })
    .on('mouseleave', function() {
      d3.select(this)
        .transition()
        .duration(200)
        .style('opacity', 1);
      
      if (tooltipRef.current) {
        tooltipRef.current.style.display = 'none';
      }
    });
  }, [data]);
  
  return (
    <div className="relative">
      <svg ref={svgRef} className="w-full" />
      <div
        ref={tooltipRef}
        className="absolute z-10 hidden rounded-lg bg-foreground px-3 py-2 text-sm text-background shadow-lg -translate-x-1/2 -translate-y-full"
      />
    </div>
  );
};

export const Dashboard: React.FC = () => {
  const { t } = useLocale();
  const { data: inquiries, isLoading: inquiriesLoading } = useInquiries();
  const { data: metrics, isLoading: metricsLoading } = useMetrics();
  const { data: summary, isLoading: summaryLoading } = useMetricsSummary();
  const { data: portfolios, isLoading: portfoliosLoading } = usePortfolios();
  
  const recentInquiries = inquiries?.slice(0, 5) || [];
  const activePortfolios = portfolios?.filter(p => p.status === 'Active').slice(0, 6) || [];
  
  const statusColors = {
    New: 'var(--coral)',
    Replied: 'var(--primary)',
    Closed: 'var(--mint)',
    Active: 'var(--mint)',
    Pending: 'var(--amber)',
    Draft: 'var(--muted-foreground)',
  };
  
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl md:text-5xl font-bold tracking-tight">{t('nav.dashboard')}</h1>
          <p className="text-muted-foreground">
            Monitor your portfolio performance and manage inquiries
          </p>
        </div>
        
        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon="Users"
            label={t('dashboard.visitors')}
            value={summary?.totalVisits || 0}
            delta="+12%"
            color="var(--primary)"
            loading={summaryLoading}
          />
          <StatCard
            icon="UserPlus"
            label={t('dashboard.leads')}
            value={summary?.totalLeads || 0}
            delta="+8%"
            color="var(--violet)"
            loading={summaryLoading}
          />
          <StatCard
            icon="MessageSquare"
            label={t('dashboard.inquiries')}
            value={summary?.newInquiries || 0}
            color="var(--coral)"
            loading={summaryLoading}
          />
          <StatCard
            icon="Star"
            label={t('dashboard.rating')}
            value={summary?.avgRating || 0}
            color="var(--amber)"
            loading={summaryLoading}
          />
        </div>
        
        {/* Chart */}
        <Card className="mb-8 p-6 rounded-3xl">
          <h2 className="mb-6 text-xl font-semibold">{t('dashboard.chart.title')}</h2>
          {metricsLoading ? (
            <Skeleton className="h-[300px] w-full" />
          ) : (
            <VisitsChart data={metrics || []} />
          )}
        </Card>
        
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Recent Inquiries */}
          <Card className="p-6 rounded-3xl">
            <h2 className="mb-6 text-xl font-semibold">{t('dashboard.inquiries.recent')}</h2>
            <div className="space-y-4">
              {inquiriesLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <Skeleton className="h-6 w-16" />
                    <div className="flex-1">
                      <Skeleton className="mb-1 h-5 w-32" />
                      <Skeleton className="mb-1 h-4 w-24" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                  </div>
                ))
              ) : recentInquiries.length === 0 ? (
                <p className="text-center text-muted-foreground">
                  No inquiries yet
                </p>
              ) : (
                recentInquiries.map((inquiry) => (
                  <div key={inquiry.id} className="flex items-start gap-4">
                    <Badge
                      variant="outline"
                      style={{
                        borderColor: statusColors[inquiry.status],
                        color: statusColors[inquiry.status],
                      }}
                    >
                      {t(`dashboard.status.${inquiry.status.toLowerCase()}`)}
                    </Badge>
                    <div className="flex-1">
                      <p className="font-medium">{inquiry.customerName}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(inquiry.receivedDate).toLocaleDateString()}
                      </p>
                      <p className="mt-1 line-clamp-1 text-sm">
                        {inquiry.message}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
          
          {/* Active Portfolios */}
          <Card className="p-6 rounded-3xl">
            <h2 className="mb-6 text-xl font-semibold">{t('dashboard.portfolios.active')}</h2>
            <div className="space-y-4">
              {portfoliosLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <Skeleton className="h-10 w-10 rounded-lg" />
                    <div className="flex-1">
                      <Skeleton className="mb-1 h-5 w-32" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                    <Skeleton className="h-5 w-12" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                ))
              ) : activePortfolios.length === 0 ? (
                <p className="text-center text-muted-foreground">
                  No active portfolios
                </p>
              ) : (
                activePortfolios.map((portfolio) => (
                  <div key={portfolio.id} className="flex items-center gap-4">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-white"
                      style={{ backgroundColor: portfolio.accentColor }}
                    >
                      {portfolio.owner.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{portfolio.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {portfolio.owner} · {portfolio.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Icons.Star className="h-4 w-4 fill-current text-amber" />
                      <span className="font-mono">{portfolio.rating}</span>
                    </div>
                    <Badge
                      variant="outline"
                      style={{
                        borderColor: statusColors[portfolio.status],
                        color: statusColors[portfolio.status],
                      }}
                    >
                      {t(`dashboard.status.${portfolio.status.toLowerCase()}`)}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};