import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { HeaderPill } from '../components/HeaderPill';
import { QualificationData } from '../types';

interface QualificationScreenProps {
  onNext: (data: QualificationData) => void;
}

const CheckboxOption: React.FC<{
  label: string;
  checked: boolean;
  onChange: () => void;
}> = ({ label, checked, onChange }) => (
  <label className="flex items-center space-x-3 cursor-pointer group p-3 rounded-lg hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
    <div className={`w-6 h-6 rounded border flex items-center justify-center transition-all ${checked ? 'bg-[#E31837] border-[#E31837]' : 'bg-white border-gray-300'}`}>
      {checked && (
        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      )}
    </div>
    <input
      type="checkbox"
      className="hidden"
      checked={checked}
      onChange={onChange}
    />
    <span className="text-gray-800 font-medium">{label}</span>
  </label>
);

export const QualificationScreen: React.FC<QualificationScreenProps> = ({ onNext }) => {
  const [data, setData] = useState<QualificationData>({
    honestReview: false,
    usResident: false,
    over18: false,
  });

  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setIsComplete(data.honestReview && data.usResident && data.over18);
  }, [data]);

  const toggle = (field: keyof QualificationData) => {
    setData(prev => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <HeaderPill />
      
      <Card>
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
          Qualification Criteria
        </h1>
        <p className="text-gray-500 text-center mb-8">
          Please confirm you meet our program requirements
        </p>

        <div className="space-y-4 mb-10 bg-gray-50 p-6 rounded-xl border border-gray-100">
          <CheckboxOption
            label="I am willing to provide honest product reviews"
            checked={data.honestReview}
            onChange={() => toggle('honestReview')}
          />
          <CheckboxOption
            label="I am a U.S. resident"
            checked={data.usResident}
            onChange={() => toggle('usResident')}
          />
          <CheckboxOption
            label="I am over 18 years old"
            checked={data.over18}
            onChange={() => toggle('over18')}
          />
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