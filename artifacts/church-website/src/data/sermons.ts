import type { Sermon } from "@workspace/api-client-react";

export const firstTeaching: Sermon = {
  id: 1,
  title: "First Teaching",
  series: "Teaching",
  speaker: "AFM India",
  date: "Now Available",
  duration: "",
  description: "Watch the first teaching from AFM India.",
  thumbnailUrl: "/images/sermon-1.png",
  videoUrl: "/images/Sermon%20video%20rev.mp4",
  featured: true,
};

export const fallbackSermons: Sermon[] = [
  firstTeaching,
  { id: 2, title: "Identified with Christ", series: "Coming Soon", speaker: "Minister Shekinah", date: "May 25, 2026", duration: "38:00", thumbnailUrl: "/images/sermon-2.png" },
  { id: 3, title: "Identified With Christ", series: "Coming Soon", speaker: "Reverend N.Jecheche", date: "April 05, 2026", duration: "42:00", thumbnailUrl: "/images/sermon-3.png" },
  { id: 4, title: "Most Beloved Apostle", series: "Coming Soon", speaker: "Reverend N.Jecheche", date: "May 11, 2026", duration: "50:00", thumbnailUrl: "/images/sermon-1.png" },
  { id: 5, title: "The Great Unveiling", series: "Coming Soon", speaker: "Pastor B.Makunda", date: "June 11, 2026", duration: "44:00", thumbnailUrl: "/images/sermon-2.png" },
  { id: 6, title: "Ichabod", series: "Coming Soon", speaker: "Reverend N.Jecheche", date: "April 12, 2026", duration: "47:00", thumbnailUrl: "/images/sermon-3.png" },
];
