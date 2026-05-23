import { Movie } from '../types';

export const normalizeMovie = (item: any): Movie => {
  return {
    id: item.id,
    title: item.title || item.name,
    overview: item.overview,
    poster_path: item.poster_path,
    backdrop_path: item.backdrop_path,
    vote_average: item.vote_average,
    release_date: item.release_date || item.first_air_date,
    media_type: item.media_type || (item.title ? 'movie' : 'tv'),
  };
};
