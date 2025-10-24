import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { type Drama, type Genre } from "@shared/schema";
import GenreFilter from "@/components/GenreFilter";
import VideoCard from "@/components/VideoCard";
import DailyDrop from "@/components/DailyDrop";
import ShareModal from "@/components/ShareModal";
import BottomNavigation from "@/components/BottomNavigation";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Home() {
  const [selectedGenre, setSelectedGenre] = useState<Genre>("All");
  const [shareModalDrama, setShareModalDrama] = useState<Drama | null>(null);
  const [likedDramas, setLikedDramas] = useState<Set<string>>(new Set());

  const { data: dramas, isLoading } = useQuery<Drama[]>({
    queryKey: selectedGenre === "All" 
      ? ["/api/dramas"]
      : [`/api/dramas?genre=${selectedGenre}`],
  });

  const likeMutation = useMutation({
    mutationFn: async (dramaId: string) => {
      return apiRequest("POST", "/api/likes", {
        userId: "default-user",
        dramaId,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ 
        predicate: (query) => {
          const key = query.queryKey[0];
          return typeof key === 'string' && key.startsWith('/api/dramas');
        }
      });
    },
  });

  const handleLike = (dramaId: string) => {
    likeMutation.mutate(dramaId);
    setLikedDramas((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(dramaId)) {
        newSet.delete(dramaId);
      } else {
        newSet.add(dramaId);
      }
      return newSet;
    });
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-muted-foreground">Loading dramas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-background">
      {/* Genre filter at the top */}
      <GenreFilter
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
      />

      {/* Show Daily Drop section before the feed */}
      {selectedGenre === "All" && dramas && (
        <div className="bg-background">
          <DailyDrop dramas={dramas} />
        </div>
      )}

      {/* Video feed with snap scrolling */}
      <div className="snap-y snap-mandatory overflow-y-auto h-[calc(100vh-7.5rem)] scrollbar-hide">
        {dramas && dramas.length > 0 ? (
          dramas.map((drama) => (
            <div key={drama.id} className="h-[calc(100vh-7.5rem)]">
              <VideoCard
                drama={drama}
                isLiked={likedDramas.has(drama.id)}
                onLike={() => handleLike(drama.id)}
                onShare={() => setShareModalDrama(drama)}
              />
            </div>
          ))
        ) : (
          <div className="h-screen flex items-center justify-center px-4">
            <div className="text-center space-y-3">
              <p className="text-lg font-semibold text-foreground">
                No dramas in {selectedGenre}
              </p>
              <p className="text-sm text-muted-foreground">
                Try selecting a different genre
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Share modal */}
      {shareModalDrama && (
        <ShareModal
          drama={shareModalDrama}
          isOpen={!!shareModalDrama}
          onClose={() => setShareModalDrama(null)}
        />
      )}

      {/* Bottom navigation */}
      <BottomNavigation />
    </div>
  );
}
