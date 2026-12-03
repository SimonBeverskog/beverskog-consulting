import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Index from './pages/Index';
import ServicePage from './pages/ServicePage';
import ServicesPage from './pages/ServicesPage';
import CareerPage from './pages/CareerPage';
import ArticlesPage from './pages/ArticlesPage';
import ArticlePage from './pages/ArticlePage';
import NaturvardPage from './pages/NaturvardPage';
import NotFound from './pages/NotFound';
import CanonicalUrl from './components/CanonicalUrl';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <CanonicalUrl />
        <Routes>
          <Route path='/' element={<Index />} />
          <Route path='/tjanster' element={<ServicesPage />} />
          <Route path='/tjanster/:slug' element={<ServicePage />} />
          <Route path='/karriar' element={<CareerPage />} />
          <Route path='/artiklar' element={<ArticlesPage />} />
          <Route path='/artiklar/:slug' element={<ArticlePage />} />
          <Route path='/naturvard-artskydd-inventeringar' element={<NaturvardPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path='*' element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
