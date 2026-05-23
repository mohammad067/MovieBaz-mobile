import React from 'react';
import { View, Text, FlatList, I18nManager } from 'react-native';
import { MovieCard } from './MovieCard';
import { Movie } from '../types';

interface MovieSectionProps {
  title: string;
  movies: Movie[];
}

export const MovieSection: React.FC<MovieSectionProps> = ({ title, movies }) => {
  return (
    <View className="mb-6">
      <Text className="text-white text-xl font-bold px-4 mb-3 text-right">{title}</Text>
      <FlatList
        data={movies}
        renderItem={({ item }) => <MovieCard movie={item} />}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        inverted={I18nManager.isRTL}
      />
    </View>
  );
};
