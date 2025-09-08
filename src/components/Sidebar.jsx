
import React from "react";
import { Link } from "react-router-dom";
import { Home, Database, Users, BarChart2, FileText, Layers } from "lucide-react";
import "./Sidebar.css";

const Sidebar = () => {
  const menuItems = [
    { name: "Dashboard", icon: <Home size={18} />, path: "/dashboard" },
    { name: "Data Explorer", icon: <Database size={18} />, path: "/data" },
    { name: "Teams", icon: <Users size={18} />, path: "/teams" },
    { name: "Visualization Hub", icon: <BarChart2 size={18} />, path: "/viz" },
    { name: "Reports & Downloads", icon: <FileText size={18} />, path: "/reports" },
    { name: "Integrations", icon: <Layers size={18} />, path: "/integrations" },
  ];

  return (
    <div className="sidebar">
      <nav className="menu">
        {menuItems.map((item, index) => (
          <Link to={item.path} key={index} className="menu-item">
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
