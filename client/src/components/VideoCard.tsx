import { Heart, MessageCircle, Share2, Volume2, VolumeX } from "lucide-react";
import { type Drama } from "@shared/schema";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { formatNumber } from "@/lib/utils";
import { useLocation } from "wouter";

interface VideoCardProps {
  drama: Drama;
  onLike: () => void;
  onShare: () => void;
  isLiked: boolean;
}

export default function VideoCard({ drama, onLike, onShare, isLiked }: VideoCardProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [, setLocation] = useLocation();

  const handleCardClick = () => {
    setLocation(`/watch/${drama.id}`);
  };

  return (
    <div className="relative h-full w-full snap-start snap-always bg-black">
      {/* Video Thumbnail - in a real app, this would be a video element */}
      <div 
        className="absolute inset-0 cursor-pointer" 
        onClick={handleCardClick}
      >
        <img
          src={drama.thumbnail}
          alt={drama.title}
          className="w-full h-full object-cover"
          data-testid={`video-${drama.id}`}
        />
        
        {/* Gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
      </div>

      {/* Video metadata - bottom left */}
      <div className="absolute bottom-20 left-0 right-20 px-4 space-y-3">
        <div className="flex items-center gap-2">
          <Badge 
            variant="secondary" 
            className="bg-primary/20 text-primary border-primary/30 backdrop-blur-sm"
          >
            {drama.genre}
          </Badge>
          {drama.isNew && (
            <Badge 
              variant="secondary" 
              className="bg-destructive/20 text-destructive border-destructive/30 backdrop-blur-sm"
            >
              NEW
            </Badge>
          )}
        </div>
        
        <h2 className="text-xl md:text-2xl font-display font-semibold text-white line-clamp-2">
          {drama.title}
        </h2>
        
        <p className="text-sm text-white/80 line-clamp-2">
          {drama.description}
        </p>
        
        <div className="flex items-center gap-4 text-xs text-white/60">
          <span>{formatNumber(drama.views)} views</span>
          <span>{drama.duration}s</span>
          {drama.series && <span>{drama.series} • Ep {drama.episode}</span>}
        </div>
      </div>

      {/* Engagement buttons - right side */}
      <div className="absolute right-3 bottom-24 flex flex-col items-center gap-6 z-10">
        {/* Like button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onLike();
          }}
          data-testid={`button-like-${drama.id}`}
          className="flex flex-col items-center gap-1 group"
        >
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover-elevate active-elevate-2 transition-transform hover:scale-110">
            <Heart
              className={`w-7 h-7 transition-all ${
                isLiked ? "fill-primary text-primary" : "text-white"
              }`}
              strokeWidth={1.5}
            />
          </div>
          <span className="text-xs text-white font-medium">
            {formatNumber(drama.likes)}
          </span>
        </button>

        {/* Comment button */}
        <button
          data-testid={`button-comment-${drama.id}`}
          className="flex flex-col items-center gap-1 group"
        >
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover-elevate active-elevate-2 transition-transform hover:scale-110">
            <MessageCircle className="w-7 h-7 text-white" strokeWidth={1.5} />
          </div>
          <span className="text-xs text-white font-medium">
            {Math.floor(drama.likes / 3)}
          </span>
        </button>

        {/* Share button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onShare();
          }}
          data-testid={`button-share-${drama.id}`}
          className="flex flex-col items-center gap-1 group"
        >
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover-elevate active-elevate-2 transition-transform hover:scale-110">
            <Share2 className="w-7 h-7 text-white" strokeWidth={1.5} />
          </div>
        </button>

        {/* Mute toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsMuted(!isMuted);
          }}
          data-testid={`button-mute-${drama.id}`}
          className="mt-2"
        >
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover-elevate active-elevate-2 transition-transform hover:scale-110">
            {isMuted ? (
              <VolumeX className="w-6 h-6 text-white" strokeWidth={1.5} />
            ) : (
              <Volume2 className="w-6 h-6 text-white" strokeWidth={1.5} />
            )}
          </div>
        </button>
      </div>
    </div>
  );
}
