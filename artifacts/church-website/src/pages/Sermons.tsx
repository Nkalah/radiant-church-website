import { motion } from "framer-motion";
import { Link } from "wouter";
import { useState } from "react";
import { useListSermons, type Sermon } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "../components/PageHero";
import { Input } from "@/components/ui/input";
import { fallbackSermons, firstTeaching } from "../data/sermons";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function Sermons() {
  const { data: sermonsData } = useListSermons({ limit: 12 });
  const sermons = Array.isArray(sermonsData)
    ? [firstTeaching, ...sermonsData.filter((sermon) => sermon.id !== firstTeaching.id)]
    : fallbackSermons;

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [filterValue, setFilterValue] = useState("");
  const [selectedSermon, setSelectedSermon] = useState<Sermon | null>(null);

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
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl text-foreground sm:text-4xl">Latest Sermons</h2>
          <p className="mt-2 text-muted-foreground">Watch powerful teachings from AFM India.</p>
        </div>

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
                className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <img
                    src={sermon.thumbnailUrl || `/images/sermon-${(i % 3) + 1}.png`}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = `/images/sermon-${(i % 3) + 1}.png`;
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {sermon.id === firstTeaching.id && (
                    <span className="absolute left-2 top-2 rounded bg-afm-gold px-2 py-1 text-xs font-medium text-afm-navy">
                      Featured
                    </span>
                  )}
                  {sermon.videoUrl ? (
                    <button
                      type="button"
                      aria-label={`Play ${sermon.title}`}
                      onClick={() => setSelectedSermon(sermon)}
                      className="absolute inset-0 flex items-center justify-center bg-afm-navy/10 text-afm-white transition-colors hover:bg-afm-navy/25"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-afm-white/90 text-2xl text-afm-gold shadow-md">
                        ▶
                      </span>
                    </button>
                  ) : (
                    <Link
                      href={`/sermons/${sermon.id}`}
                      aria-label={`View ${sermon.title}`}
                      className="absolute inset-0 flex items-center justify-center bg-afm-navy/0 text-afm-white transition-colors hover:bg-afm-navy/25"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-afm-white/90 text-2xl text-afm-gold opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                        ▶
                      </span>
                    </Link>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold uppercase leading-relaxed text-foreground">
                    {sermon.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {sermon.description || `${sermon.series} · ${sermon.speaker}`}
                  </p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {sermon.speaker} · {sermon.date}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
      <Dialog
        open={Boolean(selectedSermon)}
        onOpenChange={(open) => {
          if (!open) setSelectedSermon(null);
        }}
      >
        <DialogContent className="max-w-4xl gap-0 overflow-hidden rounded-lg border-0 bg-card p-0">
          {selectedSermon && (
            <>
              <DialogHeader className="border-b border-border px-5 py-4 pr-12">
                <DialogTitle className="font-serif text-base font-semibold leading-snug">
                  {selectedSermon.title}
                </DialogTitle>
              </DialogHeader>
              <video
                key={selectedSermon.videoUrl}
                src={selectedSermon.videoUrl ?? undefined}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="aspect-video w-full bg-black"
              >
                Your browser does not support HTML video.
              </video>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}