import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { RootStackParamList } from '../navigation/types';
import { useAuthStore } from '../store/authStore';

type Props = NativeStackScreenProps<RootStackParamList, 'FitnessGoals'>;

export const FitnessGoalsScreen: React.FC<Props> = ({ navigation }) => {
    const [goal, setGoal] = useState<string | null>(null);
    const { completeOnboarding } = useAuthStore();

    return (
        <GradientBackground style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                <View style={styles.progressContainer}>
                    <Text style={styles.progressText}>Step 5 of 5</Text>
                    <View style={styles.progressBarBg}>
                        <View style={[styles.progressBarFill, { width: '100%' }]} />
                    </View>
                </View>

                <View style={styles.headerContainer}>
                    <Text style={styles.overline}>Almost there!</Text>
                    <Text style={styles.title}>What's your fitness goal?</Text>
                    <Text style={styles.description}>Select the primary outcome you want to achieve with your AI-powered plan.</Text>
                </View>

                <GlassCard style={styles.card}>

                    <View style={styles.optionsList}>
                        {[
                            { title: 'Weight Loss', desc: 'Burn fat and get leaner' },
                            { title: 'Muscle Gain', desc: 'Build strength and size' },
                            { title: 'Endurance', desc: 'Improve stamina and cardio' },
                            { title: 'General Fitness', desc: 'Stay healthy and active' }
                        ].map((item) => (
                            <TouchableOpacity
                                key={item.title}
                                style={[styles.listItem, goal === item.title && styles.listItemActive]}
                                onPress={() => setGoal(item.title)}
                            >
                                <View style={styles.radio}>
                                    {goal === item.title && <View style={styles.radioInner} />}
                                </View>
                                <View style={styles.textContainer}>
                                    <Text style={[styles.listItemTitle, goal === item.title && styles.listItemTitleActive]}>{item.title}</Text>
                                    <Text style={styles.listItemDesc}>{item.desc}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Text style={styles.footerNote}>
                        You can change your goals at any time in settings.
                    </Text>

                    <TouchableOpacity
                        style={[
                            styles.primaryButton,
                            !goal && styles.primaryButtonDisabled
                        ]}
                        disabled={!goal}
                        onPress={() => completeOnboarding()}
                    >
                        <Text style={styles.primaryButtonText}>Finish & Build Plan</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.secondaryButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.secondaryButtonText}>Back</Text>
                    </TouchableOpacity>

                </GlassCard>

            </ScrollView>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: SPACING.l,
    },
    progressContainer: {
        marginBottom: SPACING.xl,
    },
    progressText: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 14,
        marginBottom: SPACING.s,
    },
    progressBarBg: {
        height: 6,
        backgroundColor: COLORS.glass.bg,
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: COLORS.primary,
        borderRadius: 3,
    },
    headerContainer: {
        marginBottom: SPACING.xl,
    },
    overline: {
        color: COLORS.primary,
        fontSize: 14,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 8,
        fontFamily: FONTS.heading,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        marginBottom: SPACING.s,
    },
    description: {
        fontSize: 16,
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        lineHeight: 24,
    },
    card: {
        padding: SPACING.l,
    },
    optionsList: {
        gap: SPACING.m,
        marginBottom: SPACING.l,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.glass.input,
        padding: 16,
        borderRadius: 16,
        minHeight: 80,
        borderWidth: 1,
        borderColor: COLORS.glass.border,
    },
    listItemActive: {
        borderColor: COLORS.primary,
        backgroundColor: 'rgba(255, 45, 45, 0.1)',
    },
    radio: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: COLORS.glass.border,
        marginRight: SPACING.m,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: COLORS.primary,
    },
    textContainer: {
        flex: 1,
    },
    listItemTitle: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontWeight: 'bold',
        fontSize: 18,
        marginBottom: 4,
    },
    listItemTitleActive: {
        color: COLORS.primary,
    },
    listItemDesc: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 14,
    },
    footerNote: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 12,
        textAlign: 'center',
        marginBottom: SPACING.l,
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
    primaryButtonDisabled: {
        opacity: 0.5,
    },
    primaryButtonText: {
        color: COLORS.text.primary,
        fontWeight: 'bold',
        fontSize: 18,
        fontFamily: FONTS.heading,
    },
    secondaryButton: {
        height: 56,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    secondaryButtonText: {
        color: COLORS.text.secondary,
        fontWeight: '600',
        fontSize: 16,
        fontFamily: FONTS.body,
    },
});
