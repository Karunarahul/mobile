import React from 'react';
import { Text, View } from 'react-native';
import { GradientBackground } from '../components/GradientBackground';
import { COLORS } from '../constants/theme';

export const WorkoutPlanScreen = () => (
    <GradientBackground style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: COLORS.text.primary }}>Workout Plan - Coming Soon</Text>
    </GradientBackground>
);
