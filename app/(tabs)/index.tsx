import React from 'react';
import { ScrollView, View, ActivityIndicator, StatusBar, Text } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { getTrending, getPopularMovies, getNowPlayingMovies, getTopRatedMovies } from '../../src/api/tmdb';
import { Hero } from '../../src/components/Hero';
import { MovieSection } from '../../src/components/MovieSection';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const { data: trending, isLoading: loadingTrending, error: trendingError } = useQuery({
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

  const { data: topRated, isLoading: loadingTopRated } = useQuery({
    queryKey: ['topRated'],
    queryFn: () => getTopRatedMovies(),
  });

  if (loadingTrending || loadingPopular || loadingNowPlaying || loadingTopRated) {
    return (
      <View className="flex-1 bg-black justify-center items-center">
        <ActivityIndicator color="#E50914" size="large" />
      </View>
    );
  }

  if (trendingError) {
    return (
      <View className="flex-1 bg-black justify-center items-center p-4">
        <Text className="text-white text-center">خطا در دریافت اطلاعات. لطفا اتصال اینترنت خود را بررسی کنید.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {trending && trending[0] && <Hero movie={trending[0]} />}

        <View className="mt-[-60px] pb-10">
          <MovieSection title="ترند هفته" movies={trending || []} />
          <MovieSection title="در حال پخش" movies={nowPlaying || []} />
          <MovieSection title="محبوب‌ترین‌ها" movies={popular || []} />
          <MovieSection title="برترین‌ها" movies={topRated || []} />
        </View>
      </ScrollView>
    </View>
  );
}
