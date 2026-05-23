import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../src/store/useStore';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const router = useRouter();

  const handleLogin = () => {
    setLoading(true);
    // Mock login logic
    setTimeout(() => {
      login({ email, name: 'کاربر' });
      setLoading(false);
      router.replace('/(tabs)');
    }, 1500);
  };

  return (
    <SafeAreaView className="flex-1 bg-black p-6 justify-center">
      <Text className="text-white text-4xl font-bold mb-8 text-center">MovieBaz</Text>

      <View className="space-y-4">
        <TextInput
          className="bg-zinc-800 text-white p-4 rounded-md text-right"
          placeholder="ایمیل یا شماره موبایل"
          placeholderTextColor="#808080"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          className="bg-zinc-800 text-white p-4 rounded-md text-right mt-4"
          placeholder="رمز عبور"
          placeholderTextColor="#808080"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable
          onPress={handleLogin}
          className="bg-primary p-4 rounded-md mt-6 items-center"
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-lg">ورود</Text>
          )}
        </Pressable>
      </View>

      <Pressable
        onPress={() => router.replace('/(tabs)')}
        className="mt-6 items-center"
      >
        <Text className="text-zinc-400">ورود به عنوان مهمان</Text>
      </Pressable>
    </SafeAreaView>
  );
}
