import { useState } from 'react';
import HeroSection from '../components/sections/HeroSection';
import CategoriesSection from '../components/sections/CategoriesSection';
import CatalogSection from '../components/sections/CatalogSection';
import PromoBanner from '../components/sections/PromoBanner';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import NewsletterSection from '../components/sections/NewsletterSection';
import Footer from '../components/sections/Footer';

export default function HomePage({ onNavigate, onSelectProduct }) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleResetFilters = () => {
    setSelectedCategory('');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-surface-white text-espresso-dark">
      <HeroSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currentPage="home"
        onNavigate={onNavigate}
      />

      <main>
        <CategoriesSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <div id="catalog">
          <CatalogSection
            id="special-coffee"
            title="Our Special Coffee"
            type="coffee"
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onResetFilters={handleResetFilters}
            onSelectProduct={onSelectProduct}
          />

          <CatalogSection
            id="special-dessert"
            title="Our Special Dessert"
            type="dessert"
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onResetFilters={handleResetFilters}
            onSelectProduct={onSelectProduct}
          />
        </div>

        <PromoBanner />
        <TestimonialsSection />
        <NewsletterSection />
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
