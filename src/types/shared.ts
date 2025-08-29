export interface SelectOption {
  label: string;
  value: string;
}

export type UserSettings = {
  id: string;
  user_id: string;
  username: string | null;
  first_name: string | null;
  last_name: string | null;
  country: string | null;
  city: string | null;
  age: number | null;
  gender: string | null;
  profile_pic_url: string | null;
  profilePicUri: string | null;
  experience: number | null;
  goals: string[] | null;
  isOnboarding: boolean | null;
  latitude: number | null;
  longitude: number | null;
  tiktok_handle: string | null;
  instagram_handle: string | null;
  twitter_handle: string | null;
  facebook_handle: string | null;
  created_at: string | null;
  updated_at: string | null;
  belt: string | null;
  weight: number | null;
  isKid: boolean | null;
  is_child_account: boolean | null;
  parent_user_id: string | null;
  is_paid: boolean | null;
  last_payment_date: string | null;
  payment_valid_until: string | null;
  martial_art: string[] | null;
}   

export type UserTeamSettings = {
  id: string;
  user_id: string;
  team_id: string;
  user_settings_id: string;
  belt: string;
  weight: number | null;
  goals: string[] | null;
  team_approval: boolean;
  is_paid: boolean | null;
  last_payment_date: string | null;
  payment_amount: number | null;
  payment_notes: string | null;
  payment_valid_until: string | null;
  created_at: string | null;
  updated_at: string | null;
  first_name: string | null;
  last_name: string | null;
}

export type Team = {
  id: string;
  name: string;
  avatarUrl: string;

}


export type UserTeamSettingsWithTeam = UserTeamSettings & {
  team: Team;
}


export type RecurrenceType = 'daily' | 'weekly' | 'monthly' | 'yearly';

export type TeamClass = {
  id: string;
  team_id: string;
  title: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  type: string;
  age_group: string;
  group_name: string;
  coach_name: string;
  color: string;
  recurrence: RecurrenceType;
  valid_from: string;
  valid_until: string | null;
  status: string;
  created_at: string | null;
  updated_at: string | null;
} 


export type AttendanceStatus = 'attending' | 'absent' | 'maybe';

export type ClassAttendance = {
  id: string;
  class_id: string;
  user_id: string;
  date: string;
  status: string;
  created_at: string | null;
  updated_at: string | null;
  checked_in_at: string | null;
  checked_in: boolean | null;
}

export type Post = {
  id: string;
  content: string;
  created_at: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  photo_url: string;
  reactions: {
    id: string;
    emoji: string;
  }[];
  comments: {
    id: string;
    content: string;
  }[];
} 

export interface BeltProgressForStats {
  belt: string;
  date: string;
  duration: string;
  stripes: number;
}