'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import DealCard from '@/components/features/DealCard';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';

interface Deal {
  _id: string;
  title: string;
  description: string;
  partnerName: string;
  partnerLogo: string;
  discountDetails: string;
  category: string;
  isLocked: boolean;
  link: string;
  eligibility: string;
}

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const { data } = await api.get('/deals');
        setDeals(data);
      } catch (error) {
        console.error('Failed to fetch deals', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDeals();
  }, []);

  const filteredDeals = deals.filter((deal) => {
    const matchesSearch = 
      deal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.partnerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filter === 'All' || deal.category === filter;

    return matchesSearch && matchesFilter;
  });

  const categories = ['All', ...Array.from(new Set(deals.map((d) => d.category)))];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Explore Deals</h1>
          <p className="text-gray-500 mt-1">Find the best software deals for your startup.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search deals..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="relative">
             <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
             <select
               value={filter}
               onChange={(e) => setFilter(e.target.value)}
               className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none bg-white w-full sm:w-auto"
             >
               {categories.map((cat) => (
                 <option key={cat} value={cat}>{cat}</option>
               ))}
             </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white h-80 rounded-2xl shadow-sm animate-pulse border border-gray-100 p-6">
               <div className="flex space-x-4 mb-4">
                  <div className="h-12 w-12 bg-gray-200 rounded-lg"></div>
                  <div className="flex-1 space-y-2">
                     <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                     <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                  </div>
               </div>
               <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
               <div className="space-y-2 mb-8">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
               </div>
               <div className="h-10 bg-gray-200 rounded-xl mt-auto"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDeals.length > 0 ? (
            filteredDeals.map((deal) => (
              <DealCard key={deal._id} deal={deal} />
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-500">
              No deals found matching your criteria.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
