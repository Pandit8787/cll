'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Lock, CheckCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';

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

export default function DealDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    const fetchDeal = async () => {
      try {
        const { data } = await api.get(`/deals/${id}`);
        setDeal(data);
      } catch (error) {
        console.error('Failed to fetch deal', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchDeal();
    }
  }, [id]);

  const handleClaim = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    setClaiming(true);
    setMessage(null);

    try {
      await api.post('/claims', { dealId: deal?._id });
      setMessage({ type: 'success', text: 'Deal claimed successfully! Check your dashboard.' });
      setTimeout(() => router.push('/dashboard'), 2000);
    } catch (error: any) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to claim deal' });
    } finally {
      setClaiming(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!deal) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-gray-500">
        <h2 className="text-2xl font-bold mb-4">Deal not found</h2>
        <Link href="/deals" className="text-indigo-600 hover:underline">Back to Deals</Link>
      </div>
    );
  }

  const isLocked = deal.isLocked && (!user || !user.isVerified);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/deals" className="inline-flex items-center text-gray-500 hover:text-indigo-600 mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Deals
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-indigo-900 p-8 sm:p-12 text-white relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
             <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className="h-24 w-24 bg-white rounded-2xl p-4 flex items-center justify-center shadow-lg">
                   <img src={deal.partnerLogo} alt={deal.partnerName} className="max-h-full max-w-full object-contain" />
                </div>
                <div>
                   <h1 className="text-3xl font-bold mb-2">{deal.title}</h1>
                   <div className="flex items-center space-x-3 text-indigo-200">
                      <span className="font-medium">{deal.partnerName}</span>
                      <span>•</span>
                      <span className="bg-indigo-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">{deal.category}</span>
                   </div>
                </div>
             </div>
          </div>

          <div className="p-8 sm:p-12 grid grid-cols-1 md:grid-cols-3 gap-12">
             <div className="md:col-span-2 space-y-8">
                <div>
                   <h3 className="text-lg font-bold text-gray-900 mb-3">About the Deal</h3>
                   <p className="text-gray-600 leading-relaxed">{deal.description}</p>
                </div>
                
                <div>
                   <h3 className="text-lg font-bold text-gray-900 mb-3">Eligibility</h3>
                   <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <p className="text-gray-600 text-sm flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                        {deal.eligibility}
                      </p>
                   </div>
                </div>

                <div>
                   <h3 className="text-lg font-bold text-gray-900 mb-3">Discount Details</h3>
                   <p className="text-2xl font-bold text-indigo-600">{deal.discountDetails}</p>
                </div>
             </div>

             <div className="md:col-span-1">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 sticky top-24">
                   <h3 className="font-bold text-gray-900 mb-6">Claim this Deal</h3>
                   
                   {message && (
                      <div className={`p-4 rounded-xl mb-6 text-sm ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                         {message.text}
                      </div>
                   )}

                   {isLocked ? (
                      <div className="text-center p-6 bg-amber-50 rounded-xl border border-amber-100 mb-4">
                         <Lock className="h-8 w-8 text-amber-500 mx-auto mb-3" />
                         <h4 className="font-bold text-amber-800 mb-2">Access Restricted</h4>
                         <p className="text-sm text-amber-700 mb-4">
                            {!user ? 'Log in to view access requirements.' : 'Verification required to claim this deal.'}
                         </p>
                         {!user && (
                            <Link href="/login">
                               <button className="w-full py-2 px-4 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors">
                                  Log In
                               </button>
                            </Link>
                         )}
                      </div>
                   ) : (
                      <button
                        onClick={handleClaim}
                        disabled={claiming}
                        className="w-full py-4 px-6 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                      >
                         {claiming ? 'Processing...' : 'Claim Deal'}
                      </button>
                   )}

                   <div className="mt-6 pt-6 border-t border-gray-200">
                      <a href={deal.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center text-gray-500 hover:text-indigo-600 text-sm transition-colors">
                         Visit Partner Website <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                   </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
