"use client";
import { useState } from "react";

export default function Tabs({ tabs }) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || "");

  return (
    <div className="flex flex-col md:flex-row ">
      {/* Left Sidebar Tabs */}
      <div className="w-full md:w-1/4">
        <div className="flex md:flex-col gap-2 overflow-x-scroll md:overflow-x-hidden mb-6 md:mb-0 py-3 md:py-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 bg-[#e4e4e4] text-[#06071B] rounded-lg md:rounded-tl-none flex items-center text-left w-full md:w-auto  transition-all ${
                activeTab === tab.id ? "bg-gradient-to-r from-[#ED5360] via-[#f07F62] to-[#f7bd66] text-white" : "bg-white text-gray-800"
              }`}
            >
             <span className="mr-2">{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Right Content Area */}
      <div className="w-full md:w-3/4 md:px-6">
        {tabs.map(
          (tab) =>
            activeTab === tab.id && (
              <div key={tab.id} className="text-lg">
                {tab.content}
              </div>
            )
        )}
      </div>
    </div>
  );
}
