export type Benefit = {
  id: number;
  title: string;
  description: string;
  icon: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
};

export type Problem = {
  id: number;
  title: string;
  description: string;
  icon: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
};

export type HowItWorksStep = {
  id: number;
  step_number: number;
  title: string;
  description: string;
  icon: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
};

export type TargetAudience = {
  id: number;
  title: string;
  description: string;
  icon: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
};

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  content: string;
  location: string;
  avatar_url: string;
  rating: number;
  is_active: boolean;
  created_at: string;
};

export type SiteSetting = {
  id: number;
  setting_key: string;
  setting_value: string;
  created_at: string;
};
