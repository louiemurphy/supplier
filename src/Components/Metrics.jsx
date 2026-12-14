import React from "react";
import { Building2, Globe2, MapPin } from "lucide-react";
import moment from "moment-timezone";

function Trend({ data }) {
  const dates = data.map((s) => Date.parse(s.timestamp)).sort((a, b) => a - b);
  const points = dates.map((date, i) => [
    4 + (110 * (date - dates[0])) / (dates.at(-1) - dates[0] || 1),
    42 - (36 * i) / (dates.length - 1 || 1),
  ]);
  const path = "M" + points.map((p) => p.join(",")).join(" L");
  return (
    <svg
      viewBox="0 0 120 52"
      className="trend"
      aria-label="Cumulative supplier registrations by date"
      role="img"
    >
      <defs>
        <linearGradient id="fill" x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".2" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={path + " V52 H4 Z"} fill="url(#fill)" />
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="2.4"
        fill="none"
        strokeLinejoin="round"
      />
      {points.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="3"
          fill="var(--panel)"
          stroke="currentColor"
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}

export function Metrics({ data }) {
  const recent = data.filter((s) =>
    moment(s.timestamp).isAfter(moment().subtract(30, "days")),
  ).length;
  return (
    <section className="metrics" aria-label="Supplier overview">
      <article>
        <div>
          <h2>
            <Building2 />
            Total suppliers
          </h2>
          <strong>{data.length}</strong>
          <small>{recent} new in the last 30 days</small>
        </div>
        <Trend data={data} />
      </article>
      {["Local", "Import"].map((type) => {
        const count = data.filter((s) => s.classification === type).length;
        const percent = Math.round((100 * count) / data.length);
        return (
          <article key={type} className={type}>
            <div>
              <h2>
                {type === "Local" ? <MapPin /> : <Globe2 />}
                {type === "Local" ? "Local" : "Import"} suppliers
              </h2>
              <strong>{count}</strong>
              <small>{percent}% of all suppliers</small>
            </div>
            <svg className="ring" viewBox="0 0 80 80" aria-hidden="true">
              <circle
                cx="40"
                cy="40"
                r="33"
                stroke="var(--track)"
                strokeWidth="8"
                fill="none"
              />
              {percent > 0 && (
                <circle
                  cx="40"
                  cy="40"
                  r="33"
                  transform="rotate(-90 40 40)"
                  pathLength="100"
                  strokeDasharray={percent + " 100"}
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                />
              )}
              <text
                x="40"
                y="45"
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="14"
                fontWeight="650"
              >
                {percent}%
              </text>
            </svg>
          </article>
        );
      })}
    </section>
  );
}

export function Insights({ data }) {
  return (
    <div className="breakdowns">
      {[
        ["location", "Suppliers by location"],
        ["category", "Suppliers by category"],
      ].map(([key, title]) => {
        const counts = new Map();
        data.forEach((s) => counts.set(s[key], (counts.get(s[key]) || 0) + 1));
        return (
          <section className="panel" key={key}>
            <h2>{title}</h2>
            {[...counts]
              .sort((a, b) => b[1] - a[1])
              .map(([label, n]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{n}</strong>
                  <progress value={n} max={data.length} aria-label={label} />
                </div>
              ))}
          </section>
        );
      })}
    </div>
  );
}
