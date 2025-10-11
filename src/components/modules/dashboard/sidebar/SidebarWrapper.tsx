"use client";

import React, { useState } from "react";
import TopBar from "./TopBar";
import Sidebar from "./Sidebar";

const SidebarWrapper = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <>
      <TopBar setSidebarOpen={setSidebarOpen} />
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
    </>
  );
};

export default SidebarWrapper;
