import { useQuery } from "@tanstack/react-query";
import { type Drama } from "@shared/schema";
import { Download, Clock, Bookmark } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import BottomNavigation from "@/components/BottomNavigation";

export default function Library() {
  const { data: savedDramas } = useQuery<Drama[]>({
    queryKey: ["/api/saved-dramas"],
  });

  // Mock Continue Watching data
  const continueWatching = [
    {
      id: "cw-1",
      title: "When Love Finds You",
      thumbnail: "/api/thumbnails/love",
      genre: "Love",
      progress: 65,
      duration: 95,
      watchedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    },
    {
      id: "cw-2",
      title: "The Hustle Chronicles",
      thumbnail: "/api/thumbnails/hustle",
      genre: "Hustle",
      progress: 42,
      duration: 110,
      watchedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    },
    {
      id: "cw-3",
      title: "Market Mishap",
      thumbnail: "/api/thumbnails/comedy",
      genre: "Comedy",
      progress: 88,
      duration: 102,
      watchedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    },
  ];

  // Mock Saved for Later data
  const mockSavedDramas = [
    {
      id: "saved-1",
      title: "Village Secrets",
      thumbnail: "/api/thumbnails/village",
      genre: "Village",
    },
    {
      id: "saved-2",
      title: "The Prayer Warrior",
      thumbnail: "/api/thumbnails/spiritual2",
      genre: "Spiritual",
    },
    {
      id: "saved-3",
      title: "Campus Confessions",
      thumbnail: "/api/thumbnails/campus",
      genre: "Campus",
    },
    {
      id: "saved-4",
      title: "First Date Disaster",
      thumbnail: "/api/thumbnails/romance",
      genre: "Love",
    },
    {
      id: "saved-5",
      title: "When Juju Backfires",
      thumbnail: "/api/thumbnails/spiritual",
      genre: "Spiritual",
    },
    {
      id: "saved-6",
      title: "The Second Wife",
      thumbnail: "/api/thumbnails/love2",
      genre: "Love",
    },
  ];

  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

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
          
          <div className="space-y-3">
            {continueWatching.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 p-3 rounded-lg bg-card hover-elevate active-elevate-2 cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="relative w-24 aspect-[9/16] rounded-md overflow-hidden flex-shrink-0">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  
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
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Watched {formatTimeAgo(item.watchedAt)}
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs bg-primary/20 text-primary">
                      {item.genre}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      {item.progress}% watched
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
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
          
          <div className="grid grid-cols-3 gap-2">
            {mockSavedDramas.map((drama) => (
              <div
                key={drama.id}
                className="relative aspect-[9/16] rounded-md overflow-hidden cursor-pointer transition-transform hover:scale-105 group"
                data-testid={`saved-${drama.id}`}
              >
                <img
                  src={drama.thumbnail}
                  alt={drama.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90" />
                
                {/* Title and genre on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-2 space-y-1">
                  <h3 className="text-xs font-semibold text-white line-clamp-2">
                    {drama.title}
                  </h3>
                  <Badge variant="secondary" className="text-xs bg-primary/20 text-primary border-primary/30">
                    {drama.genre}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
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
