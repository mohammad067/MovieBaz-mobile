import { Tabs } from 'expo-router';
import { Home, PlaySquare, Tv, Search } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#000',
          borderTopWidth: 0,
        },
        tabBarActiveTintColor: '#E50914',
        tabBarInactiveTintColor: '#808080',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'خانه',
          tabBarIcon: ({ color }) => <Home size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="movies"
        options={{
          title: 'فیلم‌ها',
          tabBarIcon: ({ color }) => <PlaySquare size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="series"
        options={{
          title: 'سریال‌ها',
          tabBarIcon: ({ color }) => <Tv size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'جستجو',
          tabBarIcon: ({ color }) => <Search size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
