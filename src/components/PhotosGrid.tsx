import { type Photo } from "../types/apiResponseType";
import React, {
  useCallback,
  useMemo,
  useState,
  useReducer,
  useEffect,
} from "react";
import { getItem, setItem } from "../utils/localStorage";

interface FavouriteState {
  favourites: string[];
}

type FavouriteAction = { type: "TOGGLE_FAV"; payload: string };

function initializer() {
  const storedFavourites = getItem("favourites");

  if (storedFavourites && Array.isArray(storedFavourites)) {
    return { favourites: storedFavourites };
  }

  return { favourites: [] };
}

const initialState: FavouriteState = initializer();

function favouritesReducer(
  state: FavouriteState,
  action: FavouriteAction,
): FavouriteState {
  switch (action.type) {
    case "TOGGLE_FAV": {
      const exists = state.favourites.includes(action.payload);

      return {
        favourites: exists
          ? state.favourites.filter((id) => id !== action.payload)
          : [...state.favourites, action.payload],
      };
    }

    default:
      return state;
  }
}

export default function PhotosGrid({ photos }: { photos: Photo[] }) {
  const [search, setSearch] = useState<string>("");

  const [state, dispatch] = useReducer(favouritesReducer, initialState);

  // Persist favourites whenever they change
  useEffect(() => {
    setItem("favourites", state.favourites);
  }, [state.favourites]);

  const handleSearch = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setSearch(event.target.value);
    },
    [],
  );

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase()),
    );
  }, [photos, search]);

  const toggleFavourite = useCallback((id: string) => {
    dispatch({ type: "TOGGLE_FAV", payload: id });
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by author..."
          value={search}
          onChange={handleSearch}
          className="w-full p-3 rounded-lg bg-gray-900 text-white border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredPhotos.map((photo) => {
          const isFavourite = state.favourites.includes(photo.id);

          return (
            <div
              key={photo.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={photo.download_url}
                alt={photo.author}
                className="w-full h-48 object-cover"
                loading="lazy"
              />

              <div className="flex justify-between items-center p-4">
                <p className="font-medium text-gray-700">{photo.author}</p>

                <button
                  onClick={() => toggleFavourite(photo.id)}
                  className="text-xl transition-transform hover:scale-110"
                >
                  {isFavourite ? "❤️" : "🤍"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
