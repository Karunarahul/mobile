import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, ActivityIndicator } from 'react-native';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../store/authStore';

export const StatsScreen = () => {
    const [isLoading, setIsLoading] = useState(true);
    const { user } = useAuthStore();

    useEffect(() => {
        // Simulate fetching analytics/stats
        const fetchStats = () => {
            setTimeout(() => {
                setIsLoading(false);
            }, 1000);
        };
        fetchStats();
    }, [user?.id]);

    if (isLoading) {
        return (
            <GradientBackground style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Loading your fitness analytics...</Text>
            </GradientBackground>
        );
    }

    return (
        <GradientBackground style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Fitness Analytics</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Top Metrics Row */}
                <View style={styles.metricsRow}>
                    <GlassCard style={styles.metricCard}>
                        <View style={styles.metricHeader}>
                            <View style={[styles.iconBox, { backgroundColor: 'rgba(76, 175, 80, 0.1)' }]}>
                                <Ionicons name="barbell" size={20} color="#4CAF50" />
                            </View>
                        </View>
                        <Text style={styles.metricValue}>24</Text>
                        <Text style={styles.metricLabel}>Total Workouts</Text>
                        <View style={styles.trendBox}>
                            <Ionicons name="arrow-up" size={12} color="#4CAF50" />
                            <Text style={styles.trendText}>12%</Text>
                        </View>
                    </GlassCard>

                    <GlassCard style={styles.metricCard}>
                        <View style={styles.metricHeader}>
                            <View style={[styles.iconBox, { backgroundColor: 'rgba(33, 150, 243, 0.1)' }]}>
                                <Ionicons name="calendar-clear" size={20} color="#2196F3" />
                            </View>
                        </View>
                        <Text style={styles.metricValue}>92%</Text>
                        <Text style={styles.metricLabel}>Consistency</Text>
                        <View style={styles.trendBox}>
                            <Ionicons name="arrow-up" size={12} color="#4CAF50" />
                            <Text style={styles.trendText}>5%</Text>
                        </View>
                    </GlassCard>
                </View>

                {/* detailed stats */}
                <Text style={styles.sectionTitle}>Detailed Stats</Text>

                <GlassCard style={styles.detailsCard}>
                    <View style={styles.detailsRow}>
                        <View style={styles.detailsInfo}>
                            <Text style={styles.detailsTitle}>Weight Progress</Text>
                            <Text style={styles.detailsSubtitle}>Avg. 74.2 kg</Text>
                        </View>
                        <View style={styles.detailsBadge}>
                            <Text style={styles.detailsBadgeText}>This week</Text>
                        </View>
                    </View>
                </GlassCard>

                <GlassCard style={styles.detailsCard}>
                    <View style={styles.detailsRow}>
                        <View style={styles.detailsInfo}>
                            <Text style={styles.detailsTitle}>Calorie Intake</Text>
                            <Text style={styles.detailsSubtitle}>Daily Goal: 2,400 kcal</Text>
                        </View>
                        <Ionicons name="flame" size={24} color={COLORS.primary} />
                    </View>
                </GlassCard>

                {/* Milestones */}
                <Text style={styles.sectionTitle}>Milestones</Text>

                <GlassCard style={styles.milestoneCard}>
                    <View style={styles.milestoneHeader}>
                        <View style={[styles.iconBox, { backgroundColor: 'rgba(255, 193, 7, 0.1)' }]}>
                            <Ionicons name="flame" size={20} color="#FFC107" />
                        </View>
                        <View style={styles.milestoneInfo}>
                            <Text style={styles.milestoneTitle}>7-Day Streak</Text>
                            <Text style={styles.milestoneDesc}>Completed 7 days of active logging</Text>
                        </View>
                    </View>
                </GlassCard>

                <GlassCard style={styles.milestoneCard}>
                    <View style={styles.milestoneHeader}>
                        <View style={[styles.iconBox, { backgroundColor: 'rgba(156, 39, 176, 0.1)' }]}>
                            <Ionicons name="trophy" size={20} color="#9C27B0" />
                        </View>
                        <View style={styles.milestoneInfo}>
                            <Text style={styles.milestoneTitle}>Weight Goal Hit</Text>
                            <Text style={styles.milestoneDesc}>Reached your interim target of 75kg</Text>
                        </View>
                    </View>
                </GlassCard>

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
    scrollContent: {
        flexGrow: 1,
        padding: SPACING.l,
        paddingBottom: 100, // accommodate bottom tab bar
    },
    metricsRow: {
        flexDirection: 'row',
        gap: SPACING.m,
        marginBottom: SPACING.xl,
    },
    metricCard: {
        flex: 1,
        padding: SPACING.m,
    },
    metricHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.s,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    metricValue: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 28,
        fontWeight: 'bold',
    },
    metricLabel: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 14,
        marginBottom: 8,
    },
    trendBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    trendText: {
        color: '#4CAF50',
        fontFamily: FONTS.heading,
        fontSize: 12,
        fontWeight: 'bold',
        marginLeft: 4,
    },
    sectionTitle: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: SPACING.m,
        marginTop: SPACING.s,
    },
    detailsCard: {
        padding: SPACING.m,
        marginBottom: SPACING.m,
    },
    detailsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    detailsInfo: {
        flex: 1,
    },
    detailsTitle: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    detailsSubtitle: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 14,
    },
    detailsBadge: {
        backgroundColor: COLORS.glass.bg,
        borderWidth: 1,
        borderColor: COLORS.glass.border,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    detailsBadgeText: {
        color: COLORS.primary,
        fontFamily: FONTS.heading,
        fontSize: 12,
        fontWeight: 'bold',
    },
    milestoneCard: {
        padding: SPACING.m,
        marginBottom: SPACING.m,
    },
    milestoneHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    milestoneInfo: {
        flex: 1,
        marginLeft: SPACING.m,
    },
    milestoneTitle: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    milestoneDesc: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 14,
    },
});
