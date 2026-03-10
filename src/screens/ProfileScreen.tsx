import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity } from 'react-native';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

export const ProfileScreen = () => {
    return (
        <GradientBackground style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Profile</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Profile Header section */}
                <View style={styles.profileHeader}>
                    <View style={styles.avatarContainer}>
                        {/* Placeholder for an actual Image */}
                        <View style={styles.avatarPlaceholder}>
                            <Text style={styles.avatarText}>SJ</Text>
                        </View>
                        <View style={styles.proBadge}>
                            <Text style={styles.proBadgeText}>PRO</Text>
                        </View>
                    </View>
                    <View style={styles.profileInfo}>
                        <Text style={styles.profileName}>Sarah Jenkins</Text>
                        <Text style={styles.profileGoal}>Goal: Marathon Training (Sub 4h)</Text>
                        <Text style={styles.profileMember}>Elite Member since 2022</Text>
                    </View>
                </View>

                {/* Info Sections */}

                <Text style={styles.sectionTitle}>Personal Info</Text>
                <GlassCard style={styles.card}>
                    <View style={styles.cardRow}>
                        <View style={styles.cardInfo}>
                            <Text style={styles.cardLabel}>Full Name</Text>
                            <Text style={styles.cardValue}>Sarah Jenkins</Text>
                        </View>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.cardRow}>
                        <View style={styles.cardInfo}>
                            <Text style={styles.cardLabel}>Email Address</Text>
                            <Text style={styles.cardValue}>sarah.j@fitmail.com</Text>
                        </View>
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>Health Metrics</Text>
                <GlassCard style={styles.card}>
                    <View style={styles.cardRow}>
                        <View style={styles.cardInfo}>
                            <Text style={styles.cardLabel}>Weight & BMI</Text>
                            <Text style={styles.cardValue}>64kg · BMI 21.2</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={COLORS.text.secondary} />
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.cardRow}>
                        <View style={styles.cardInfo}>
                            <Text style={styles.cardLabel}>Heart Rate</Text>
                            <Text style={styles.cardValue}>Resting: 54 BPM</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={COLORS.text.secondary} />
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>Preferences</Text>
                <GlassCard style={styles.card}>
                    <View style={styles.cardRow}>
                        <View style={styles.cardInfo}>
                            <Text style={styles.cardLabel}>Notifications</Text>
                            <Text style={styles.cardValue}>Workout reminders, Weekly reports</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={COLORS.text.secondary} />
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.cardRow}>
                        <View style={styles.cardInfo}>
                            <Text style={styles.cardLabel}>Appearance</Text>
                            <Text style={styles.cardValue}>Dark Mode (Always)</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={COLORS.text.secondary} />
                    </View>
                </GlassCard>

                <Text style={styles.sectionTitle}>Subscription</Text>
                <GlassCard style={[styles.card, styles.proCard]}>
                    <View style={styles.cardRow}>
                        <View style={styles.cardInfo}>
                            <Text style={styles.proTitle}>Pro Annual Plan</Text>
                            <Text style={styles.cardValue}>Renews on Oct 12, 2024</Text>
                        </View>
                        <TouchableOpacity style={styles.manageBtn}>
                            <Text style={styles.manageBtnText}>Manage</Text>
                        </TouchableOpacity>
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
    profileHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    avatarContainer: {
        position: 'relative',
        marginRight: SPACING.l,
    },
    avatarPlaceholder: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: '#FFF',
        fontSize: 28,
        fontFamily: FONTS.heading,
        fontWeight: 'bold',
    },
    proBadge: {
        position: 'absolute',
        bottom: -4,
        alignSelf: 'center',
        backgroundColor: '#FFC107',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
    },
    proBadgeText: {
        color: '#000',
        fontSize: 10,
        fontFamily: FONTS.heading,
        fontWeight: 'bold',
    },
    profileInfo: {
        flex: 1,
    },
    profileName: {
        color: COLORS.text.primary,
        fontSize: 24,
        fontFamily: FONTS.heading,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    profileGoal: {
        color: COLORS.text.secondary,
        fontSize: 14,
        fontFamily: FONTS.body,
        marginBottom: 4,
    },
    profileMember: {
        color: COLORS.primary,
        fontSize: 12,
        fontFamily: FONTS.heading,
        fontWeight: 'bold',
    },
    sectionTitle: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: SPACING.m,
        marginTop: SPACING.s,
    },
    card: {
        padding: SPACING.m,
        marginBottom: SPACING.m,
    },
    cardRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: SPACING.s,
    },
    cardInfo: {
        flex: 1,
    },
    cardLabel: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 12,
        marginBottom: 4,
    },
    cardValue: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 16,
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.glass.border,
        marginVertical: SPACING.xs,
    },
    proCard: {
        borderColor: 'rgba(255, 193, 7, 0.3)',
        borderWidth: 1,
    },
    proTitle: {
        color: '#FFC107',
        fontFamily: FONTS.heading,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    manageBtn: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    manageBtnText: {
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        fontSize: 14,
        fontWeight: 'bold',
    },
});
