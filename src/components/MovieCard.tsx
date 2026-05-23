import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { getImageUrl } from '../api/tmdb';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <Link href={`/movie/${movie.id}?type=${movie.media_type}`} asChild>
      <Pressable className="mr-3 w-32">
        <Image
          source={{ uri: getImageUrl(movie.poster_path, 'w342') || '' }}
          className="w-full h-48 rounded-md"
          contentFit="cover"
          transition={200}
        />
        <Text className="text-white text-xs mt-1 font-bold" numberOfLines={1}>
          {movie.title || movie.name}
        </Text>
      </Pressable>
    </Link>
  );
};
