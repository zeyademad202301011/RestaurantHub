export interface User {
  _id: string;
  id?: string; // For compatibility with Eloquent models
  name: string;
  email: string;
  role: 'customer' | 'staff' | 'owner' | 'admin';
  email_verified_at?: string;
  created_at: string;
  updated_at: string;
  // Extended profile fields
  title?: string;
  phone?: string;
  location?: string;
  bio?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  profilePhoto?: string;
  avatar?: string; // For restaurant platform
  // Restaurant specific fields
  address?: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  preferences?: {
    dietary_restrictions: string[];
    favorite_cuisines: string[];
    notification_preferences: {
      email: boolean;
      sms: boolean;
      push: boolean;
    };
  };
  // Staff specific fields
  restaurant_id?: string;
  position?: string;
  schedule?: {
    monday: { start: string; end: string };
    tuesday: { start: string; end: string };
    wednesday: { start: string; end: string };
    thursday: { start: string; end: string };
    friday: { start: string; end: string };
    saturday: { start: string; end: string };
    sunday: { start: string; end: string };
  };
  permissions?: string[];
}

export interface Restaurant {
  _id: string;
  id?: string; // For compatibility with Eloquent models
  name: string;
  description: string;
  cuisine_type: string;
  owner_id: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    coordinates?: [number, number];
  };
  contact: {
    phone: string;
    email: string;
    website?: string;
  };
  hours: {
    monday: { open: string; close: string };
    tuesday: { open: string; close: string };
    wednesday: { open: string; close: string };
    thursday: { open: string; close: string };
    friday: { open: string; close: string };
    saturday: { open: string; close: string };
    sunday: { open: string; close: string };
  };
  settings: {
    accepts_reservations: boolean;
    accepts_orders: boolean;
    delivery_available: boolean;
    pickup_available: boolean;
    max_party_size: number;
  };
  rating: number;
  review_count: number;
  logo?: string;
  banner_image?: string;
  created_at: string;
  updated_at: string;
}

export interface MenuCategory {
  _id: string;
  id?: string;
  restaurant_id: string;
  name: string;
  description: string;
  sort_order: number;
  is_active: boolean;
  image?: string;
  created_at: string;
  updated_at: string;
}

export interface MenuItem {
  _id: string;
  id?: string;
  restaurant_id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  ingredients: string[];
  allergens: string[];
  nutritional_info?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  customization_options?: {
    name: string;
    options: {
      name: string;
      price: number;
    }[];
  }[];
  availability?: {
    is_available: boolean;
    available_times?: string[];
    daily_specials?: string[];
    days?: string[];
    time_ranges?: {
      start: string;
      end: string;
    }[];
  };
  is_available: boolean;
  is_featured: boolean;
  preparation_time: number;
  created_at: string;
  updated_at: string;
}

export interface Order {
  _id: string;
  id?: string;
  restaurant_id: string;
  customer_id: string;
  items: OrderItem[];
  total_amount: number;
  tax: number;
  tip: number;
  delivery_fee: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  order_type: 'dine_in' | 'takeaway' | 'delivery';
  delivery_address?: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  estimated_delivery_time?: string;
  actual_delivery_time?: string;
  payment_method: string;
  payment_status: 'pending' | 'paid' | 'failed';
  special_instructions?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  _id: string;
  order_id: string;
  menu_item_id: string;
  quantity: number;
  price: number;
  customizations?: {
    name: string;
    option: string;
    price: number;
  }[];
  special_instructions?: string;
  created_at: string;
  updated_at: string;
}

export interface Reservation {
  _id: string;
  id?: string;
  restaurant_id: string;
  customer_id: string;
  table_id: string;
  date: string;
  time: string;
  party_size: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  special_requests?: string;
  contact_phone: string;
  contact_email: string;
  created_at: string;
  updated_at: string;
}

export interface Table {
  _id: string;
  id?: string;
  restaurant_id: string;
  table_number: string;
  capacity: number;
  location: string;
  is_available: boolean;
  table_type?: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface Review {
  _id: string;
  id?: string;
  restaurant_id: string;
  customer_id: string;
  order_id?: string;
  menu_item_id?: string;
  rating: number;
  comment: string;
  food_rating?: number;
  service_rating?: number;
  atmosphere_rating?: number;
  images?: string[];
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface Favorite {
  _id: string;
  id?: string;
  customer_id: string;
  restaurant_id?: string;
  menu_item_id?: string;
  created_at: string;
  updated_at: string;
}

// Legacy interfaces for compatibility (to be removed)
export interface Skill {
  id: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  linkedExperience?: string;
  certificate?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  field: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  url?: string;
  githubUrl?: string;
  image?: string;
}

