import { genres, type Genre } from "@shared/schema";

interface GenreFilterProps {
  selectedGenre: Genre;
  onGenreChange: (genre: Genre) => void;
}

export default function GenreFilter({ selectedGenre, onGenreChange }: GenreFilterProps) {
  return (
    <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-lg mx-auto overflow-x-auto scrollbar-hide">
        <div className="flex gap-2 px-4 py-3">
          {genres.map((genre) => {
            const isActive = selectedGenre === genre;
            
            return (
              <button
                key={genre}
                onClick={() => onGenreChange(genre)}
                data-testid={`genre-${genre.toLowerCase()}`}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "border border-primary text-primary hover-elevate"
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
