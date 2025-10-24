import { X, Link as LinkIcon, MessageCircle, Share } from "lucide-react";
import { SiWhatsapp, SiTiktok, SiInstagram } from "react-icons/si";
import { type Drama } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

interface ShareModalProps {
  drama: Drama;
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareModal({ drama, isOpen, onClose }: ShareModalProps) {
  const { toast } = useToast();

  if (!isOpen) return null;

  const shareUrl = `${window.location.origin}/watch/${drama.id}`;
  const shareText = `Check out "${drama.title}" on AfriShorts! 🎭`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Link copied!",
        description: "Share link copied to clipboard",
      });
      onClose();
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: drama.title,
          text: shareText,
          url: shareUrl,
        });
        onClose();
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          console.error("Share failed:", error);
        }
      }
    }
  };

  const handleWhatsApp = () => {
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
    window.open(whatsappUrl, "_blank");
    onClose();
  };

  const handleTikTok = () => {
    toast({
      title: "Coming Soon",
      description: "TikTok sharing will be available soon!",
    });
    onClose();
  };

  const handleInstagram = () => {
    toast({
      title: "Coming Soon",
      description: "Instagram sharing will be available soon!",
    });
    onClose();
  };

  const shareOptions = [
    { id: "copy", label: "Copy Link", icon: LinkIcon, action: handleCopyLink, color: "text-blue-400" },
    { id: "whatsapp", label: "WhatsApp", icon: SiWhatsapp, action: handleWhatsApp, color: "text-green-400" },
    { id: "tiktok", label: "TikTok", icon: SiTiktok, action: handleTikTok, color: "text-white" },
    { id: "instagram", label: "Instagram", icon: SiInstagram, action: handleInstagram, color: "text-pink-400" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal content */}
      <div className="relative w-full max-w-lg bg-zinc-900/95 backdrop-blur-xl rounded-t-3xl shadow-2xl animate-in slide-in-from-bottom-5 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <h3 className="text-lg font-semibold text-foreground">
            Share Drama
          </h3>
          <button
            onClick={onClose}
            data-testid="button-close-share"
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover-elevate active-elevate-2"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Drama info */}
        <div className="px-6 pb-4">
          <p className="text-sm text-muted-foreground line-clamp-1">
            {drama.title}
          </p>
        </div>

        {/* Share options grid */}
        <div className="px-6 pb-8 grid grid-cols-2 gap-3">
          {shareOptions.map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.id}
                onClick={option.action}
                data-testid={`share-${option.id}`}
                className="flex flex-col items-center gap-3 p-4 rounded-xl bg-white/5 hover-elevate active-elevate-2 transition-all"
              >
                <div className={`w-12 h-12 rounded-full bg-white/10 flex items-center justify-center ${option.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-foreground">
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Native share button (if available) */}
        {navigator.share && (
          <div className="px-6 pb-6">
            <button
              onClick={handleNativeShare}
              data-testid="share-native"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover-elevate active-elevate-2"
            >
              <Share className="w-5 h-5" />
              Share via...
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
