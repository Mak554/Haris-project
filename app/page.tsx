'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Hero from "./components/Hero";
import Services from "./components/Services";
import { useDelegation } from './context/DelegationContext';

export default function Home() {
  const router = useRouter();
  const { isDelegated, delegationInfo } = useDelegation();

  // Block delegated users from accessing homepage
  useEffect(() => {
    if (isDelegated && delegationInfo?.service) {
      router.push(`/services/${delegationInfo.service}`);
    }
  }, [isDelegated, delegationInfo, router]);

  return (
    <div className="min-h-screen">
      <Hero />
      <Services />
    </div>
  );
}
