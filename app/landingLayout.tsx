"use client";
import React, { ReactNode } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

interface LandingLayoutProps {
  children: ReactNode;
}

const LandingLayout: React.FC<LandingLayoutProps> = ({ children }) => {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
};

export default LandingLayout;
