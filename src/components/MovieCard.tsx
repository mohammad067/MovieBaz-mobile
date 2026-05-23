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
      <Pressable className="mr-3 w-[110px]">
        <View className="shadow-lg shadow-black">
          <Image
            source={{ uri: getImageUrl(movie.poster_path, 'w342') || '' }}
            className="w-full h-[160px] rounded-sm"
            contentFit="cover"
            transition={200}
          />
        </View>
        <Text className="text-zinc-300 text-[10px] mt-1.5 font-medium text-right" numberOfLines={1}>
          {movie.title || movie.name}
        </Text>
      </Pressable>
    </Link>
  );
};
