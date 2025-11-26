import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { HeaderPill } from '../components/HeaderPill';
import { SurveyData } from '../types';

interface SurveyScreenProps {
  onNext: (data: SurveyData) => void;
}

const RadioOption: React.FC<{
  label: string;
  name: string;
  checked: boolean;
  onChange: () => void;
}> = ({ label, name, checked, onChange }) => (
  <label className="flex items-center space-x-3 cursor-pointer group py-1.5">
    <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${checked ? 'border-[#E31837]' : 'border-gray-400 group-hover:border-red-400'}`}>
      {checked && <div className="w-2.5 h-2.5 rounded-full bg-[#E31837]" />}
    </div>
    <input
      type="radio"
      name={name}
      className="hidden"
      checked={checked}
      onChange={onChange}
    />
    <span className={`text-gray-800 ${checked ? 'font-medium' : ''}`}>{label}</span>
  </label>
);

export const SurveyScreen: React.FC<SurveyScreenProps> = ({ onNext }) => {
  const [data, setData] = useState<SurveyData>({
    gender: '',
    ageGroup: '',
    category: '',
  });

  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setIsComplete(!!data.gender && !!data.ageGroup && !!data.category);
  }, [data]);

  const handleChange = (field: keyof SurveyData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <HeaderPill />
      
      <Card>
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
          Tell us about yourself
        </h1>
        <p className="text-gray-500 text-center mb-8">
          Help us match you with the perfect Costco products
        </p>

        <div className="space-y-6 mb-8">
          {/* Gender */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Gender</h3>
            <div className="space-y-1">
              {['Female', 'Male', 'Non-binary', 'Prefer not to say'].map(opt => (
                <RadioOption
                  key={opt}
                  label={opt}
                  name="gender"
                  checked={data.gender === opt}
                  onChange={() => handleChange('gender', opt)}
                />
              ))}
            </div>
          </div>

          {/* Age Group */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Age Group</h3>
            <div className="space-y-1">
              {['18-24', '25-34', '35-44', '45-54'].map(opt => (
                <RadioOption
                  key={opt}
                  label={opt}
                  name="ageGroup"
                  checked={data.ageGroup === opt}
                  onChange={() => handleChange('ageGroup', opt)}
                />
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Preferred Product Category</h3>
            <div className="space-y-1">
              {['Electronics', 'Groceries', 'Home & Kitchen', 'Apparel', 'All Categories'].map(opt => (
                <RadioOption
                  key={opt}
                  label={opt}
                  name="category"
                  checked={data.category === opt}
                  onChange={() => handleChange('category', opt)}
                />
              ))}
            </div>
          </div>
        </div>

        <Button 
          disabled={!isComplete} 
          onClick={() => onNext(data)}
          className={!isComplete ? "opacity-50" : ""}
        >
          Next
        </Button>
      </Card>
    </div>
  );
};