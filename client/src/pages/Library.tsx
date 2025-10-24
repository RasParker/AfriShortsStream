import { useQuery } from "@tanstack/react-query";
import { type Drama } from "@shared/schema";
import { Download, Clock, Bookmark } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import BottomNavigation from "@/components/BottomNavigation";

export default function Library() {
  const { data: savedDramas } = useQuery<Drama[]>({
    queryKey: ["/api/saved-dramas"],
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-display font-bold text-foreground">
            Library
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        {/* Continue Watching */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">
              Continue Watching
            </h2>
          </div>
          
          <div className="text-center py-12 space-y-2">
            <Clock className="w-12 h-12 mx-auto text-muted-foreground opacity-50" />
            <p className="text-sm text-muted-foreground">
              No dramas in progress
            </p>
          </div>
        </section>

        {/* Saved for Later */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Bookmark className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">
              Saved for Later
            </h2>
          </div>
          
          {savedDramas && savedDramas.length > 0 ? (
            <div className="grid grid-cols-3 gap-2">
              {savedDramas.map((drama) => (
                <div
                  key={drama.id}
                  className="relative aspect-[9/16] rounded-md overflow-hidden cursor-pointer transition-transform hover:scale-105"
                  data-testid={`saved-${drama.id}`}
                >
                  <img
                    src={drama.thumbnail}
                    alt={drama.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 space-y-2">
              <Bookmark className="w-12 h-12 mx-auto text-muted-foreground opacity-50" />
              <p className="text-sm text-muted-foreground">
                No saved dramas yet
              </p>
            </div>
          )}
        </section>

        {/* Downloads Placeholder */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Download className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">
              Downloads
            </h2>
          </div>
          
          <div className="p-6 rounded-lg bg-gradient-to-r from-primary/10 to-destructive/10 border border-primary/20 text-center space-y-3">
            <Download className="w-12 h-12 mx-auto text-primary" />
            <h3 className="text-lg font-display font-semibold text-foreground">
              Offline Downloads Coming Soon
            </h3>
            <p className="text-sm text-muted-foreground">
              Watch your favorite dramas without internet connection
            </p>
            <Badge className="bg-muted text-muted-foreground">
              Coming Soon
            </Badge>
          </div>
        </section>
      </div>

      <BottomNavigation />
    </div>
  );
}
