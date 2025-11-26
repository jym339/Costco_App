export enum Screen {
  WELCOME = 'WELCOME',
  HOW_TO = 'HOW_TO',
  SURVEY = 'SURVEY',
  QUALIFICATION = 'QUALIFICATION',
  TESTIMONIALS = 'TESTIMONIALS',
  SUCCESS = 'SUCCESS',
}

export interface SurveyData {
  gender: string;
  ageGroup: string;
  category: string;
}

export interface QualificationData {
  honestReview: boolean;
  usResident: boolean;
  over18: boolean;
}