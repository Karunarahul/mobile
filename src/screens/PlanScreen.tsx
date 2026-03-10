import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { AIService } from '../services/api';
import { useAuthStore } from '../store/authStore';

export const PlanScreen = () => {
    const [activeTab, setActiveTab] = useState<'Workout' | 'Diet'>('Workout');
    const [isLoading, setIsLoading] = useState(true);
    const { user } = useAuthStore();

    useEffect(() => {
        const fetchAIPlan = async () => {
            try {
                // Simulate API call to generate AI Plan
                // await AIService.generatePlan(user?.id);
                setTimeout(() => {
                    setIsLoading(false);
                }, 2000);
            } catch (error) {
                console.error('Failed to fetch plan:', error);
                setIsLoading(false);
            }
        };

        fetchAIPlan();
    }, [user?.id]);

    if (isLoading) {
        return (
            <GradientBackground style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>FitVerse AI is generating your personalized plan...</Text>
            </GradientBackground>
        );
    }

    return (
        <GradientBackground style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Your Plan</Text>
            </View>

            {/* Custom Tab Switcher */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'Workout' && styles.activeTab]}
                    onPress={() => setActiveTab('Workout')}
                >
                    <Text style={[styles.tabText, activeTab === 'Workout' && styles.activeTabText]}>Workout</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'Diet' && styles.activeTab]}
                    onPress={() => setActiveTab('Diet')}
                >
                    <Text style={[styles.tabText, activeTab === 'Diet' && styles.activeTabText]}>Diet</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {activeTab === 'Workout' ? (
                    <View>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Upper Body Strength</Text>
                            <Text style={styles.sectionSubtitle}>Today's Exercises</Text>
                        </View>

                        {[
                            { name: 'Barbell Bench Press', desc: 'Focus on steady controlled reps' },
                            { name: 'Dumbbell Shoulder Press', desc: 'Keep elbows slightly forward' },
                            { name: 'Lateral Raises', desc: 'Controlled descent for better tension' }
                        ].map((exercise, idx) => (
                            <GlassCard key={idx} style={styles.card}>
                                <View style={styles.cardHeader}>
                                    <View style={styles.iconBox}>
                                        <Ionicons name="barbell" size={20} color={COLORS.primary} />
                                    </View>
                                    <View style={styles.cardInfo}>
                                        <Text style={styles.cardTitle}>{exercise.name}</Text>
                                        <Text style={styles.cardDesc}>{exercise.desc}</Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={20} color={COLORS.text.secondary} />
                                </View>
                            </GlassCard>
                        ))}
                    </View>
                ) : (
                    <View>
                        {/* Diet Plan Summary */}
                        <View style={styles.macrosRow}>
                            <View style={styles.macroBadge}>
                                <Text style={styles.macroValue}>1,640</Text>
                                <Text style={styles.macroLabel}>Calories</Text>
                            </View>
                            <View style={styles.macroBadge}>
                                <Text style={[styles.macroValue, { color: '#4CAF50' }]}>120g</Text>
                                <Text style={styles.macroLabel}>Protein</Text>
                            </View>
                            <View style={styles.macroBadge}>
                                <Text style={[styles.macroValue, { color: '#FFC107' }]}>180g</Text>
                                <Text style={styles.macroLabel}>Carbs</Text>
                            </View>
                            <View style={styles.macroBadge}>
                                <Text style={[styles.macroValue, { color: '#F44336' }]}>45g</Text>
                                <Text style={styles.macroLabel}>Fats</Text>
                            </View>
                        </View>

                        {/* Meals */}
                        <Text style={styles.mealTime}>Breakfast</Text>
                        <GlassCard style={styles.card}>
                            <View style={styles.cardInfo}>
                                <Text style={styles.cardTitle}>Berry Oatmeal Bowl</Text>
                                <Text style={styles.cardDesc}>Oats, Blueberries, Chia Seeds</Text>
                                <View style={styles.mealMacros}>
                                    <Text style={styles.mealMacroText}>P: 12g</Text>
                                    <Text style={styles.mealMacroText}>C: 45g</Text>
                                    <Text style={styles.mealMacroText}>F: 8g</Text>
                                </View>
                            </View>
                        </GlassCard>

                        <Text style={styles.mealTime}>Lunch</Text>
                        <GlassCard style={styles.card}>
                            <View style={styles.cardInfo}>
                                <Text style={styles.cardTitle}>Grilled Chicken Salad</Text>
                                <Text style={styles.cardDesc}>Chicken, Avocado, Mixed Greens</Text>
                                <View style={styles.mealMacros}>
                                    <Text style={styles.mealMacroText}>P: 42g</Text>
                                    <Text style={styles.mealMacroText}>C: 15g</Text>
                                    <Text style={styles.mealMacroText}>F: 22g</Text>
                                </View>
                            </View>
                        </GlassCard>

                        <Text style={styles.mealTime}>Snacks</Text>
                        <GlassCard style={styles.card}>
                            <View style={styles.cardInfo}>
                                <Text style={styles.cardTitle}>Handful of Almonds</Text>
                                <Text style={styles.cardDesc}>30g • 160 kcal</Text>
                            </View>
                        </GlassCard>

                        <Text style={styles.mealTime}>Dinner</Text>
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyStateText}>No dinner selected yet</Text>
                            <TouchableOpacity>
                                <Text style={styles.addText}>+ Add Meal</Text>
                            </TouchableOpacity>
                        </View>

                    </View>
                )}

            </ScrollView>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SPACING.xl,
    },
    loadingText: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: SPACING.m,
        textAlign: 'center',
    },
    header: {
        paddingTop: SPACING.xl * 2,
        paddingHorizontal: SPACING.l,
        marginBottom: SPACING.m,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
    },
    tabContainer: {
        flexDirection: 'row',
        paddingHorizontal: SPACING.l,
        marginBottom: SPACING.m,
    },
    tab: {
        flex: 1,
        paddingVertical: SPACING.s,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: COLORS.glass.border,
    },
    activeTab: {
        borderBottomColor: COLORS.primary,
    },
    tabText: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.heading,
        fontWeight: 'bold',
        fontSize: 16,
    },
    activeTabText: {
        color: COLORS.text.primary,
    },
    scrollContent: {
        flexGrow: 1,
        padding: SPACING.l,
        paddingBottom: 100, // accommodate bottom tab bar
    },
    sectionHeader: {
        marginBottom: SPACING.l,
    },
    sectionTitle: {
        color: COLORS.primary,
        fontFamily: FONTS.heading,
        fontSize: 14,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
    },
    sectionSubtitle: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 24,
        fontWeight: 'bold',
    },
    card: {
        padding: SPACING.m,
        marginBottom: SPACING.m,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 45, 45, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.m,
    },
    cardInfo: {
        flex: 1,
    },
    cardTitle: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    cardDesc: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 12,
    },
    macrosRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.xl,
    },
    macroBadge: {
        alignItems: 'center',
        backgroundColor: COLORS.glass.bg,
        borderWidth: 1,
        borderColor: COLORS.glass.border,
        paddingVertical: 12,
        paddingHorizontal: 8,
        borderRadius: 12,
        width: '22%',
    },
    macroValue: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    macroLabel: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 10,
    },
    mealTime: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: SPACING.s,
        marginBottom: SPACING.s,
    },
    mealMacros: {
        flexDirection: 'row',
        gap: SPACING.m,
        marginTop: 8,
    },
    mealMacroText: {
        color: COLORS.text.secondary,
        fontSize: 12,
        fontFamily: FONTS.body,
    },
    emptyState: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1,
        borderColor: COLORS.glass.border,
        borderStyle: 'dashed',
        borderRadius: 16,
        padding: SPACING.l,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.m,
    },
    emptyStateText: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 14,
        marginBottom: SPACING.s,
    },
    addText: {
        color: COLORS.primary,
        fontFamily: FONTS.heading,
        fontWeight: 'bold',
        fontSize: 14,
    },
});
