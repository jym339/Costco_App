import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { HeaderPill } from '../components/HeaderPill';
import { Star } from 'lucide-react';

interface TestimonialScreenProps {
  onNext: () => void;
}

const Review: React.FC<{
  initial: string;
  name: string;
  location: string;
  time: string;
  stars: number;
  text: string;
  color: string;
}> = ({ initial, name, location, time, stars, text, color }) => (
  <div className="bg-gray-50 p-4 rounded-xl mb-4">
    <div className="flex items-start gap-3 mb-2">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0 ${color}`}>
        {initial}
      </div>
      <div>
        <div className="flex items-baseline gap-2">
          <h4 className="font-bold text-gray-900 text-sm">{name}</h4>
          <span className="text-gray-400 text-xs">{location}</span>
        </div>
        <div className="flex items-center gap-2">
           <div className="flex">
            {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className={`${i < stars ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
            ))}
           </div>
           <span className="text-xs text-gray-500">{time}</span>
        </div>
      </div>
    </div>
    <p className="text-gray-700 text-sm leading-snug">
      {text}
    </p>
  </div>
);

export const TestimonialScreen: React.FC<TestimonialScreenProps> = ({ onNext }) => {
  const handleStartNow = () => {
    window.location.href = "https://trkio.org/aff_c?offer_id=941&aff_id=29930";
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <HeaderPill />
      
      <Card>
        <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-2 leading-tight">
          Join Thousands of Satisfied Members
        </h1>
        <p className="text-gray-500 text-center mb-6">
          See what our community is saying about their experience
        </p>

        <div className="bg-gray-50 rounded-lg p-4 mb-6 text-center">
             <h3 className="font-bold text-gray-900 mb-1">What Our Members Are Saying</h3>
             <div className="flex justify-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} className="fill-yellow-400 text-yellow-400 w-6 h-6" />
                ))}
             </div>
             <p className="text-sm text-gray-500">4.9/5 from 12,847 reviews</p>
        </div>

        <div className="mb-8">
            <Review
              initial="S"
              color="bg-[#E31837]"
              name="Sarah M."
              location="Los Angeles, CA"
              time="3 hours ago"
              stars={5}
              text="I received my $750 Costco gift card within 48 hours! The groceries were amazing and the process was so simple."
            />
            <Review
              initial="J"
              color="bg-[#E31837]"
              name="James L."
              location="Houston, TX"
              time="4 hours ago"
              stars={5}
              text="Best decision ever! Got to try premium electronics and earned a huge reward. Totally legitimate!"
            />
            <Review
              initial="E"
              color="bg-[#E31837]"
              name="Emily R."
              location="Phoenix, AZ"
              time="1 day ago"
              stars={5}
              text="I was skeptical at first, but this is the real deal. Shopping + $750 reward = amazing opportunity!"
            />
        </div>

        <Button onClick={handleStartNow}>
          Start Now
        </Button>
      </Card>
    </div>
  );
};
