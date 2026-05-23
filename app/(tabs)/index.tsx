import React from 'react';
import { ScrollView, View, Text, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { getTrending, getPopularMovies, getNowPlayingMovies } from '../../src/api/tmdb';
import { Hero } from '../../src/components/Hero';
import { MovieSection } from '../../src/components/MovieSection';

export default function HomeScreen() {
  const { data: trending, isLoading: loadingTrending } = useQuery({
    queryKey: ['trending'],
    queryFn: () => getTrending(),
  });

  const { data: popular, isLoading: loadingPopular } = useQuery({
    queryKey: ['popular'],
    queryFn: () => getPopularMovies(),
  });

  const { data: nowPlaying, isLoading: loadingNowPlaying } = useQuery({
    queryKey: ['nowPlaying'],
    queryFn: () => getNowPlayingMovies(),
  });

  if (loadingTrending || loadingPopular || loadingNowPlaying) {
    return (
      <View className="flex-1 bg-black justify-center items-center">
        <ActivityIndicator color="#E50914" size="large" />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-black">
      {trending && trending[0] && <Hero movie={trending[0]} />}

      <View className="mt-4">
        <MovieSection title="در حال پخش" movies={nowPlaying || []} />
        <MovieSection title="محبوب‌ترین‌ها" movies={popular || []} />
        <MovieSection title="ترند هفته" movies={trending || []} />
      </View>
    </ScrollView>
  );
}
