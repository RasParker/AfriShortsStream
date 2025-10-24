import { useQuery } from "@tanstack/react-query";
import { type Drama } from "@shared/schema";
import { Search, Play, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatNumber } from "@/lib/utils";
import BottomNavigation from "@/components/BottomNavigation";
import { Link } from "wouter";

export default function Discover() {
  const { data: dramas, isLoading } = useQuery<Drama[]>({
    queryKey: ["/api/dramas"],
  });

  const trendingDramas = dramas?.filter((d) => d.isTrending) || [];
  const topInGhana = dramas?.slice(0, 6) || [];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
          <h1 className="text-2xl font-display font-bold text-foreground">
            Discover
          </h1>

          {/* Search bar - placeholder */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search dramas, genres, creators..."
              data-testid="input-search"
              className="w-full pl-10 pr-4 py-3 bg-card border border-card-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        {/* Trending Section */}
        {trendingDramas.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-destructive" />
              <h2 className="text-lg font-semibold text-foreground">
                Trending Now
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {trendingDramas.map((drama) => (
                <Link key={drama.id} href={`/watch/${drama.id}`}>
                  <div
                    className="group cursor-pointer"
                    data-testid={`trending-${drama.id}`}
                  >
                    <div className="relative rounded-lg overflow-hidden aspect-[9/16] shadow-lg transition-transform hover:scale-105">
                      <img
                        src={drama.thumbnail}
                        alt={drama.title}
                        className="w-full h-full object-cover"
                      />

                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90" />

                      {/* Play button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center">
                          <Play className="w-7 h-7 text-primary-foreground fill-current ml-1" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-3 space-y-1">
                        <Badge
                          variant="secondary"
                          className="bg-primary/20 text-primary border-primary/30 text-xs"
                        >
                          {drama.genre}
                        </Badge>
                        <h3 className="text-sm font-display font-semibold text-white line-clamp-2">
                          {drama.title}
                        </h3>
                        <p className="text-xs text-white/70">
                          {formatNumber(drama.views)} views
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Top in Ghana Section */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Top in Ghana 🇬🇭
          </h2>

          <div className="space-y-3">
            {topInGhana.map((drama, index) => (
              <Link key={drama.id} href={`/watch/${drama.id}`}>
                <div
                  className="flex gap-3 p-3 rounded-lg bg-card hover-elevate active-elevate-2 cursor-pointer"
                  data-testid={`top-ghana-${drama.id}`}
                >
                  {/* Ranking number */}
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold text-sm flex-shrink-0">
                    {index + 1}
                  </div>

                  {/* Thumbnail */}
                  <div className="relative w-24 aspect-[9/16] rounded-md overflow-hidden flex-shrink-0">
                    <img
                      src={drama.thumbnail}
                      alt={drama.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <h3 className="font-semibold text-foreground line-clamp-1">
                      {drama.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {drama.description}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{formatNumber(drama.views)} views</span>
                      <span>•</span>
                      <span>{formatNumber(drama.likes)} likes</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      <BottomNavigation />
    </div>
  );
}