import React from 'react';
import { View, Text, ScrollView, ActivityIndicator, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getDetails, getImageUrl } from '../../src/api/tmdb';
import { Image } from 'expo-image';
import { Play, Plus, Share2, ChevronRight, Star } from 'lucide-react-native';
import { MovieSection } from '../../src/components/MovieSection';
import { LinearGradient } from 'expo-linear-gradient';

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

  const year = (movie.release_date || movie.first_air_date)?.split('-')[0];
  const rating = Math.round(movie.vote_average * 10) / 10;
  const runtime = movie.runtime ? `${movie.runtime} دقیقه` : movie.number_of_seasons ? `${movie.number_of_seasons} فصل` : '';

  return (
    <ScrollView className="flex-1 bg-black" showsVerticalScrollIndicator={false}>
      <View className="h-64 w-full relative">
        <Image
          source={{ uri: getImageUrl(movie.backdrop_path, 'original') || '' }}
          className="w-full h-full"
          contentFit="cover"
        />
        <LinearGradient
          colors={['rgba(0,0,0,0.4)', 'transparent', 'transparent', 'rgba(0,0,0,0.8)']}
          className="absolute inset-0"
        />
        <Pressable
          onPress={() => router.back()}
          className="absolute top-12 right-6 bg-black/50 p-2 rounded-full"
        >
          <ChevronRight stroke="white" size={24} />
        </Pressable>
      </View>

      <View className="p-5">
        <Text className="text-white text-3xl font-bold mb-4 text-right">
          {movie.title || movie.name}
        </Text>

        <View className="flex-row-reverse items-center mb-6">
          <Text className="text-green-500 font-bold ml-4">{year}</Text>
          <View className="bg-zinc-800 px-2 py-0.5 rounded-sm ml-4">
            <Text className="text-zinc-300 text-xs">13+</Text>
          </View>
          <Text className="text-zinc-400 text-sm ml-4">{runtime}</Text>
          <View className="flex-row-reverse items-center">
            <Star stroke="#FFD700" fill="#FFD700" size={14} />
            <Text className="text-zinc-300 text-sm mr-1">{rating}</Text>
          </View>
        </View>

        <Pressable className="bg-white py-2.5 rounded-sm flex-row-reverse items-center justify-center mb-3">
          <Play stroke="black" fill="black" size={20} />
          <Text className="text-black font-bold text-lg mr-2">پخش</Text>
        </Pressable>

        <Pressable className="bg-zinc-800 py-2.5 rounded-sm flex-row-reverse items-center justify-center mb-6">
          <Plus stroke="white" size={20} />
          <Text className="text-white font-bold text-lg mr-2">لیست من</Text>
        </Pressable>

        <Text className="text-zinc-300 text-base leading-6 text-right mb-8">
          {movie.overview}
        </Text>

        <View className="flex-row-reverse justify-around mb-10 border-t border-zinc-800 pt-6">
          <View className="items-center">
            <Plus stroke="white" size={28} />
            <Text className="text-zinc-500 text-[10px] mt-1">لیست من</Text>
          </View>
          <View className="items-center">
            <Star stroke="white" size={28} />
            <Text className="text-zinc-500 text-[10px] mt-1">امتیاز</Text>
          </View>
          <View className="items-center">
            <Share2 stroke="white" size={28} />
            <Text className="text-zinc-500 text-[10px] mt-1">اشتراک</Text>
          </View>
        </View>

        {movie.similar?.results?.length > 0 && (
          <MovieSection title="عناوین مشابه" movies={movie.similar.results} />
        )}
      </View>
    </ScrollView>
  );
}
