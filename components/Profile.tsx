import { useState, useEffect } from "react";

export default function Profile() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    console.log("Profile effects mounted");

    // Simulate a subscription or API call
    const subscription = setInterval(() => {
      console.log("Profile effect running...");
    }, 2000);

    return () => {
      console.log("Profile effects cleaned up");
      clearInterval(subscription);
    };
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="mt-0 mb-6 text-gray-900 dark:text-white text-3xl font-semibold">
        Edit Profile
      </h2>
      <form className="flex flex-col gap-6">
        <label className="flex flex-col gap-2 font-medium text-gray-900 dark:text-gray-200 text-sm">
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="px-3 py-3 border border-gray-300 dark:border-gray-600 rounded-md text-base font-normal bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-indigo-600 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 transition-all"
          />
        </label>

        <label className="flex flex-col gap-2 font-medium text-gray-900 dark:text-gray-200 text-sm">
          Bio:
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell us about yourself"
            rows={4}
            className="px-3 py-3 border border-gray-300 dark:border-gray-600 rounded-md text-base font-normal bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-y focus:outline-none focus:border-indigo-600 dark:focus:border-indigo-400 focus:ring-3 focus:ring-indigo-100 dark:focus:ring-indigo-900 transition-all"
          />
        </label>
      </form>
      <p className="mt-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-md text-gray-600 dark:text-gray-400 text-sm text-center">
        Try typing here, then switch tabs!
      </p>
    </div>
  );
}
