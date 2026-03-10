import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
    return (
        <GradientBackground style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>FitVerse AI</Text>
                <Text style={styles.subtitle}>Your AI Fitness Coach</Text>

                <GlassCard style={styles.card}>
                    <Text style={styles.description}>Personalized workouts and nutrition powered by artificial intelligence. Experience the future of personal training.</Text>

                    <TouchableOpacity
                        style={styles.primaryButton}
                        onPress={() => navigation.navigate('Signup')}
                    >
                        <Text style={styles.primaryButtonText}>Get Started</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.secondaryButton}
                        onPress={() => navigation.navigate('Login')}
                    >
                        <Text style={styles.secondaryButtonText}>I already have an account</Text>
                    </TouchableOpacity>
                </GlassCard>
            </View>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'flex-end',
        padding: SPACING.l,
        paddingBottom: SPACING.xl * 2,
    },
    content: {
        width: '100%',
    },
    title: {
        fontSize: 48,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        marginBottom: SPACING.s,
        fontFamily: FONTS.heading,
    },
    subtitle: {
        fontSize: 24,
        color: COLORS.primary,
        fontWeight: '600',
        marginBottom: SPACING.xl,
        fontFamily: FONTS.heading,
    },
    card: {
        width: '100%',
        padding: SPACING.l,
        marginTop: SPACING.xl,
    },
    description: {
        fontSize: 16,
        color: COLORS.text.secondary,
        marginBottom: SPACING.xl,
        lineHeight: 24,
        fontFamily: FONTS.body,
    },
    primaryButton: {
        backgroundColor: COLORS.primary,
        height: 56,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.m,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    primaryButtonText: {
        color: COLORS.text.primary,
        fontWeight: 'bold',
        fontSize: 18,
    },
    secondaryButton: {
        height: 56,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.glass.bg,
        borderWidth: 1,
        borderColor: COLORS.glass.border,
    },
    secondaryButtonText: {
        color: COLORS.text.primary,
        fontWeight: '600',
        fontSize: 16,
    },
});
