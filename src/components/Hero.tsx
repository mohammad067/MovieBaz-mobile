import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Play, Plus, Info } from 'lucide-react-native';
import { getImageUrl } from '../api/tmdb';
import { Movie } from '../types';
import { Link } from 'expo-router';

interface HeroProps {
  movie: Movie;
}

export const Hero: React.FC<HeroProps> = ({ movie }) => {
  return (
    <View className="h-[550px] w-full relative">
      <Image
        source={{ uri: getImageUrl(movie.poster_path, 'original') || '' }}
        className="w-full h-full"
        contentFit="cover"
      />

      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.5)', 'rgba(0,0,0,0.9)', '#000']}
        className="absolute bottom-0 w-full h-64 justify-end pb-8 px-6"
      >
        <Text className="text-white text-3xl font-bold text-center mb-6" numberOfLines={2}>
          {movie.title || movie.name}
        </Text>

        <View className="flex-row-reverse items-center justify-center space-x-reverse space-x-6">
          <View className="items-center">
            <Plus stroke="white" size={24} />
            <Text className="text-white text-[10px] mt-1">لیست من</Text>
          </View>

          <Pressable className="bg-white flex-row-reverse items-center px-6 py-1.5 rounded-sm mx-4">
            <Play stroke="black" fill="black" size={20} />
            <Text className="text-black font-bold text-base mr-2">پخش</Text>
          </Pressable>

          <Link href={`/movie/${movie.id}?type=${movie.media_type}`} asChild>
            <Pressable className="items-center">
              <Info stroke="white" size={24} />
              <Text className="text-white text-[10px] mt-1">اطلاعات</Text>
            </Pressable>
          </Link>
        </View>
      </LinearGradient>
    </View>
  );
};
