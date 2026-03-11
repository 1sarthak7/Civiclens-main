import React from 'react';
import Navbar from './Navbar';

const DefaultLayout = ({ children }) => {
  return (
    <div className="layout-default">
      <Navbar />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default DefaultLayout;
