import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { HeaderPill } from '../components/HeaderPill';
import { CheckCircle2, Mail, Sparkles, Gift } from 'lucide-react';

interface HowToScreenProps {
  onNext: () => void;
}

export const HowToScreen: React.FC<HowToScreenProps> = ({ onNext }) => {
  const steps = [
    {
      icon: <CheckCircle2 className="w-8 h-8 text-white" />,
      title: "Complete this survey",
      text: "Answer a few quick questions about your shopping preferences",
    },
    {
      icon: <Mail className="w-8 h-8 text-white" />,
      title: "Confirm your email",
      text: "We'll send you exclusive access details and product information",
    },
    {
      icon: <Sparkles className="w-8 h-8 text-white" />,
      title: "Choose your favorite Costco items",
      text: "Select from premium products, groceries, electronics, and more",
    },
    {
      icon: <Gift className="w-8 h-8 text-white" />,
      title: "Receive your $750 reward",
      text: "Get your gift card after completing your honest product reviews",
    },
  ];

  const handleGetStarted = () => {
    window.location.href = "https://trkio.org/aff_c?offer_id=941&aff_id=29930";
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <HeaderPill />
      
      <Card>
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
          How to Qualify
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Follow these simple steps to earn your $750 Costco reward
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#E31837] rounded-full flex items-center justify-center mb-4 shadow-lg">
                {step.icon}
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
            <Button onClick={handleGetStarted}>
            Get Started
            </Button>
             <Button variant="primary" onClick={onNext}>
            Next
            </Button>
        </div>
      </Card>
    </div>
  );
};