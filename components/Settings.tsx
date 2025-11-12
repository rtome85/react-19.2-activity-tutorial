import { useState, useEffect } from "react";

export default function Settings() {
  const [theme, setTheme] = useState("light");
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    console.log("Settings effects mounted");

    // Simulate a subscription or API call
    const subscription = setInterval(() => {
      console.log("Settings effect running...");
    }, 2000);

    return () => {
      console.log("Settings effects cleaned up");
      clearInterval(subscription);
    };
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="mt-0 mb-6 text-gray-900 dark:text-white text-3xl font-semibold">
        Settings
      </h2>
      <form className="flex flex-col gap-6">
        <label className="flex flex-col gap-2 font-medium text-gray-900 dark:text-gray-200 text-sm">
          Theme:
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="px-3 py-3 border border-gray-300 dark:border-gray-600 rounded-md text-base font-normal bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-indigo-600 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 transition-all"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="auto">Auto</option>
          </select>
        </label>

        <label className="flex flex-row items-center gap-3 font-medium text-gray-900 dark:text-gray-200 text-sm">
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
            className="w-5 h-5 cursor-pointer accent-indigo-600 dark:accent-indigo-400"
          />
          Enable Notifications
        </label>
      </form>
      <p className="mt-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-md text-gray-600 dark:text-gray-400 text-sm text-center">
        Try typing here, then switch tabs!
      </p>
    </div>
  );
}
