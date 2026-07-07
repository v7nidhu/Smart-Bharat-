export type Language = 'en' | 'hi' | 'pa';

export interface Translation {
  nav: {
    home: string;
    services: string;
    report: string;
    track: string;
    assistant: string;
    schemes: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    getStarted: string;
    quickActions: string;
  };
  services: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    categories: {
      all: string;
      identity: string;
      health: string;
      finance: string;
      education: string;
      housing: string;
    };
    details: {
      eligibility: string;
      documents: string;
      steps: string;
      applyNow: string;
    };
  };
  report: {
    title: string;
    subtitle: string;
    form: {
      category: string;
      description: string;
      location: string;
      photo: string;
      submit: string;
      success: string;
    };
    categories: {
      pothole: string;
      streetlight: string;
      garbage: string;
      water: string;
      other: string;
    };
  };
  track: {
    title: string;
    subtitle: string;
    status: {
      submitted: string;
      inReview: string;
      resolved: string;
    };
    empty: string;
  };
  assistant: {
    title: string;
    placeholder: string;
    disclaimer: string;
    suggestions: string[];
    loading: string;
  };
  schemes: {
    title: string;
    quiz: {
      age: string;
      occupation: string;
      income: string;
      state: string;
      category: string;
      findSchemes: string;
    };
    results: {
      title: string;
      reason: string;
    };
  };
}

export interface GovService {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  category: string;
  eligibility: Record<Language, string[]>;
  documents: Record<Language, string[]>;
  steps: Record<Language, string[]>;
  link: string;
  searchKeywords: Record<Language, string[]>;
}

export interface Complaint {
  id: string;
  category: string;
  description: string;
  location: string;
  timestamp: number;
  status: 'submitted' | 'inReview' | 'resolved';
  photo?: string | null;
}
