// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Fuel type and transmission literals (match content model values)
export type FuelType = 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric' | string;
export type Transmission = 'Manual' | 'Automatic' | string;

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface Car extends CosmicObject {
  type: 'cars';
  metadata: {
    title?: string;
    description?: string;
    price?: number;
    make?: string;
    model?: string;
    year?: number;
    mileage?: number;
    fuel_type?: FuelType;
    transmission?: Transmission;
    featured_image?: CosmicImage;
    gallery?: CosmicImage[];
    featured_deal?: boolean;
  };
}

export interface TeamMember extends CosmicObject {
  type: 'team-members';
  metadata: {
    name?: string;
    role?: string;
    bio?: string;
    photo?: CosmicImage;
    email?: string;
    phone?: string;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    customer_name?: string;
    location?: string;
    quote?: string;
    rating?: number;
    car_purchased?: string;
    photo?: CosmicImage;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isCar(obj: CosmicObject): obj is Car {
  return obj.type === 'cars';
}