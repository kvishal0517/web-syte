
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LocaleProvider } from '@/lib/locale-context';
import { LocalePicker } from '@/components/LocalePicker';
import { Layout } from '@/pages/_layout';
import { Home } from '@/pages/Home';
import { Explore } from '@/pages/Explore';
import { Categories } from '@/pages/Categories';
import { Pricing } from '@/pages/Pricing';
import { Security } from '@/pages/Security';
import { Dashboard } from '@/pages/Dashboard';
import { PortfolioDetail } from '@/pages/PortfolioDetail';
import ScrollToTop from '@/components/ScrollToTop';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LocaleProvider>
        <LocalePicker />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="explore" element={<Explore />} />
              <Route path="portfolio/:id" element={<PortfolioDetail />} />
              <Route path="categories" element={<Categories />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="security" element={<Security />} />
              <Route path="dashboard" element={<Dashboard />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LocaleProvider>
    </QueryClientProvider>
  );
}

export default App;