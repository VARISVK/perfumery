'use client';
import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ProductCard } from '@/components/ProductCard';
import { saveCatalog, useCatalog } from '@/lib/catalog';
import { AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const perfumes = useCatalog() ?? [];
  const [searchQuery, setSearchQuery] = useState('');

  // Keys come from the position in the full catalog so that a card's state
  // never moves to a different perfume while searching.
  const cards = perfumes.map((perfume, index) => ({ perfume, key: `${index}-${perfume.name}` }));

  const filteredCards = cards.filter(({ perfume: p }) => {
    const hasImage = p.bottleImage && p.bottleImage.trim() !== '';
    if (!hasImage) return false;

    if (!searchQuery) return true;

    const query = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(query) || (p.brand && p.brand.toLowerCase().includes(query))
    );
  });

  return (
    <main className="min-h-screen bg-white">
      <Navbar onImport={saveCatalog} onSearch={setSearchQuery} />
      <Hero />

      <div className="container py-12">
        <div className="flex items-center justify-between mb-8 pb-4">
          <h2 className="text-2xl font-bold text-black">New Arrivals</h2>
          <button className="text-sm font-medium text-black underline decoration-1 underline-offset-4 hover:opacity-70">
            View all
          </button>
        </div>

        {perfumes.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <p className="text-gray-500 mb-4">No perfumes loaded yet.</p>
            <p className="text-sm text-[#d4af37]">
              Use the Settings icon to import your Excel sheet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-6 gap-4">
            <AnimatePresence>
              {filteredCards.map(({ perfume, key }) => (
                <ProductCard
                  key={key}
                  perfume={perfume}
                  onViewDetails={(p) => router.push(`/product/${encodeURIComponent(p.name)}`)}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </main>
  );
}
