import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Feather from 'react-native-vector-icons/Feather';
import { LoadingScreen } from '@/components/LoadingScreen';
import { LoginScreen } from '@/features/auth/screens/LoginScreen';
import { ProfileScreen } from '@/features/auth/screens/ProfileScreen';
import { RegisterScreen } from '@/features/auth/screens/RegisterScreen';
import { selectFavouriteCount } from '@/features/favourites/redux/favouritesSelectors';
import { FavouritesScreen } from '@/features/favourites/screens/FavouritesScreen';
import { HomeScreen } from '@/features/recipes/screens/HomeScreen';
import { RecipeDetailScreen } from '@/features/recipes/screens/RecipeDetailScreen';
import { useAppSelector } from '@/redux/hooks';
import { useTheme } from '@/theme/ThemeContext';
import type {
  AuthStackParamList,
  BottomTabParamList,
  HomeStackParamList,
} from './types';

const AuthStackNav = createNativeStackNavigator<AuthStackParamList>();
const HomeStackNav = createNativeStackNavigator<HomeStackParamList>();
const TabNav = createBottomTabNavigator<BottomTabParamList>();

function tabIcon(name: string) {
  return ({ color, size }: { color: string; size: number }) => (
    <Feather name={name} size={size} color={color} />
  );
}

function AuthStack() {
  return (
    <AuthStackNav.Navigator screenOptions={{ headerShown: false }}>
      <AuthStackNav.Screen name="Login" component={LoginScreen} />
      <AuthStackNav.Screen
        name="Register"
        component={RegisterScreen}
        options={{ headerShown: true, title: 'Register' }}
      />
    </AuthStackNav.Navigator>
  );
}

function HomeStack() {
  const { colors } = useTheme();
  return (
    <HomeStackNav.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
      }}>
      <HomeStackNav.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Rasa Recipes' }}
      />
      <HomeStackNav.Screen
        name="RecipeDetail"
        component={RecipeDetailScreen}
        options={{ title: 'Recipe Details' }}
      />
    </HomeStackNav.Navigator>
  );
}

function BottomTabs() {
  const { colors } = useTheme();
  const favCount = useAppSelector(selectFavouriteCount);
  const badge = favCount > 99 ? '99+' : favCount > 0 ? favCount : undefined;

  return (
    <TabNav.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
      }}>
      <TabNav.Screen
        name="HomeTab"
        component={HomeStack}
        options={{
          headerShown: false,
          title: 'Home',
          tabBarIcon: tabIcon('home'),
        }}
      />
      <TabNav.Screen
        name="FavouritesTab"
        component={FavouritesScreen}
        options={{
          title: 'Favourites',
          tabBarBadge: badge,
          tabBarIcon: tabIcon('heart'),
        }}
      />
      <TabNav.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: tabIcon('user'),
        }}
      />
    </TabNav.Navigator>
  );
}

export function AppNavigator() {
  const { token, restoring } = useAppSelector(s => s.auth);

  if (restoring) {
    return <LoadingScreen label="Restoring session..." />;
  }

  return (
    <NavigationContainer>
      {token ? <BottomTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
