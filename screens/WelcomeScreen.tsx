import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { CostcoLogo } from '../components/CostcoLogo';
import { HeaderPill } from '../components/HeaderPill';
import { Check } from 'lucide-react';

interface WelcomeScreenProps {
  onNext: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNext }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <HeaderPill />
      <div className="mb-8">
        <CostcoLogo />
      </div>
      
      <Card>
        <h1 className="text-2xl md:text-3xl font-extrabold text-center text-gray-900 mb-4 leading-tight">
          Costco Product Reviewer – Early Access
        </h1>
        
        <p className="text-gray-600 text-center mb-8 text-sm md:text-base">
          You've been selected for an exclusive bonus program to test Costco products and earn rewards.
        </p>

        {/* Gift Card Visual */}
        <div className="bg-gray-50 rounded-xl p-4 mb-6 shadow-inner flex justify-center">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-sm aspect-[1.6/1] relative overflow-hidden border border-gray-100 p-6 flex flex-col justify-between">
                <div className="text-right">
                    <span className="text-4xl font-bold text-black tracking-tighter">$750</span>
                </div>
                <div className="flex justify-center items-center flex-grow">
                    <CostcoLogo />
                </div>
                <div className="flex items-center gap-1.5 text-blue-500">
                     <div className="bg-blue-500 rounded-full p-0.5">
                        <Check size={10} className="text-white" strokeWidth={4} />
                     </div>
                     <span className="text-xs font-semibold text-black">Verified by TikTok</span>
                </div>
            </div>
        </div>

        <p className="text-center text-gray-500 text-sm mb-6 px-4">
            Join thousands of shoppers who are earning rewards for testing premium Costco products.
        </p>

        <Button onClick={onNext}>
          Get Started
        </Button>
      </Card>
    </div>
  );
};