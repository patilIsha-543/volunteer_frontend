export type VolunteerStatus = "active" | "inactive";

export type Volunteer = {
  id: number;
  name: string;
  email: string;
  country_code: string;
  mobile: string;
  profile_image: string | null;
  status: VolunteerStatus;
  created_at: string;
  updated_at: string;
};

export type Paginated<T> = {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
};

