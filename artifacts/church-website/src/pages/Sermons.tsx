import { motion } from "framer-motion";
import { Link } from "wouter";
import { useState } from "react";
import { useListSermons } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "../components/PageHero";
import { Input } from "@/components/ui/input";

const fallbackSermons = [
  { id: 1, title: "Word to the Spirit", series: "Comming Soon", speaker: "Reverend N.Jecheche", date: "May 31, 2026", thumbnailUrl: "/images/sermon-1.png" },
  { id: 2, title: "Identified with Christ", series: "Comming Soon", speaker: "Minister Shekinah", date: "May 25, 2026", thumbnailUrl: "/images/sermon-2.png" },
  { id: 3, title: "Identified With Christ", series: "Comming Soon", speaker: "Reverend N.Jecheche", date: "April 05, 2026", thumbnailUrl: "/images/sermon-3.png" },
  { id: 4, title: "Most Beloved Apostle", series: "Comming Soon", speaker: "Reverend N.Jecheche", date: "May 11, 2026", thumbnailUrl: "/images/sermon-1.png" },
  { id: 5, title: "The Great Unveiling", series: "Coming Soon", speaker: "Pastor B.Makunda", date: "June 11, 2026", thumbnailUrl: "/images/sermon-2.png" },
  { id: 6, title: "Ichabod", series: "Coming Soon", speaker: "Reverend N.Jecheche", date: "April 12, 2026", thumbnailUrl: "/images/sermon-3.png" },
];

export default function Sermons() {
  const { data: sermonsData } = useListSermons({ limit: 12 });
  const sermons = Array.isArray(sermonsData) ? sermonsData : fallbackSermons;

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [filterValue, setFilterValue] = useState("");

  const speakers = [...new Set(sermons.map((s) => s.speaker))];
  const series = [...new Set(sermons.map((s) => s.series))];

  const filtered = sermons.filter((sermon) => {
    const matchesSearch =
      sermon.title.toLowerCase().includes(search.toLowerCase()) ||
      sermon.speaker.toLowerCase().includes(search.toLowerCase()) ||
      sermon.series.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "speaker" && (filterValue === "" || sermon.speaker === filterValue)) ||
      (filter === "series" && (filterValue === "" || sermon.series === filterValue));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="site-page min-h-screen bg-background text-foreground">
      <PageHero
        align="center"
        title="Sermon Library"
        description="Messages of hope, faith, and transformation. Browse our recent teachings."
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">

        <div className="mb-12 flex flex-col sm:flex-row gap-4 justify-between items-start">
          <div className="flex w-full sm:max-w-sm space-x-2">
            <Input
              type="text"
              placeholder="Search sermons..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-afm-white"
            />
            <Button variant="outline" onClick={() => setSearch(search)}>Search</Button>
          </div>

          <div className="flex flex-col gap-3 w-full sm:w-auto">
            <div className="flex gap-4 uppercase tracking-widest text-xs font-medium">
              <button onClick={() => { setFilter("all"); setFilterValue(""); }} className={`pb-1 transition-colors ${filter === "all" ? "text-primary border-b border-primary" : "text-muted-foreground hover:text-foreground"}`}>All</button>
              <button onClick={() => { setFilter("series"); setFilterValue(""); }} className={`pb-1 transition-colors ${filter === "series" ? "text-primary border-b border-primary" : "text-muted-foreground hover:text-foreground"}`}>By Series</button>
              <button onClick={() => { setFilter("speaker"); setFilterValue(""); }} className={`pb-1 transition-colors ${filter === "speaker" ? "text-primary border-b border-primary" : "text-muted-foreground hover:text-foreground"}`}>By Preacher</button>
            </div>

            {filter === "speaker" && (
              <div className="flex flex-wrap gap-2">
                {speakers.map((s) => (
                  <button key={s} onClick={() => setFilterValue(filterValue === s ? "" : s)} className={`text-xs px-3 py-1 border transition-colors ${filterValue === s ? "border-primary text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}>
                    {s}
                  </button>
                ))}
              </div>
            )}

            {filter === "series" && (
              <div className="flex flex-wrap gap-2">
                {series.map((s) => (
                  <button key={s} onClick={() => setFilterValue(filterValue === s ? "" : s)} className={`text-xs px-3 py-1 border transition-colors ${filterValue === s ? "border-primary text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24 text-muted-foreground font-light text-lg">
            No sermons found matching your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {filtered.map((sermon, i) => (
              <motion.div
                key={sermon.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <Link href={`/sermons/${sermon.id}`}>
                  <div className="aspect-video overflow-hidden relative mb-6">
                    <img
                      src={sermon.thumbnailUrl || `/images/sermon-${(i % 3) + 1}.png`}
                      alt={sermon.title}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = `/images/sermon-${(i % 3) + 1}.png`;
                      }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-afm-navy/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full border border-afm-white flex items-center justify-center text-afm-white backdrop-blur-sm">
                        ▶
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-primary text-xs uppercase tracking-widest">{sermon.series}</span>
                    <span className="text-muted-foreground text-xs font-mono">{sermon.date}</span>
                  </div>
                  <h3 className="font-serif text-2xl mb-2 group-hover:text-primary transition-colors">
                    {sermon.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-light">
                    {sermon.speaker}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}