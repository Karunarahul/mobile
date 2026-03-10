import React from 'react';
import { Text, View } from 'react-native';
import { GradientBackground } from '../components/GradientBackground';
import { COLORS } from '../constants/theme';

export const DietPlanScreen = () => (
    <GradientBackground style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: COLORS.text.primary }}>Diet Plan - Coming Soon</Text>
    </GradientBackground>
);
