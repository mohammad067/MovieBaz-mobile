import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Play, Plus } from 'lucide-react-native';
import { getImageUrl } from '../api/tmdb';
import { Movie } from '../types';

interface HeroProps {
  movie: Movie;
}

export const Hero: React.FC<HeroProps> = ({ movie }) => {
  return (
    <View className="h-[500px] w-full relative">
      <Image
        source={{ uri: getImageUrl(movie.poster_path, 'original') || '' }}
        className="w-full h-full"
        contentFit="cover"
      />
      <View className="absolute bottom-0 w-full p-6 items-center">
        <Text className="text-white text-3xl font-bold text-center mb-4">
          {movie.title || movie.name}
        </Text>

        <View className="flex-row items-center space-x-4">
          <Pressable className="bg-white px-8 py-2 rounded-sm flex-row items-center">
            <Play size={20} color="black" fill="black" />
            <Text className="text-black font-bold ml-2">پخش</Text>
          </Pressable>

          <Pressable className="bg-zinc-800/80 px-8 py-2 rounded-sm flex-row items-center ml-4">
            <Plus size={20} color="white" />
            <Text className="text-white font-bold ml-2">لیست من</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};
