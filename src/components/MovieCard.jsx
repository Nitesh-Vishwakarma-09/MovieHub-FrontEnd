import { Heart } from "lucide-react";

function MovieCard({
    movie,
    onMovieClick,
    onToggleFavorite,
    isFavorite,
}) {
    const favorite =
        typeof isFavorite === "function"
            ? isFavorite(movie._id)
            : Boolean(isFavorite);

    const handleMovieClick = () => {
        if (typeof onMovieClick === "function") {
            onMovieClick(movie);
        }
    };

    const handleFavoriteClick = (e) => {
        e.stopPropagation();

        if (typeof onToggleFavorite === "function") {
            onToggleFavorite(movie);
        }
    };

    return (
        <div
            onClick={handleMovieClick}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleMovieClick();
                }
            }}
            role="button"
            tabIndex={0}
            className="relative bg-black rounded-xl overflow-hidden shadow-lg hover:scale-105 hover:ring-1 hover:ring-red-600 transition duration-300 cursor-pointer"
        >
            <button
                type="button"
                onClick={handleFavoriteClick}
                aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
                className="absolute top-3 right-3 z-10 bg-black/70 p-2 rounded-full hover:bg-black transition"
            >
                <Heart
                    size={21}
                    className={favorite ? "text-red-500 fill-red-500" : "text-white"}
                />
            </button>

            <img
                src={
                    movie.poster && movie.poster !== "N/A"
                        ? movie.poster
                        : "https://placehold.co/300x450?text=No+Poster"
                }
                alt={movie.title || "Movie poster"}
                className="w-full h-80 object-cover"
            />

            <div className="p-4">
                <h2 className="text-white text-lg font-bold truncate">
                    {movie.title}
                </h2>

                <div className="flex justify-between items-center mt-3">
                    <span className="text-gray-400 text-sm">
                        {movie.year}
                    </span>

                    <span className="text-yellow-400 font-semibold">
                        ⭐ {movie.rating ?? "N/A"}/10
                    </span>
                </div>

                <p className="text-red-500 text-sm mt-3">
                    View Details →
                </p>
            </div>
        </div>
    );
}

export default MovieCard;