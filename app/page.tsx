// WITH Activity - State is preserved!
"use client";
import { useState } from "react";
import { Activity } from "react";
import Home from "@/components/Home";
import Profile from "@/components/Profile";
import Settings from "@/components/Settings";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="max-w-3xl mx-auto p-8 min-h-screen">
      <nav className="flex gap-2 border-b-2 border-gray-200 dark:border-gray-700 mb-8 pb-0">
        <button
          className={`px-6 py-3 font-medium text-gray-600 dark:text-gray-400 transition-all duration-200 border-b-[3px] border-transparent -mb-[2px] ${
            activeTab === "home"
              ? "text-indigo-600 dark:text-indigo-400 border-indigo-600 dark:border-indigo-400"
              : "hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
          }`}
          onClick={() => setActiveTab("home")}
        >
          Home
        </button>
        <button
          className={`px-6 py-3 font-medium text-gray-600 dark:text-gray-400 transition-all duration-200 border-b-[3px] border-transparent -mb-[2px] ${
            activeTab === "profile"
              ? "text-indigo-600 dark:text-indigo-400 border-indigo-600 dark:border-indigo-400"
              : "hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
          }`}
          onClick={() => setActiveTab("profile")}
        >
          Profile
        </button>
        <button
          className={`px-6 py-3 font-medium text-gray-600 dark:text-gray-400 transition-all duration-200 border-b-[3px] border-transparent -mb-[2px] ${
            activeTab === "settings"
              ? "text-indigo-600 dark:text-indigo-400 border-indigo-600 dark:border-indigo-400"
              : "hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
          }`}
          onClick={() => setActiveTab("settings")}
        >
          Settings
        </button>
      </nav>

      <main className="py-4">
        <Activity mode={activeTab === "home" ? "visible" : "hidden"}>
          <Home />
        </Activity>

        <Activity mode={activeTab === "profile" ? "visible" : "hidden"}>
          <Profile />
        </Activity>

        <Activity mode={activeTab === "settings" ? "visible" : "hidden"}>
          <Settings />
        </Activity>
      </main>
    </div>
  );
}
