import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Locations from './pages/Locations';
import Story from './pages/Story';
import Contact from './pages/Contact';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'iconify-icon': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & { icon: string; 'stroke-width'?: string; class?: string }, HTMLElement>;
    }
  }
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="menu" element={<Menu />} />
        <Route path="locations" element={<Locations />} />
        <Route path="story" element={<Story />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}
