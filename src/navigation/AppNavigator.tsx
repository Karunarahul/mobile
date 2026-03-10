import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { COLORS } from '../constants/theme';
import { RootStackParamList, MainTabParamList } from './types';
import { useAuthStore } from '../store/authStore';

// Screens
import { SplashScreen } from '../screens/SplashScreen';
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { SignupScreen } from '../screens/SignupScreen';
import { BasicInfoScreen } from '../screens/BasicInfoScreen';
import { PhysicalMetricsScreen } from '../screens/PhysicalMetricsScreen';
import { WorkoutPreferencesScreen } from '../screens/WorkoutPreferencesScreen';
import { HealthConditionsScreen } from '../screens/HealthConditionsScreen';
import { DietPreferencesScreen } from '../screens/DietPreferencesScreen';
import { FitnessGoalsScreen } from '../screens/FitnessGoalsScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { PlanScreen } from '../screens/PlanScreen';
import { StatsScreen } from '../screens/StatsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { ActiveWorkoutSessionScreen } from '../screens/ActiveWorkoutSessionScreen';
import { SubscriptionScreen } from '../screens/SubscriptionScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();



const MainTabs = () => {
    return (
        <Tab.Navigator
            id={undefined}
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    borderTopWidth: 0,
                    elevation: 0,
                    height: 80,
                    backgroundColor: 'transparent',
                },
                tabBarBackground: () => (
                    <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill} />
                ),
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.text.secondary,
            }}
        >
            <Tab.Screen
                name="Dashboard"
                component={DashboardScreen}
                options={{
                    tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" color={color} size={size} />
                }}
            />
            <Tab.Screen
                name="Plan"
                component={PlanScreen}
                options={{
                    tabBarIcon: ({ color, size }) => <Ionicons name="calendar-outline" color={color} size={size} />
                }}
            />
            <Tab.Screen
                name="Stats"
                component={StatsScreen}
                options={{
                    tabBarIcon: ({ color, size }) => <Ionicons name="stats-chart-outline" color={color} size={size} />
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" color={color} size={size} />
                }}
            />
        </Tab.Navigator>
    );
};

export const AppNavigator = () => {
    const { isAuthenticated, user } = useAuthStore();
    const [showSplash, setShowSplash] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSplash(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <NavigationContainer>
            <Stack.Navigator id={undefined} screenOptions={{ headerShown: false }}>
                {showSplash ? (
                    <Stack.Screen name="Splash" component={SplashScreen} />
                ) : !isAuthenticated ? (
                    // Auth Flow
                    <>
                        <Stack.Screen name="Welcome" component={WelcomeScreen} />
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Signup" component={SignupScreen} />
                    </>
                ) : !user?.isOnboardingComplete ? (
                    // Onboarding Flow
                    <>
                        <Stack.Screen name="BasicInfo" component={BasicInfoScreen} />
                        <Stack.Screen name="PhysicalMetrics" component={PhysicalMetricsScreen} />
                        <Stack.Screen name="WorkoutPreferences" component={WorkoutPreferencesScreen} />
                        <Stack.Screen name="HealthConditions" component={HealthConditionsScreen} />
                        <Stack.Screen name="DietPreferences" component={DietPreferencesScreen} />
                        <Stack.Screen name="FitnessGoals" component={FitnessGoalsScreen} />
                    </>
                ) : (
                    // Main App Flow
                    <>
                        <Stack.Screen name="Main" component={MainTabs} />
                        <Stack.Screen name="ActiveWorkoutSession" component={ActiveWorkoutSessionScreen} />
                        <Stack.Screen name="Subscription" component={SubscriptionScreen} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};
