import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export const ActiveWorkoutSessionScreen = () => {
    const navigation = useNavigation();
    const [timeLeft, setTimeLeft] = useState(75);
    const [isActive, setIsActive] = useState(false);
    const [isFinished, setIsFinished] = useState(false);

    useEffect(() => {
        let interval: NodeJS.Timeout | null = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((timeLeft) => timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            setIsFinished(true);
            if (interval) clearInterval(interval);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive, timeLeft]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleMainAction = () => {
        if (isFinished) {
            // Move to next exercise or finish
            navigation.goBack();
        } else {
            setIsActive(!isActive);
        }
    };

    return (
        <GradientBackground style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.text.primary} />
                </TouchableOpacity>
                <View style={styles.headerTitles}>
                    <Text style={styles.sessionTitle}>Morning HIIT Session</Text>
                    <Text style={styles.sessionSubtitle}>Circuit 2 of 3</Text>
                </View>
                <TouchableOpacity style={styles.moreButton}>
                    <Ionicons name="ellipsis-horizontal" size={24} color={COLORS.text.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Progress Bar */}
                <View style={styles.progressContainer}>
                    <View style={styles.progressHeader}>
                        <Text style={styles.progressLabel}>Overall Progress</Text>
                        <Text style={styles.progressValue}>65%</Text>
                    </View>
                    <View style={styles.progressBarBg}>
                        <View style={[styles.progressBarFill, { width: '65%' }]} />
                    </View>
                </View>

                {/* Current Exercise */}
                <GlassCard style={styles.exerciseCard}>
                    <View style={styles.exerciseHeader}>
                        <Text style={styles.exerciseTitle}>Mountain Climbers</Text>
                        <Text style={styles.exerciseTip}>Keep your core tight and back flat</Text>
                    </View>

                    <View style={styles.statsRow}>
                        <View style={styles.statBox}>
                            <Text style={styles.statLabel}>Current Set</Text>
                            <Text style={styles.statValue}>2/4</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statBox}>
                            <Text style={styles.statLabel}>Target Reps</Text>
                            <Text style={styles.statValue}>15</Text>
                        </View>
                    </View>
                </GlassCard>

                {/* Rest Timer */}
                <View style={styles.timerContainer}>
                    <Text style={styles.timerLabel}>Rest Timer</Text>
                    <View style={[styles.timerCircle, isActive && { borderColor: '#4CAF50' }]}>
                        <Text style={styles.timerValue}>{formatTime(timeLeft)}</Text>
                        <Text style={styles.timerSub}>{isActive ? 'Running' : isFinished ? 'Done' : 'Paused'}</Text>
                    </View>
                    <View style={styles.timerControls}>
                        <TouchableOpacity
                            style={styles.timerButtonOutline}
                            onPress={() => setTimeLeft(prev => prev + 15)}
                        >
                            <Text style={styles.timerButtonTextOutline}>+ 15s</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.timerButtonOutline}
                            onPress={() => setTimeLeft(prev => Math.max(0, prev - 15))}
                        >
                            <Text style={styles.timerButtonTextOutline}>- 15s</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Next Exercise Preview */}
                <Text style={styles.nextSectionTitle}>NEXT</Text>
                <GlassCard style={styles.nextCard}>
                    <View style={styles.nextCardContent}>
                        <View style={styles.nextIconBox}>
                            <Ionicons name="body" size={24} color={COLORS.primary} />
                        </View>
                        <View style={styles.nextInfo}>
                            <Text style={styles.nextTitle}>Plank Hold</Text>
                            <Text style={styles.nextDuration}>0:60</Text>
                        </View>
                    </View>
                </GlassCard>

            </ScrollView>

            {/* Bottom Action */}
            <View style={styles.bottomAction}>
                <TouchableOpacity
                    style={[styles.mainActionButton, isFinished && { backgroundColor: '#4CAF50' }]}
                    onPress={handleMainAction}
                >
                    <Text style={styles.mainActionText}>
                        {isFinished ? 'Next Exercise' : isActive ? 'Pause Timer' : 'Start Timer'}
                    </Text>
                </TouchableOpacity>
            </View>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: SPACING.xl * 1.5,
        paddingHorizontal: SPACING.l,
        marginBottom: SPACING.l,
    },
    backButton: {
        width: 48,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 24,
        backgroundColor: COLORS.glass.bg,
    },
    headerTitles: {
        flex: 1,
        alignItems: 'center',
    },
    sessionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
    },
    sessionSubtitle: {
        fontSize: 14,
        color: COLORS.primary,
        fontFamily: FONTS.body,
    },
    moreButton: {
        width: 48,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: SPACING.l,
        paddingBottom: 100,
    },
    progressContainer: {
        marginBottom: SPACING.xl,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.s,
    },
    progressLabel: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 14,
    },
    progressValue: {
        color: COLORS.primary,
        fontFamily: FONTS.heading,
        fontWeight: 'bold',
        fontSize: 14,
    },
    progressBarBg: {
        height: 8,
        backgroundColor: COLORS.glass.bg,
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: COLORS.primary,
        borderRadius: 4,
    },
    exerciseCard: {
        padding: SPACING.l,
        marginBottom: SPACING.xl,
        alignItems: 'center',
    },
    exerciseHeader: {
        alignItems: 'center',
        marginBottom: SPACING.l,
    },
    exerciseTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        marginBottom: 8,
        textAlign: 'center',
    },
    exerciseTip: {
        fontSize: 14,
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        textAlign: 'center',
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        backgroundColor: 'rgba(0,0,0,0.2)',
        borderRadius: 16,
        paddingVertical: SPACING.m,
    },
    statBox: {
        flex: 1,
        alignItems: 'center',
    },
    statDivider: {
        width: 1,
        height: 40,
        backgroundColor: COLORS.glass.border,
    },
    statLabel: {
        color: COLORS.text.secondary,
        fontSize: 12,
        fontFamily: FONTS.body,
        marginBottom: 4,
    },
    statValue: {
        color: COLORS.text.primary,
        fontSize: 24,
        fontWeight: 'bold',
        fontFamily: FONTS.heading,
    },
    timerContainer: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    timerLabel: {
        color: COLORS.text.secondary,
        fontSize: 16,
        fontFamily: FONTS.heading,
        marginBottom: SPACING.m,
    },
    timerCircle: {
        width: 180,
        height: 180,
        borderRadius: 90,
        borderWidth: 4,
        borderColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.m,
        backgroundColor: 'rgba(255, 45, 45, 0.05)',
    },
    timerValue: {
        fontSize: 48,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
    },
    timerSub: {
        fontSize: 14,
        color: COLORS.primary,
        fontFamily: FONTS.body,
        marginTop: 4,
    },
    timerControls: {
        flexDirection: 'row',
        gap: SPACING.m,
    },
    timerButtonOutline: {
        borderWidth: 1,
        borderColor: COLORS.glass.border,
        paddingHorizontal: SPACING.l,
        paddingVertical: SPACING.s,
        borderRadius: 20,
        minHeight: 48,
        justifyContent: 'center',
    },
    timerButtonTextOutline: {
        color: COLORS.text.primary,
        fontFamily: FONTS.body,
        fontWeight: 'bold',
    },
    nextSectionTitle: {
        color: COLORS.text.secondary,
        fontSize: 12,
        fontWeight: 'bold',
        fontFamily: FONTS.heading,
        letterSpacing: 2,
        marginBottom: SPACING.s,
    },
    nextCard: {
        padding: SPACING.m,
    },
    nextCardContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    nextIconBox: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.m,
        minWidth: 48,
    },
    nextInfo: {
        flex: 1,
    },
    nextTitle: {
        color: COLORS.text.primary,
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: FONTS.heading,
        marginBottom: 4,
    },
    nextDuration: {
        color: COLORS.text.secondary,
        fontSize: 14,
        fontFamily: FONTS.body,
    },
    bottomAction: {
        padding: SPACING.l,
        paddingBottom: SPACING.xl,
        borderTopWidth: 1,
        borderTopColor: COLORS.glass.border,
        backgroundColor: 'rgba(27, 15, 19, 0.8)',
    },
    mainActionButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: 'center',
        minHeight: 48,
    },
    mainActionText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
        fontFamily: FONTS.heading,
    },
});
