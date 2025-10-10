import Footer from "@/components/modules/footer/Footer";
import Navbar from "@/components/modules/navbar/Navbar";
import React from "react";

const PublicLayout = ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  return (
    <>
      <Navbar />
      <div className=" container mx-auto max-w-[1600px] shadow-2xl">
        <div className="max-w-screen-xl mx-auto px-5 xl:px-0 min-h-screen">
          {children}
        </div>

        <Footer />
      </div>
    </>
  );
};

export default PublicLayout;
