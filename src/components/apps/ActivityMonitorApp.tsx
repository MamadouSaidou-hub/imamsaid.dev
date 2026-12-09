"use client";

import { skills } from "@/data/projects";

const categoryLabels: Record<string, { label: string; color: string }> = {
  languages: { label: "Languages", color: "#ff9f0a" },
  frontend: { label: "Frontend", color: "#007aff" },
  backend: { label: "Backend", color: "#30d158" },
  data: { label: "Data Engineering", color: "#af52de" },
  ai: { label: "AI / ML", color: "#ff375f" },
  devops: { label: "DevOps", color: "#64d2ff" },
};

export default function ActivityMonitorApp() {
  return (
    <div className="activity-container">
      <div className="activity-header">
        <h2>Tech Stack Monitor</h2>
        <div className="activity-tabs">
          <button className="activity-tab active">CPU</button>
          <button className="activity-tab">Memory</button>
          <button className="activity-tab">Network</button>
        </div>
      </div>

      <div className="activity-grid">
        {Object.entries(skills).map(([key, items]) => {
          const meta = categoryLabels[key];
          if (!meta) return null;
          return (
            <div key={key} className="activity-category">
              <div className="activity-category-header">
                <span
                  className="activity-dot"
                  style={{ background: meta.color }}
                />
                <span>{meta.label}</span>
              </div>
              <div className="activity-bars">
                {items.map((skill) => (
                  <div key={skill.name} className="activity-bar-row">
                    <span className="activity-bar-label">{skill.name}</span>
                    <div className="activity-bar-track">
                      <div
                        className="activity-bar-fill"
                        style={{
                          width: `${skill.level}%`,
                          background: meta.color,
                        }}
                      />
                    </div>
                    <span className="activity-bar-value">{skill.level}%</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
