import React, { useState } from "react";
import { Home, Menu, X } from "lucide-react";
import "./Sidebar.css";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button className="menu-toggle" onClick={toggleSidebar}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      
      <div className={`sidebar-container ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3>Supply Chain</h3>
        </div>
        
        <nav className="sidebar-nav">
          <ul>
            <li className="nav-item active">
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