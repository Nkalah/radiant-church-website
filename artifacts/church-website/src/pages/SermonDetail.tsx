import { useParams } from "wouter";
import { useGetSermon } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play, Pause } from "lucide-react";
import { useState } from "react";
import { PageHero } from "../components/PageHero";
import { fallbackSermons, firstTeaching } from "../data/sermons";

export default function SermonDetail() {
  const { id } = useParams<{ id: string }>();
  const sermonId = parseInt(id || "1", 10);

  const { data: apiSermon } = useGetSermon(sermonId, {
    query: { queryKey: ["sermon", sermonId], enabled: !!sermonId },
  });
  const sermon =
    sermonId === firstTeaching.id
      ? firstTeaching
      : apiSermon ?? fallbackSermons.find((item) => item.id === sermonId) ?? firstTeaching;
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="site-page min-h-screen bg-background text-foreground">
      <PageHero
        align="center"
        eyebrow={`${sermon.series} · ${sermon.date}`}
        title={sermon.title}
        description={sermon.speaker}
      />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12 aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-sm"
        >
          {sermon.videoUrl ? (
            <video
              src={sermon.videoUrl ?? undefined}
              poster={sermon.thumbnailUrl ?? undefined}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="h-full w-full"
            >
              Your browser does not support HTML video.
            </video>
          ) : (
            <img
              src={sermon.thumbnailUrl || "/images/sermon-1.png"}
              alt={sermon.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/images/sermon-1.png";
              }}
              className="h-full w-full object-cover"
            />
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="md:col-span-2">
            <h3 className="text-sm font-medium tracking-widest uppercase mb-6">Overview</h3>
            <p className="text-lg font-light leading-relaxed text-muted-foreground mb-8">
              {sermon.description}
            </p>

            {sermon.scripture && (
              <div className="rounded-r-2xl border-l-4 border-afm-gold bg-afm-white p-8 italic text-xl text-muted-foreground leading-relaxed shadow-sm">
                "{sermon.scripture}"
              </div>
            )}
          </div>

          <div>
            {!sermon.videoUrl && (
              <div className="rounded-2xl border border-border bg-card p-8 mb-8 shadow-sm">
                <h3 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-6">Listen Audio</h3>
                <div className="flex items-center gap-4 mb-4">
                  <Button
                    size="icon"
                    variant="outline"
                    className="rounded-full w-12 h-12 border-primary text-primary hover:bg-primary hover:text-primary-foreground shrink-0"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
                  </Button>
                  <div className="flex-1">
                    <div className="h-1 bg-muted rounded-full w-full mb-2">
                      <div className="h-full bg-primary rounded-full w-1/3"></div>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
                      <span>12:45</span>
                      <span>{sermon.duration || "45:00"}</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" className="w-full text-xs uppercase tracking-widest">Download MP3</Button>
              </div>
            )}

            <div>
              <h3 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4">Share</h3>
              <div className="flex gap-4">
                <span className="text-sm uppercase font-medium hover:text-primary cursor-pointer transition-colors">Twitter</span>
                <span className="text-sm uppercase font-medium hover:text-primary cursor-pointer transition-colors">Facebook</span>
                <span className="text-sm uppercase font-medium hover:text-primary cursor-pointer transition-colors">Copy Link</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}