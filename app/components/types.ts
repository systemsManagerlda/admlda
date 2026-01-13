// app/components/types.ts
import { ReactNode } from 'react';

export interface Service {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface Value {
  icon: string;
  title: string;
  color: string;
}

export interface CompetitiveAdvantage {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface ContactInfo {
  icon: ReactNode;
  title: string;
  content: string | ReactNode;
  bgColor: string;
  iconBgColor: string;
  iconColor: string;
  link?: string;
}