import React, { useState } from 'react';
import { View, TextInput, FlatList, Text, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { searchMulti } from '../../src/api/tmdb';
import { MovieCard } from '../../src/components/MovieCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search as SearchIcon } from 'lucide-react-native';

export default function SearchScreen() {
  const [query, setQuery] = useState('');

  const { data: results, isLoading } = useQuery({
    queryKey: ['search', query],
    queryFn: () => searchMulti(query),
    enabled: query.length > 2,
  });

  return (
    <SafeAreaView className="flex-1 bg-black p-4">
      <View className="flex-row items-center bg-zinc-800 rounded-md px-3 py-2 mb-6">
        <SearchIcon size={20} color="#808080" />
        <TextInput
          className="flex-1 text-white ml-2 text-right"
          placeholder="جستجوی فیلم، سریال..."
          placeholderTextColor="#808080"
          value={query}
          onChangeText={setQuery}
        />
      </View>

      {isLoading ? (
        <ActivityIndicator color="#E50914" />
      ) : (
        <FlatList
          data={results}
          renderItem={({ item }) => (
            <View className="mb-4">
              <MovieCard movie={item} />
            </View>
          )}
          keyExtractor={(item) => item.id.toString()}
          numColumns={3}
          ListEmptyComponent={
            query.length > 2 ? (
              <Text className="text-zinc-500 text-center">نتیجه‌ای یافت نشد</Text>
            ) : null
          }
        />
      )}
    </SafeAreaView>
  );
}
