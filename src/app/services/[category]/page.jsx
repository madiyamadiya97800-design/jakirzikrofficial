import React from 'react';
import { notFound } from 'next/navigation';
import { SERVICE_CATEGORIES } from '@/lib/seedData';
import ServiceCategoryClient from '@/components/ServiceCategoryClient';

export async function generateStaticParams() {
  return SERVICE_CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const cat = SERVICE_CATEGORIES.find((c) => c.slug === category);
  if (!cat) return { title: 'सेवा नहीं मिली' };
  return {
    title: `${cat.title} पैकेज`,
    description: cat.subtitle,
  };
}

export default async function ServiceCategoryPage({ params }) {
  const { category } = await params;
  const currentCat = SERVICE_CATEGORIES.find((c) => c.slug === category);
  if (!currentCat) notFound();

  return <ServiceCategoryClient category={category} />;
}
