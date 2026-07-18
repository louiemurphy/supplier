import React, { useState, useEffect } from "react";
import { Home, Menu, X } from "lucide-react";
import "./Sidebar.css";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen((prev) => !prev);
  const closeSidebar = () => setIsOpen(false);

  // Lock body scroll while the mobile sidebar is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on ESC
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeSidebar();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <button
        className="menu-toggle"
        onClick={toggleSidebar}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Backdrop — tap outside to close (mobile only) */}
      {isOpen && <div className="sidebar-backdrop" onClick={closeSidebar} />}

      <div className={`sidebar-container ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h3>Supply Chain</h3>
        </div>

        <nav className="sidebar-nav">
          <ul>
            <li className="nav-item active" onClick={closeSidebar}>
              <Home className="nav-icon" />
              <span>Dashboard</span>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
