export const getFavorites = () => {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("favorites") || "[]");
};

export const saveFavorites = (favorites) => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
};

export const toggleFavorite = (movieId) => {
  const favorites = getFavorites();
  const updated = favorites.includes(movieId)
    ? favorites.filter((id) => id !== movieId)
    : [...favorites, movieId];
  saveFavorites(updated);
  return updated;
};

export const isFavorite = (movieId) => {
  return getFavorites().includes(movieId);
};