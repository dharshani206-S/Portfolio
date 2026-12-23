"use client";

import { useState } from "react";
import { RESUME_DATA } from "@/data/resume";
import TiltCard3D from "./TiltCard3D";
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Cpu,
  Users,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Languages: <Code2 className="w-4 h-4" />,
  "Frontend & Frameworks": <Layout className="w-4 h-4" />,
  Backend: <Server className="w-4 h-4" />,
  Databases: <Database className="w-4 h-4" />,
  "Tools & Platforms": <Wrench className="w-4 h-4" />,
  Other: <Cpu className="w-4 h-4" />,
  "Soft Skills": <Users className="w-4 h-4" />,
};

export default function SkillsShowcase() {
  const [filter, setFilter] = useState<"all" | "technical" | "soft">("all");

  const visibleGroups = RESUME_DATA.skills.filter((group) => {
    if (filter === "technical") return group.category !== "Soft Skills";
    if (filter === "soft") return group.category === "Soft Skills";
    return true;
  });

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {[
          { key: "all", label: "All Capabilities" },
          { key: "technical", label: "Technical Stack" },
          { key: "soft", label: "Soft Skills" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key as "all" | "technical" | "soft")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
              filter === tab.key
                ? "navy-3d-card text-[#f8f7f4]"
                : "pearl-glass text-[#1d3557] hover:bg-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 3D Skill Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleGroups.map((group, idx) => {
          const isHighlight = group.category === "Frontend & Frameworks" || group.category === "Other";
          return (
            <TiltCard3D
              key={group.category}
              intensity={8}
              variant={isHighlight && idx % 2 === 1 ? "navy" : "pearl"}
              className="p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    isHighlight && idx % 2 === 1
                      ? "bg-white/15 text-[#f8f7f4]"
                      : "bg-[#0a192f] text-[#f8f7f4]"
                  }`}
                >
                  {CATEGORY_ICONS[group.category] ?? <Code2 className="w-4 h-4" />}
                </div>
                <h3 className="font-bold text-base tracking-tight">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-transform duration-200 hover:-translate-y-0.5 ${
                      isHighlight && idx % 2 === 1
                        ? "bg-white/12 text-[#f8f7f4] border border-white/15"
                        : "bg-[#eef3f9] text-[#0a192f] border border-[#0a192f]/10"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </TiltCard3D>
          );
        })}
      </div>
    </div>
  );
}
