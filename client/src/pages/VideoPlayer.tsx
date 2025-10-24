import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { type Drama } from "@shared/schema";
import { ArrowLeft, Play, Heart, MessageCircle, Share2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/utils";
import { useState } from "react";
import ShareModal from "@/components/ShareModal";

export default function VideoPlayer() {
  const [, params] = useRoute("/watch/:id");
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const { data: drama, isLoading } = useQuery<Drama>({
    queryKey: ["/api/dramas", params?.id],
    enabled: !!params?.id,
  });

  const { data: recommendedDramas } = useQuery<Drama[]>({
    queryKey: ["/api/dramas/recommended", params?.id],
    enabled: !!params?.id,
  });

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!drama) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-3">
          <p className="text-lg font-semibold text-foreground">
            Drama not found
          </p>
          <Link href="/">
            <Button>
              Go Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Back button */}
      <div className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <Link href="/">
            <button
              data-testid="button-back"
              className="flex items-center gap-2 text-foreground hover-elevate active-elevate-2 p-2 rounded-lg"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>
          </Link>
        </div>
      </div>

      {/* Video player */}
      <div className="max-w-lg mx-auto">
        <div className="relative aspect-[9/16] bg-black">
          <img
            src={drama.thumbnail}
            alt={drama.title}
            className="w-full h-full object-cover"
          />
          
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              data-testid="button-play-video"
              className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center hover:scale-110 transition-transform shadow-2xl"
            >
              <Play className="w-10 h-10 text-primary-foreground fill-current ml-1" />
            </button>
          </div>

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/30">
            <div className="h-full bg-primary w-0" />
          </div>
        </div>

        {/* Video details */}
        <div className="px-4 py-6 space-y-6">
          {/* Title and metadata */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge className="bg-primary/20 text-primary border-primary/30">
                {drama.genre}
              </Badge>
              {drama.isNew && (
                <Badge className="bg-destructive/20 text-destructive border-destructive/30">
                  NEW
                </Badge>
              )}
            </div>

            <h1 className="text-2xl font-display font-bold text-foreground">
              {drama.title}
            </h1>

            <p className="text-sm text-muted-foreground">
              {drama.description}
            </p>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>{formatNumber(drama.views)} views</span>
              <span>•</span>
              <span>{drama.duration} seconds</span>
              {drama.series && (
                <>
                  <span>•</span>
                  <span>{drama.series} Ep {drama.episode}</span>
                </>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-3 gap-3">
            <Button
              variant="outline"
              onClick={() => setIsLiked(!isLiked)}
              data-testid="button-like-player"
              className={isLiked ? "border-primary text-primary" : ""}
            >
              <Heart
                className={`w-5 h-5 ${isLiked ? "fill-primary" : ""}`}
                strokeWidth={1.5}
              />
              {formatNumber(drama.likes + (isLiked ? 1 : 0))}
            </Button>

            <Button variant="outline" data-testid="button-comment-player">
              <MessageCircle className="w-5 h-5" strokeWidth={1.5} />
              {Math.floor(drama.likes / 3)}
            </Button>

            <Button
              variant="outline"
              onClick={() => setShareModalOpen(true)}
              data-testid="button-share-player"
            >
              <Share2 className="w-5 h-5" strokeWidth={1.5} />
              Share
            </Button>
          </div>

          {/* Next Episode button */}
          {drama.series && (
            <Button
              className="w-full"
              size="lg"
              data-testid="button-next-episode"
            >
              Next Episode
              <ArrowLeft className="w-5 h-5 rotate-180 ml-2" />
            </Button>
          )}

          {/* Recommended dramas */}
          {recommendedDramas && recommendedDramas.length > 0 && (
            <section className="pt-4">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Recommended for You
              </h2>

              <div className="overflow-x-auto scrollbar-hide -mx-4 px-4">
                <div className="flex gap-3">
                  {recommendedDramas.map((recDrama) => (
                    <Link key={recDrama.id} href={`/watch/${recDrama.id}`}>
                      <div
                        className="flex-shrink-0 w-40 cursor-pointer group"
                        data-testid={`recommended-${recDrama.id}`}
                      >
                        <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg transition-transform hover:scale-105">
                          <img
                            src={recDrama.thumbnail}
                            alt={recDrama.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
                          
                          {/* Play icon on hover */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center">
                              <Play className="w-5 h-5 text-primary-foreground fill-current ml-0.5" />
                            </div>
                          </div>
                        </div>

                        <h3 className="mt-2 text-sm font-semibold text-foreground line-clamp-2">
                          {recDrama.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {formatNumber(recDrama.views)} views
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {shareModalOpen && (
        <ShareModal
          drama={drama}
          isOpen={shareModalOpen}
          onClose={() => setShareModalOpen(false)}
        />
      )}
    </div>
  );
}
