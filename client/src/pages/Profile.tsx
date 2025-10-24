import { useQuery } from "@tanstack/react-query";
import { type Drama, type WatchHistory } from "@shared/schema";
import { User, Clock, Heart, Award, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatTimeAgo } from "@/lib/utils";
import BottomNavigation from "@/components/BottomNavigation";

export default function Profile() {
  const { data: watchHistory } = useQuery<WatchHistory[]>({
    queryKey: ["/api/watch-history"],
  });

  const { data: likedDramas } = useQuery<Drama[]>({
    queryKey: ["/api/liked-dramas"],
  });

  const stats = [
    {
      label: "Total Watched",
      value: watchHistory?.length || 0,
      icon: Clock,
    },
    {
      label: "Likes Given",
      value: likedDramas?.length || 0,
      icon: Heart,
    },
    {
      label: "Completed",
      value: watchHistory?.filter((w) => w.completed).length || 0,
      icon: Award,
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/10 to-background pt-8 pb-6 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-destructive flex items-center justify-center">
              <User className="w-10 h-10 text-white" strokeWidth={1.5} />
            </div>
            
            {/* User info */}
            <div>
              <h1 className="text-xl font-display font-bold text-foreground">
                Drama Lover
              </h1>
              <p className="text-sm text-muted-foreground">
                @dramalover_gh
              </p>
            </div>
          </div>

          {/* Settings button */}
          <button
            data-testid="button-settings"
            className="w-10 h-10 rounded-full bg-card flex items-center justify-center hover-elevate active-elevate-2"
          >
            <Settings className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="p-4 rounded-lg bg-card text-center space-y-2"
              >
                <Icon className="w-6 h-6 mx-auto text-primary" strokeWidth={1.5} />
                <div className="text-3xl font-display font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Watch History */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Watch History
          </h2>
          
          {watchHistory && watchHistory.length > 0 ? (
            <div className="space-y-3">
              {watchHistory.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 p-3 rounded-lg bg-card hover-elevate active-elevate-2 cursor-pointer"
                  data-testid={`history-${item.id}`}
                >
                  {/* Thumbnail */}
                  <div className="relative w-24 aspect-[9/16] rounded-md overflow-hidden flex-shrink-0">
                    <div className="w-full h-full bg-muted" />
                    
                    {/* Progress bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/50">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                  
                  {/* Details */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <h3 className="font-semibold text-foreground line-clamp-1">
                      Drama Title
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Watched {formatTimeAgo(new Date(item.watchedAt!))}
                    </p>
                    <div className="flex items-center gap-2">
                      {item.completed && (
                        <Badge variant="secondary" className="text-xs bg-primary/20 text-primary">
                          Completed
                        </Badge>
                      )}
                      {!item.completed && item.progress > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          {item.progress}% watched
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 space-y-2">
              <Clock className="w-12 h-12 mx-auto text-muted-foreground opacity-50" />
              <p className="text-sm text-muted-foreground">
                No watch history yet
              </p>
            </div>
          )}
        </section>

        {/* Liked Dramas */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-4">
            My Likes
          </h2>
          
          {likedDramas && likedDramas.length > 0 ? (
            <div className="grid grid-cols-3 gap-2">
              {likedDramas.map((drama) => (
                <div
                  key={drama.id}
                  className="relative aspect-[9/16] rounded-md overflow-hidden cursor-pointer transition-transform hover:scale-105"
                  data-testid={`liked-${drama.id}`}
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
              <Heart className="w-12 h-12 mx-auto text-muted-foreground opacity-50" />
              <p className="text-sm text-muted-foreground">
                No liked dramas yet
              </p>
            </div>
          )}
        </section>

        {/* Creator Mode Placeholder */}
        <section className="p-6 rounded-lg bg-gradient-to-r from-primary/10 to-destructive/10 border border-primary/20 text-center space-y-3">
          <h3 className="text-lg font-display font-semibold text-foreground">
            Creator Mode
          </h3>
          <p className="text-sm text-muted-foreground">
            Want to create your own micro dramas? Creator mode coming soon!
          </p>
          <Badge className="bg-muted text-muted-foreground">
            Coming Soon
          </Badge>
        </section>
      </div>

      <BottomNavigation />
    </div>
  );
}
