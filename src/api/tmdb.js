const API_KEY = "9c4e80653ec682434a01a80d03587bb5";
const BASE_URL = "https://api.themoviedb.org/3";

// Trending Movies
export const fetchTrendingMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`
  );

  const data = await response.json();
  return data.results || [];
};

// Top Rated Movies
export const fetchTopRatedMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`
  );

  const data = await response.json();
  return data.results || [];
};

// Popular Movies
export const fetchPopularMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`
  );

  const data = await response.json();
  return data.results || [];
};

// Movie Details
export const fetchMovieById = async ({ queryKey }) => {
  const id = queryKey[1];

  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
  );

  const data = await response.json();
  return data;
};

// 🔍 Search Movies
export const searchMovies = async ({ queryKey }) => {
  const query = queryKey[1];

  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
  );

  const data = await response.json();
  return data.results || [];
};
export const fetchMovieVideos = async ({ queryKey }) => {
  const id = queryKey[1];

  const response = await fetch(
    `${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}`
  );

  const data = await response.json();

  const trailer = data.results.find(
    (video) => video.type === "Trailer" && video.site === "YouTube"
  );

  return trailer ? trailer.key : null;
};
