import React from 'react';
import { StyleProp, StyleSheet, ViewStyle, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { COLORS, SPACING } from '../constants/theme';

interface GlassCardProps {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    intensity?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, style, intensity = 20 }) => {
    return (
        <View style={[styles.container, style]}>
            <BlurView intensity={intensity} tint="dark" style={StyleSheet.absoluteFill} />
            <View style={styles.content}>{children}</View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: COLORS.glass.bg,
        borderColor: COLORS.glass.border,
        borderWidth: 1,
    },
    content: {
        padding: SPACING.m,
    },
});
