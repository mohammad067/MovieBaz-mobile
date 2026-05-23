import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Star } from 'lucide-react-native';
import { getImageUrl } from '../api/tmdb';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const scale = useSharedValue(1);
  const year = (movie.release_date || movie.first_air_date)?.split('-')[0];
  const rating = Math.round(movie.vote_average * 10) / 10;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  return (
    <Link href={`/movie/${movie.id}?type=${movie.media_type}`} asChild>
      <AnimatedPressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={animatedStyle}
        className="mr-3 w-[110px]"
      >
        <View className="relative shadow-lg shadow-black">
          <Image
            source={{ uri: getImageUrl(movie.poster_path, 'w342') || '' }}
            className="w-full h-[160px] rounded-md"
            contentFit="cover"
            transition={200}
          />
          <View className="absolute top-1 left-1 bg-black/60 px-1.5 py-0.5 rounded-sm flex-row items-center">
            <Star stroke="#FFD700" fill="#FFD700" size={10} />
            <Text className="text-white text-[9px] font-bold ml-1">{rating}</Text>
          </View>
        </View>

        <Text className="text-zinc-100 text-[11px] mt-2 font-bold text-right" numberOfLines={1}>
          {movie.title || movie.name}
        </Text>
        <Text className="text-zinc-500 text-[9px] text-right">
          {year}
        </Text>
      </AnimatedPressable>
    </Link>
  );
};
