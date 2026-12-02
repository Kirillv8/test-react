import { useEffect, useState } from "react";
import Header from "@widgets/header/ui/Header";
import Filters from "@widgets/filters/ui/Filters";
import Pagination from "@shared/ui/pagination/Pagination";
import { getMoviesApi } from "@shared/api/movies";
import "@pages/main/ui/mainPage.css";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const MAX_TMDB_PAGES = 500;

const MainPage = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadMovies = async () => {
      setIsLoading(true);
      setError("");

      try {
        const data = await getMoviesApi({ page });
        if (isMounted) {
          setMovies(Array.isArray(data?.results) ? data.results : []);
          const apiTotalPages = Number(data?.total_pages) || 1;
          setTotalPages(Math.min(apiTotalPages, MAX_TMDB_PAGES));
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Не удалось загрузить фильмы");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadMovies();

    return () => {
      isMounted = false;
    };
  }, [page]);

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) return;
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="main-page">
      <Header />
      <div className="main-page__layout">
        <aside className="main-page__sidebar">
          <Filters />
        </aside>
        <main className="main-page__content">
          <div className="movies-grid">
            {isLoading &&
              Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="movie-card movie-card--skeleton">
                  <div className="skeleton-box skeleton-poster" />
                  <div className="skeleton-box skeleton-title" />
                  <div className="skeleton-box skeleton-meta" />
                </div>
              ))}

            {error && <p style={{ color: "#ff6b6b" }}>Ошибка: {error}</p>}

            {!isLoading && !error && movies.length === 0 && (
              <p style={{ color: "white" }}>Фильмы не найдены.</p>
            )}

            {!isLoading &&
              !error &&
              movies.map((movie) => (
                <article key={movie.id} className="movie-card">
                  {movie.poster_path ? (
                    <img
                      src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                      alt={movie.title || movie.original_title}
                      style={{
                        width: "100%",
                        borderRadius: "8px",
                        display: "block",
                      }}
                    />
                  ) : null}
                  <h3 style={{ color: "white", marginTop: "8px" }}>
                    {movie.title || movie.original_title}
                  </h3>
                  {movie.release_date && (
                    <p style={{ color: "#aaa", fontSize: "14px" }}>
                      {movie.release_date.slice(0, 4)} • ★{" "}
                      {Number(movie.vote_average || 0).toFixed(1)}
                    </p>
                  )}
                </article>
              ))}
          </div>

          <div
            className="main-page__pagination"
            style={{
              display: "flex",
              justifyContent: "flex-start",
              width: "100%",
            }}
          >
            <div style={{ marginLeft: "0", textAlign: "left" }}>
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainPage;
