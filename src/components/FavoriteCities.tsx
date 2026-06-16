import { Star, Trash2 } from 'lucide-react';

interface FavoriteCitiesProps {
  favorites: string[];
  currentCityName: string | undefined;
  onSelect: (city: string) => void;
  onRemove: (city: string) => void;
  onAdd: (city: string) => void;
}

export default function FavoriteCities({
  favorites,
  currentCityName,
  onSelect,
  onRemove,
  onAdd
}: FavoriteCitiesProps) {
  const isCurrentFavorite = currentCityName 
    ? favorites.some(fav => fav.toLowerCase() === currentCityName.toLowerCase())
    : false;

  const handleFavoriteToggle = () => {
    if (!currentCityName) return;
    if (isCurrentFavorite) {
      onRemove(currentCityName);
    } else {
      onAdd(currentCityName);
    }
  };

  return (
    <div id="favorite-cities-section" className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <Star size={18} className="text-amber-500 fill-amber-500 animate-pulse" />
          Favorite Destinations
        </h3>

        {currentCityName && (
          <button
            id="toggle-fav-btn"
            onClick={handleFavoriteToggle}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold font-sans uppercase tracking-wider transition-all duration-300 shadow-sm border border-transparent cursor-pointer ${
              isCurrentFavorite
                ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 border-amber-500/20'
                : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-350 border-slate-200/50 dark:border-slate-700/50'
            }`}
          >
            <Star size={14} className={isCurrentFavorite ? 'fill-amber-500 text-amber-500' : ''} />
            {isCurrentFavorite ? 'Favorited' : 'Bookmark City'}
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="p-6 text-center border-2 border-dashed border-slate-200 dark:border-white/10 rounded-2xl bg-white/30 dark:bg-white/5 backdrop-blur-md">
          <p className="text-sm text-slate-400 dark:text-slate-500 italic">
            You don't have any bookmarks saved. Search for an area above of interest and bookmark it!
          </p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {favorites.map((city, idx) => {
            const isCurrentActive = currentCityName?.toLowerCase() === city.toLowerCase();
            return (
              <div 
                key={`${city}-${idx}`}
                className={`inline-flex items-center gap-1.5 pl-3.5 pr-2 py-1.5 rounded-xl border transition-all duration-300 group ${
                  isCurrentActive 
                    ? 'bg-indigo-500/10 border-indigo-500 text-indigo-700 dark:text-indigo-400 font-bold shadow-sm' 
                    : 'bg-white/60 dark:bg-white/5 border-slate-200/60 dark:border-white/10 hover:border-slate-400/55 dark:hover:border-white/20 hover:bg-white dark:hover:bg-white/10'
                }`}
              >
                <button
                  onClick={() => onSelect(city)}
                  title={`View weather for ${city}`}
                  className={`text-xs font-semibold cursor-pointer outline-none select-none transition-colors py-0.5 ${
                    isCurrentActive ? 'text-indigo-650 dark:text-indigo-300' : 'text-slate-700 dark:text-slate-300 hover:text-indigo-505 dark:hover:text-indigo-400'
                  }`}
                >
                  {city}
                </button>
                <button
                  onClick={() => onRemove(city)}
                  title={`Remove ${city} from favorites`}
                  className="p-1 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer transition-all opacity-40 group-hover:opacity-100"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
