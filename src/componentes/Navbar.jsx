import React, { useState } from "react";
import { Menu } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import Sidebar from "./Sidebar";

function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex relative lg:hidden">
      <div className="flex items-center justify-between w-full px-2">
        <h1 className="upercase text-3xl font-light text-white p-2">
          Bi<span className="text-primary">el</span>l
        </h1>
        <div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-primary"
          >
            <Menu className="size-7" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {sidebarOpen && <Sidebar setSidebarOpen={setSidebarOpen} />}
      </AnimatePresence>
    </div>
  );
}

export default Navbar;
