'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface Claim {
  _id: string;
  deal: {
    _id: string;
    title: string;
    partnerName: string;
    partnerLogo: string;
    discountDetails: string;
  };
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }

    const fetchClaims = async () => {
      if (user) {
        try {
          const { data } = await api.get('/claims');
          setClaims(data);
        } catch (error) {
          console.error('Failed to fetch claims', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchClaims();
  }, [user, authLoading, router]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage your account and view your claimed deals.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-16 w-16 rounded-full bg-indigo-100 flex items-center justify-center text-2xl font-bold text-indigo-600">
                {user?.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
                <p className="text-sm text-gray-500">{user?.email}</p>
                {user?.startupName && (
                  <p className="text-sm text-indigo-600 font-medium mt-1">{user.startupName}</p>
                )}
              </div>
            </div>
            
            <div className="border-t border-gray-100 pt-6">
               <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Account Status</span>
                  {user?.isVerified ? (
                     <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Verified</span>
                  ) : (
                     <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">Unverified</span>
                  )}
               </div>
               <div className="flex justify-between items-center">
                  <span className="text-gray-600">Member Since</span>
                  <span className="text-gray-900 font-medium">{new Date().toLocaleDateString()}</span>
               </div>
            </div>
          </motion.div>

          {/* Claims List */}
          <div className="lg:col-span-2">
             <h2 className="text-xl font-bold text-gray-900 mb-6">My Claims</h2>
             
             {claims.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                   <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Clock className="h-8 w-8 text-gray-400" />
                   </div>
                   <h3 className="text-lg font-medium text-gray-900 mb-2">No deals claimed yet</h3>
                   <p className="text-gray-500 mb-6">Start exploring deals to save money on your favorite tools.</p>
                   <button 
                      onClick={() => router.push('/deals')}
                      className="px-6 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors"
                   >
                      Browse Deals
                   </button>
                </div>
             ) : (
                <div className="space-y-4">
                   {claims.map((claim, index) => (
                      <motion.div
                         key={claim._id}
                         initial={{ opacity: 0, x: -20 }}
                         animate={{ opacity: 1, x: 0 }}
                         transition={{ delay: index * 0.1 }}
                         className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                      >
                         <div className="flex items-center space-x-4">
                            <div className="h-12 w-12 bg-gray-50 rounded-lg border border-gray-100 p-2 flex items-center justify-center">
                               <img src={claim.deal.partnerLogo} alt={claim.deal.partnerName} className="max-h-full max-w-full object-contain" />
                            </div>
                            <div>
                               <h3 className="font-bold text-gray-900">{claim.deal.title}</h3>
                               <p className="text-sm text-gray-500">{claim.deal.discountDetails}</p>
                            </div>
                         </div>
                         
                         <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
                            <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center
                               ${claim.status === 'approved' ? 'bg-green-100 text-green-700' : 
                                 claim.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                               {claim.status === 'approved' && <CheckCircle className="h-3 w-3 mr-1" />}
                               {claim.status === 'pending' && <Clock className="h-3 w-3 mr-1" />}
                               {claim.status === 'rejected' && <AlertCircle className="h-3 w-3 mr-1" />}
                               {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                            </div>
                            <span className="text-xs text-gray-400">
                               {new Date(claim.createdAt).toLocaleDateString()}
                            </span>
                         </div>
                      </motion.div>
                   ))}
                </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
