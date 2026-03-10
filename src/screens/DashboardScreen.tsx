import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { RootStackParamList } from '../navigation/types';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<RootStackParamList, 'Main'>;

export const DashboardScreen: React.FC<Props> = ({ navigation }) => {
    return (
        <GradientBackground style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Header Profile Section */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Good Morning,</Text>
                        <Text style={styles.name}>Rahul 👋</Text>
                    </View>
                    <View style={styles.streakBadge}>
                        <MaterialCommunityIcons name="fire" size={16} color="#FFD700" />
                        <Text style={styles.streakText}>7 Day Streak</Text>
                    </View>
                </View>

                {/* Metrics Grid */}
                <View style={styles.metricsGrid}>
                    <GlassCard style={styles.metricCard}>
                        <View style={[styles.iconContainer, { backgroundColor: 'rgba(255, 99, 71, 0.2)' }]}>
                            <Ionicons name="flame" size={24} color="#FF6347" />
                        </View>
                        <Text style={styles.metricLabel}>Calories</Text>
                        <Text style={styles.metricValue}>450 <Text style={styles.metricUnit}>kcal</Text></Text>
                    </GlassCard>

                    <GlassCard style={styles.metricCard}>
                        <View style={[styles.iconContainer, { backgroundColor: 'rgba(255, 105, 180, 0.2)' }]}>
                            <Ionicons name="heart" size={24} color="#FF69B4" />
                        </View>
                        <Text style={styles.metricLabel}>Heart Rate</Text>
                        <Text style={styles.metricValue}>72 <Text style={styles.metricUnit}>bpm</Text></Text>
                    </GlassCard>

                    <GlassCard style={styles.metricCard}>
                        <View style={[styles.iconContainer, { backgroundColor: 'rgba(64, 224, 208, 0.2)' }]}>
                            <Ionicons name="walk" size={24} color="#40E0D0" />
                        </View>
                        <Text style={styles.metricLabel}>Steps</Text>
                        <Text style={styles.metricValue}>8,432</Text>
                    </GlassCard>

                    <GlassCard style={styles.metricCard}>
                        <View style={[styles.iconContainer, { backgroundColor: 'rgba(147, 112, 219, 0.2)' }]}>
                            <Ionicons name="moon" size={24} color="#9370DB" />
                        </View>
                        <Text style={styles.metricLabel}>Sleep</Text>
                        <Text style={styles.metricValue}>7h 20m</Text>
                    </GlassCard>
                </View>

                {/* Today's Workout */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Today's Workout</Text>
                    <TouchableOpacity>
                        <Text style={styles.viewAll}>View Plan</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity activeOpacity={0.8}>
                    <GlassCard style={styles.workoutCard}>
                        <View style={styles.workoutInfo}>
                            <Text style={styles.workoutTitle}>HIIT Full Body Blast</Text>
                            <Text style={styles.workoutDesc}>45 mins • Strength & Cardio</Text>
                        </View>
                        <View style={styles.playButton}>
                            <Ionicons name="play" size={24} color={COLORS.text.primary} />
                        </View>
                    </GlassCard>
                </TouchableOpacity>

                {/* Meal Summary */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Meal Summary</Text>
                    <Text style={styles.targetText}>Target: 2,200 kcal</Text>
                </View>

                <GlassCard style={styles.mealCard}>
                    <View style={styles.mealMain}>
                        <View style={styles.mealStat}>
                            <Text style={styles.mealStatValue}>1,640 <Text style={styles.mealStatUnit}>kcal</Text></Text>
                            <Text style={styles.mealStatLabel}>Consumed today</Text>
                        </View>
                        <View style={styles.circularProgress}>
                            {/* Placeholder for Circular Progress */}
                            <Text style={styles.progressTextCenter}>560</Text>
                            <Text style={styles.progressLabelCenter}>Remaining</Text>
                        </View>
                    </View>

                    <View style={styles.macrosContainer}>
                        <View style={styles.macro}>
                            <View style={[styles.macroDot, { backgroundColor: '#4CAF50' }]} />
                            <Text style={styles.macroLabel}>Protein</Text>
                            <Text style={styles.macroValue}>120g</Text>
                        </View>
                        <View style={styles.macro}>
                            <View style={[styles.macroDot, { backgroundColor: '#FFC107' }]} />
                            <Text style={styles.macroLabel}>Carbs</Text>
                            <Text style={styles.macroValue}>180g</Text>
                        </View>
                        <View style={styles.macro}>
                            <View style={[styles.macroDot, { backgroundColor: '#F44336' }]} />
                            <Text style={styles.macroLabel}>Fats</Text>
                            <Text style={styles.macroValue}>45g</Text>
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
    scrollContent: {
        flexGrow: 1,
        padding: SPACING.l,
        paddingTop: SPACING.xl * 2,
        paddingBottom: 100, // accommodate bottom tab bar
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    greeting: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 16,
    },
    name: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 28,
        fontWeight: 'bold',
    },
    streakBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 215, 0, 0.15)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 4,
    },
    streakText: {
        color: '#FFD700',
        fontWeight: 'bold',
        fontSize: 12,
    },
    metricsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: SPACING.xl,
    },
    metricCard: {
        width: '48%',
        padding: SPACING.m,
        marginBottom: SPACING.m,
        alignItems: 'flex-start',
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.s,
    },
    metricLabel: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 12,
        marginBottom: 4,
    },
    metricValue: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 20,
        fontWeight: 'bold',
    },
    metricUnit: {
        fontSize: 12,
        color: COLORS.text.secondary,
        fontWeight: 'normal',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: SPACING.m,
    },
    sectionTitle: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 20,
        fontWeight: 'bold',
    },
    viewAll: {
        color: COLORS.primary,
        fontFamily: FONTS.body,
        fontSize: 14,
        fontWeight: 'bold',
    },
    targetText: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 12,
    },
    workoutCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SPACING.l,
        marginBottom: SPACING.xl,
    },
    workoutInfo: {
        flex: 1,
    },
    workoutTitle: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    workoutDesc: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 14,
    },
    playButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: SPACING.m,
    },
    mealCard: {
        padding: SPACING.l,
    },
    mealMain: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.l,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.glass.border,
        paddingBottom: SPACING.l,
    },
    mealStat: {
        flex: 1,
    },
    mealStatValue: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 32,
        fontWeight: 'bold',
    },
    mealStatUnit: {
        fontSize: 16,
        color: COLORS.text.secondary,
        fontWeight: 'normal',
    },
    mealStatLabel: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 14,
        marginTop: 4,
    },
    circularProgress: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 4,
        borderColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressTextCenter: {
        color: COLORS.text.primary,
        fontSize: 20,
        fontWeight: 'bold',
        fontFamily: FONTS.heading,
    },
    progressLabelCenter: {
        color: COLORS.text.secondary,
        fontSize: 10,
    },
    macrosContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    macro: {
        alignItems: 'center',
        flex: 1,
    },
    macroDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginBottom: 4,
    },
    macroLabel: {
        color: COLORS.text.secondary,
        fontSize: 12,
        marginBottom: 2,
    },
    macroValue: {
        color: COLORS.text.primary,
        fontSize: 14,
        fontWeight: 'bold',
    },
});
