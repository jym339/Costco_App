import React, { useState } from 'react';
import { Screen, SurveyData, QualificationData } from './types';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { HowToScreen } from './screens/HowToScreen';
import { SurveyScreen } from './screens/SurveyScreen';
import { QualificationScreen } from './screens/QualificationScreen';
import { TestimonialScreen } from './screens/TestimonialScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.WELCOME);
  const [surveyData, setSurveyData] = useState<SurveyData | null>(null);
  const [qualificationData, setQualificationData] = useState<QualificationData | null>(null);

  const handleNext = () => {
    switch (currentScreen) {
      case Screen.WELCOME:
        setCurrentScreen(Screen.SURVEY);
        break;
      case Screen.HOW_TO:
        setCurrentScreen(Screen.TESTIMONIALS);
        break;
      case Screen.TESTIMONIALS:
        // Final action
        alert("Redirecting to offer...");
        break;
      default:
        break;
    }
  };

  const handleSurveyComplete = (data: SurveyData) => {
    setSurveyData(data);
    setCurrentScreen(Screen.QUALIFICATION);
  };

  const handleQualificationComplete = (data: QualificationData) => {
    setQualificationData(data);
    setCurrentScreen(Screen.HOW_TO);
  };

  return (
    <>
      {currentScreen === Screen.WELCOME && (
        <WelcomeScreen onNext={handleNext} />
      )}
      {currentScreen === Screen.SURVEY && (
        <SurveyScreen onNext={handleSurveyComplete} />
      )}
      {currentScreen === Screen.QUALIFICATION && (
        <QualificationScreen onNext={handleQualificationComplete} />
      )}
      {currentScreen === Screen.HOW_TO && (
        <HowToScreen onNext={handleNext} />
      )}
      {currentScreen === Screen.TESTIMONIALS && (
        <TestimonialScreen onNext={handleNext} />
      )}
    </>
  );
}