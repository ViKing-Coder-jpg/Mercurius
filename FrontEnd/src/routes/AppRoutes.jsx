import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Home from '../pages/Home';

const AppRoutes = () => {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Add more routes here */}
        <Route path="*" element={<div>404 - Page Not Found</div>} />
      </Routes>
    </MainLayout>
  );
};

export default AppRoutes;
