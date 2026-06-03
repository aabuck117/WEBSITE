import { ReactNode } from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon?: ReactNode;
}

export interface ReviewItem {
  id: string;
  name: string;
  text: string;
  rating: number;
}
