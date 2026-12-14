import React from "react";
import {
  BookUser,
  ChartNoAxesCombined,
  Moon,
  Sun,
  CalendarDays,
} from "lucide-react";
export default function Header({ dark, toggle, insights, onChange }) {
  return (
    <header>
      <div className="wrap bar">
        <div className="brand">
          <img
            width="32"
            height="32"
            src={process.env.PUBLIC_URL + "/mark.svg"}
            alt=""
          />
          Supply Chain
        </div>
        <nav aria-label="Workspace">
          <button
            aria-current={!insights ? "page" : undefined}
            onClick={() => onChange(false)}
          >
            <BookUser />
            Suppliers
          </button>
          <button
            aria-current={insights ? "page" : undefined}
            onClick={() => onChange(true)}
          >
            <ChartNoAxesCombined />
            Insights
          </button>
        </nav>
        <div className="tools">
          <span>
            <CalendarDays />
            {new Date().toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              timeZone: "Asia/Manila",
            })}
          </span>
          <button
            className="icon"
            onClick={toggle}
            aria-label={dark ? "Use light theme" : "Use dark theme"}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
      </div>
    </header>
  );
}
