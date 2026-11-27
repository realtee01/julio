import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { LoyaltyProvider } from './context/LoyaltyContext';

const Home = lazy(() => import('./pages/Home'));
const Menu = lazy(() => import('./pages/Menu'));
const LoyaltyRewards = lazy(() => import('./pages/LoyaltyRewards'));
const Locations = lazy(() => import('./pages/Locations'));
const Story = lazy(() => import('./pages/Story'));
const Contact = lazy(() => import('./pages/Contact'));

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'iconify-icon': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & { icon: string; 'stroke-width'?: string; class?: string }, HTMLElement>;
    }
  }
}

export default function App() {
  return (
    <LoyaltyProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={
            <Suspense fallback={<div className="h-screen w-full flex items-center justify-center bg-[#0a0a0a] text-white"><span className="font-mouse text-3xl animate-pulse">Loading...</span></div>}>
              <Home />
            </Suspense>
          } />
          <Route path="menu" element={
            <Suspense fallback={<div className="h-screen w-full flex items-center justify-center bg-[#0a0a0a] text-white"><span className="font-mouse text-3xl animate-pulse">Loading...</span></div>}>
              <Menu />
            </Suspense>
          } />
          <Route path="rewards" element={
            <Suspense fallback={<div className="h-screen w-full flex items-center justify-center bg-[#0a0a0a] text-white"><span className="font-mouse text-3xl animate-pulse">Loading...</span></div>}>
              <LoyaltyRewards />
            </Suspense>
          } />
          <Route path="locations" element={
            <Suspense fallback={<div className="h-screen w-full flex items-center justify-center bg-[#0a0a0a] text-white"><span className="font-mouse text-3xl animate-pulse">Loading...</span></div>}>
              <Locations />
            </Suspense>
          } />
          <Route path="story" element={
            <Suspense fallback={<div className="h-screen w-full flex items-center justify-center bg-[#0a0a0a] text-white"><span className="font-mouse text-3xl animate-pulse">Loading...</span></div>}>
              <Story />
            </Suspense>
          } />
          <Route path="contact" element={
            <Suspense fallback={<div className="h-screen w-full flex items-center justify-center bg-[#0a0a0a] text-white"><span className="font-mouse text-3xl animate-pulse">Loading...</span></div>}>
              <Contact />
            </Suspense>
          } />
        </Route>
      </Routes>
    </LoyaltyProvider>
  );
}
