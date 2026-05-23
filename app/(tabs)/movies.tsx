import React from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { getMovies } from '../../src/api/tmdb';
import { MovieCard } from '../../src/components/MovieCard';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MoviesScreen() {
  const { data: movies, isLoading } = useQuery({
    queryKey: ['movies'],
    queryFn: () => getMovies(),
  });

  if (isLoading) {
    return (
      <View className="flex-1 bg-black justify-center items-center">
        <ActivityIndicator color="#E50914" size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-black p-4">
      <Text className="text-white text-2xl font-bold mb-4 text-right">فیلم‌ها</Text>
      <FlatList
        data={movies}
        renderItem={({ item }) => (
          <View className="mb-4">
            <MovieCard movie={item} />
          </View>
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}
