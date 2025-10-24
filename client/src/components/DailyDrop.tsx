import { type Drama } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Play } from "lucide-react";
import { Link } from "wouter";

interface DailyDropProps {
  dramas: Drama[];
}

export default function DailyDrop({ dramas }: DailyDropProps) {
  const newDramas = dramas.filter((d) => d.isNew);

  if (newDramas.length === 0) return null;

  return (
    <div className="px-4 py-6 space-y-4 overflow-visible">
      {/* Header with notification */}
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <h2 className="text-lg font-semibold text-foreground">
          Daily Drop
        </h2>
      </div>

      {/* Notification banner */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-primary/20 to-destructive/20 border border-primary/30">
        <p className="text-sm font-medium text-foreground">
          Tonight's Drop: <span className="font-display italic">{newDramas[0]?.title}</span>
        </p>
      </div>

      {/* Horizontal scrollable carousel */}
      <div className="overflow-x-auto overflow-y-visible scrollbar-hide -mx-4 px-4">
        <div className="flex gap-4 snap-x snap-mandatory py-4">
          {newDramas.map((drama) => (
            <Link key={drama.id} href={`/watch/${drama.id}`}>
              <div
                className="snap-start flex-shrink-0 w-72 group cursor-pointer"
                data-testid={`daily-drop-${drama.id}`}
              >
                <div className="relative rounded-lg overflow-hidden border-2 border-primary/50 shadow-lg transition-transform hover:scale-105">
                  <img
                    src={drama.thumbnail}
                    alt={drama.title}
                    className="w-full aspect-[9/16] object-cover"
                  />
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90" />
                  
                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center">
                      <Play className="w-8 h-8 text-primary-foreground fill-current ml-1" />
                    </div>
                  </div>
                  
                  {/* NEW badge */}
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-destructive text-destructive-foreground font-semibold">
                      NEW
                    </Badge>
                  </div>
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
                    <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                      {drama.genre}
                    </Badge>
                    <h3 className="font-display font-semibold text-white line-clamp-2">
                      {drama.title}
                    </h3>
                    <p className="text-xs text-white/70">
                      {drama.duration}s • {drama.series && `${drama.series} Ep ${drama.episode}`}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
