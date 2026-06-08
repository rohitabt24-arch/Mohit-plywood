/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  specs: { [key: string]: string };
  isPopular?: boolean;
  imageAlt: string;
}

export interface Review {
  id: string;
  name: string;
  role: "Interior Designer" | "Builder" | "Contractor" | "Carpenter" | "Homeowner";
  rating: number;
  text: string;
  location: string;
  projectCompleted: string;
}

export interface CategoryInfo {
  id: string;
  name: string;
  tagline: string;
  longDescription: string;
  highlights: string[];
  subProducts: string[];
}

export interface ProjectFaq {
  question: string;
  answer: string;
}
