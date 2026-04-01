import { useState } from "react";

function Events() {
  const [activeTab, setActiveTab] = useState("upcoming");

  const eventsData = {
    upcoming: [
      {
        title: "Digital Transformation Webinar – March 15, 2026",
        desc: "Learn the latest strategies in digital transformation for businesses of all sizes.",
      },
      {
        title: "UI/UX Workshop – April 10, 2026",
        desc: "Hands-on session for creating user-friendly web interfaces.",
      },
      {
        title: "SEO Strategy Bootcamp – May 5, 2026",
        desc: "Master the latest SEO techniques to boost online visibility.",
      },
    ],
    past: [
      {
        title: "StartupHub Launch Event – Jan 2026",
        desc: "Showcased our latest project success stories with live demos.",
      },
      {
        title: "TechCorp Annual Meetup – Feb 2026",
        desc: "Shared insights on web development and marketing strategies.",
      },
    ],
    featured: [
      {
        title: "AI-Powered Analytics Webinar – March 2026",
        desc: "Exclusive session on integrating AI into business analytics.",
      },
      {
        title: "Client Success Spotlight – Jan 2026",
        desc: "Celebrating our clients’ digital achievements with interactive demos.",
      },
    ],
  };

  return (
    <section className="py-12 md:py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
      <div className="max-w-3xl mx-auto px-4">

        {/* TITLE */}
        <h2 className="text-3xl font-bold text-center mb-8">
          Events
        </h2>

        {/* TABS */}
        <div className="flex justify-center mb-10">
          <div className="flex bg-blue-600 rounded-full px-20 py-3 gap-4 text-sm items-center">

            <button
              onClick={() => setActiveTab("upcoming")}
              className={`transition ${
                activeTab === "upcoming"
                  ? "text-white font-bold"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Upcoming
            </button>

            <span className="text-white/50">|</span>

            <button
              onClick={() => setActiveTab("past")}
              className={`transition ${
                activeTab === "past"
                  ? "text-white font-bold"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Past
            </button>

            <span className="text-white/50">|</span>

            <button
              onClick={() => setActiveTab("featured")}
              className={`transition ${
                activeTab === "featured"
                  ? "text-white font-bold"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Features
            </button>

          </div>
        </div>

        {/* CONTENT */}
        <div className="space-y-4">
          {eventsData[activeTab].map((event, index) => (
            <div
              key={index}
              className="bg-gray-100 dark:bg-gray-800 p-5 rounded-xl shadow hover:shadow-lg transition"
            >
              <h5 className="text-blue-600 dark:text-blue-400 font-semibold mb-1">
                {event.title}
              </h5>

              <p className="text-sm text-gray-600 dark:text-gray-300">
                {event.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Events;