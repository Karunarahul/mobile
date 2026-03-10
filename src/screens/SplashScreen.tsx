import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GradientBackground } from '../components/GradientBackground';
import { COLORS, FONTS, SPACING } from '../constants/theme';

export const SplashScreen = () => {
    return (
        <GradientBackground style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.logo}>FITVERSE AI</Text>
                <Text style={styles.subtitle}>AI Powered Personalized Fitness{"\n"}Designed for the Elite</Text>
            </View>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        padding: SPACING.xl,
    },
    content: {
        alignItems: 'center',
    },
    logo: {
        fontSize: 48,
        fontWeight: '900',
        color: COLORS.primary,
        marginBottom: SPACING.l,
        fontFamily: FONTS.heading,
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.text.secondary,
        textAlign: 'center',
        fontFamily: FONTS.body,
        lineHeight: 24,
    },
});
