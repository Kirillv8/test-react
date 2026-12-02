import { apiInstance } from "./base";

export const getMoviesApi = async ({
  page = 1,
  sortBy = "popularity.desc",
  genreIds = [],
} = {}) => {
  const params = new URLSearchParams({
    language: "ru-RU",
    page: String(page),
    sort_by: sortBy,
  });

  if (genreIds.length > 0) {
    params.set("with_genres", genreIds.join(","));
  }

  return apiInstance(`/discover/movie?${params.toString()}`);
};
