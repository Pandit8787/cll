import { Lock, Unlock, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface Deal {
  _id: string;
  title: string;
  description: string;
  partnerName: string;
  partnerLogo: string;
  discountDetails: string;
  category: string;
  isLocked: boolean;
}

interface DealCardProps {
  deal: Deal;
}

export default function DealCard({ deal }: DealCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full"
    >
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-3">
             {/* Using a placeholder for logo if actual image fails or just use img tag */}
             <div className="h-12 w-12 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-100 p-2">
                 <img src={deal.partnerLogo} alt={deal.partnerName} className="max-h-full max-w-full object-contain" />
             </div>
             <div>
                <h3 className="font-bold text-gray-900 text-lg leading-tight">{deal.partnerName}</h3>
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{deal.category}</span>
             </div>
          </div>
          {deal.isLocked ? (
             <div className="bg-amber-50 text-amber-600 p-2 rounded-full">
               <Lock className="h-4 w-4" />
             </div>
          ) : (
            <div className="bg-green-50 text-green-600 p-2 rounded-full">
               <Unlock className="h-4 w-4" />
             </div>
          )}
        </div>

        <h4 className="font-bold text-xl text-gray-900 mb-2">{deal.title}</h4>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">{deal.description}</p>
        
        <div className="mt-auto pt-4 border-t border-gray-100">
           <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-semibold text-indigo-600">{deal.discountDetails}</span>
           </div>
           
           <Link href={`/deals/${deal._id}`} className="block w-full">
             <button className="w-full py-2.5 px-4 rounded-xl bg-gray-900 text-white font-medium text-sm hover:bg-gray-800 transition-colors flex items-center justify-center">
                View Details
             </button>
           </Link>
        </div>
      </div>
    </motion.div>
  );
}
