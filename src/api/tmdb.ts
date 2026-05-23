import axios from 'axios';
import { Movie } from '../types';

const BASE_URL = "https://api.themoviedb.org/3";
// In a real app, this should be in an environment variable
// Since I don't have the user's .env, I'll assume they will provide it or I'll use a placeholder
// For now, I'll use a constant but mention it.
const API_KEY = "PLACEHOLDER_API_KEY";

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'fa-IR', // Support Persian
  },
});

async function fetchFromTMDB(endpoint: string, page = 1) {
  const { data } = await tmdbApi.get(endpoint, {
    params: { page },
  });
  return data.results;
}

function addMediaType(items: any[], type: 'movie' | 'tv'): Movie[] {
  return items.map((item) => ({
    ...item,
    media_type: item.media_type || type,
  }));
}

export async function getPopularMovies(): Promise<Movie[]> {
  const data = await fetchFromTMDB("/movie/popular");
  return addMediaType(data, "movie");
}

export async function getTopRatedMovies(): Promise<Movie[]> {
  const data = await fetchFromTMDB("/movie/top_rated");
  return addMediaType(data, "movie");
}

export async function getNowPlayingMovies(): Promise<Movie[]> {
  const [movies, tv] = await Promise.all([
    fetchFromTMDB("/movie/now_playing"),
    fetchFromTMDB("/tv/on_the_air"),
  ]);

  const combined = [...movies, ...tv];

  const sorted = combined.sort((a, b) => {
    const dateA = new Date(a.release_date || a.first_air_date || 0).getTime();
    const dateB = new Date(b.release_date || b.first_air_date || 0).getTime();
    return dateB - dateA;
  });

  return sorted.map((item) => ({
    ...item,
    media_type: item.media_type || (item.title ? "movie" : "tv"),
  }));
}

export async function getTvShows(page = 1): Promise<Movie[]> {
  const [page1, page2] = await Promise.all([
    fetchFromTMDB(`/discover/tv`, page * 2 - 1),
    fetchFromTMDB(`/discover/tv`, page * 2),
  ]);

  const combined = [...page1, ...page2].slice(0, 30);
  return addMediaType(combined, "tv");
}

export async function getMovies(page = 1): Promise<Movie[]> {
  const [page1, page2] = await Promise.all([
    fetchFromTMDB(`/discover/movie`, page * 2 - 1),
    fetchFromTMDB(`/discover/movie`, page * 2),
  ]);

  const combined = [...page1, ...page2].slice(0, 30);
  return addMediaType(combined, "movie");
}

export async function searchMulti(query: string): Promise<Movie[]> {
  if (!query.trim()) return [];

  const { data } = await tmdbApi.get('/search/multi', {
    params: { query },
  });

  return data.results.filter(
    (item: any) => item.media_type === "movie" || item.media_type === "tv"
  );
}

export async function getTrending(timeWindow: string = "week"): Promise<Movie[]> {
  const data = await fetchFromTMDB(`/trending/all/${timeWindow}`);

  const filtered = data.filter((item: any) => item.backdrop_path);

  return filtered.map((item: any) => ({
    ...item,
    media_type: item.media_type || (item.title ? "movie" : "tv"),
  }));
}

export async function getDetails(type: string, id: string | number) {
  const { data } = await tmdbApi.get(`/${type}/${id}`, {
    params: {
      append_to_response: 'credits,videos,similar,images',
    },
  });
  return data;
}

export const getImageUrl = (path: string, size: string = 'w500') =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
