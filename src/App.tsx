import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ExpressCheckoutModal } from './components/ExpressCheckoutModal';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { PolicyPage } from './pages/PolicyPage';
import { AboutPage, CaresPage, ContactPage, JournalPage, RitualPage } from './pages/SecondaryPages';

const MainShell: React.FC = () => {
  const { route, toastMessage } = useStore();

  const renderPage = () => {
    switch (route.name) {
      case 'home':
        return <HomePage />;
      case 'shop':
        return <ShopPage initialConcern={route.concern} />;
      case 'product':
        return <ProductDetailPage key={route.handle} handle={route.handle} />;
      case 'ritual':
        return <RitualPage />;
      case 'cares':
        return <CaresPage />;
      case 'about':
        return <AboutPage />;
      case 'journal':
        return <JournalPage slug={route.slug} />;
      case 'contact':
        return <ContactPage />;
      case 'policy':
        return <PolicyPage key={route.id} id={route.id} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4ED] text-[#292B28]">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <CartDrawer />
      <ExpressCheckoutModal />

      {toastMessage && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 bg-[#244B3A] text-[#F7F4ED] px-4 py-3 rounded-full shadow-xl flex items-center gap-2 text-xs sm:text-sm font-medium border border-[#B69A65]/40">
          <CheckCircle2 className="w-4 h-4 text-[#B69A65]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <MainShell />
    </StoreProvider>
  );
}

export default App;
