import React from 'react';
import { View, Text, ScrollView, ActivityIndicator, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getDetails, getImageUrl } from '../../src/api/tmdb';
import { Image } from 'expo-image';
import { Play, ChevronRight } from 'lucide-react-native';
import { MovieSection } from '../../src/components/MovieSection';

export default function MovieDetailsScreen() {
  const { id, type } = useLocalSearchParams();
  const router = useRouter();

  const { data: movie, isLoading } = useQuery({
    queryKey: ['details', id, type],
    queryFn: () => getDetails(type as string, id as string),
  });

  if (isLoading) {
    return (
      <View className="flex-1 bg-black justify-center items-center">
        <ActivityIndicator color="#E50914" size="large" />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-black">
      <View className="h-64 w-full relative">
        <Image
          source={{ uri: getImageUrl(movie.backdrop_path, 'original') || '' }}
          className="w-full h-full"
          contentFit="cover"
        />
        <Pressable
          onPress={() => router.back()}
          className="absolute top-12 right-6 bg-black/50 p-2 rounded-full"
        >
          <ChevronRight size={24} color="white" />
        </Pressable>
      </View>

      <View className="p-4">
        <Text className="text-white text-3xl font-bold mb-2 text-right">
          {movie.title || movie.name}
        </Text>

        <View className="flex-row items-center justify-end mb-4">
          <Text className="text-green-500 font-bold mr-4">{Math.round(movie.vote_average * 10)}% امتیاز</Text>
          <Text className="text-zinc-400">{movie.release_date?.split('-')[0] || movie.first_air_date?.split('-')[0]}</Text>
        </View>

        <Pressable className="bg-white py-3 rounded-md flex-row items-center justify-center mb-4">
          <Play size={20} color="black" fill="black" />
          <Text className="text-black font-bold ml-2">پخش</Text>
        </Pressable>

        <Text className="text-white text-base leading-6 text-right mb-6">
          {movie.overview}
        </Text>

        {movie.similar?.results?.length > 0 && (
          <MovieSection title="عناوین مشابه" movies={movie.similar.results} />
        )}
      </View>
    </ScrollView>
  );
}
