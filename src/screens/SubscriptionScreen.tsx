import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export const SubscriptionScreen = () => {
    const navigation = useNavigation();

    return (
        <GradientBackground style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="close" size={28} color={COLORS.text.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                <View style={styles.heroSection}>
                    <View style={styles.iconContainer}>
                        <Ionicons name="diamond" size={48} color={COLORS.primary} />
                    </View>
                    <Text style={styles.heroTitle}>Elevate your journey</Text>
                    <Text style={styles.heroSub}>Choose the plan that fits your goals</Text>
                </View>

                {/* Plans List */}
                <View style={styles.plansContainer}>

                    {/* Free Plan */}
                    <GlassCard style={styles.planCard}>
                        <View style={styles.planHeader}>
                            <Text style={styles.planName}>Free</Text>
                            <Text style={styles.planPrice}>$0<Text style={styles.planPeriod}>/mo</Text></Text>
                        </View>
                        <Text style={styles.planDesc}>Basic tools to get started with fitness exploration.</Text>
                        <TouchableOpacity style={styles.selectBtnOutline}>
                            <Text style={styles.selectBtnTextOutline}>Current Plan</Text>
                        </TouchableOpacity>
                    </GlassCard>

                    {/* Premium Plan */}
                    <GlassCard style={[styles.planCard, styles.premiumCard]}>
                        <View style={styles.premiumBadge}>
                            <Text style={styles.premiumBadgeText}>MOST POPULAR</Text>
                        </View>
                        <View style={styles.planHeader}>
                            <Text style={[styles.planName, { color: COLORS.primary }]}>Premium</Text>
                            <Text style={styles.planPrice}>$12<Text style={styles.planPeriod}>/mo</Text></Text>
                        </View>
                        <Text style={styles.planDesc}>Professional tools for serious athletes and creators.</Text>

                        {/* Features */}
                        <View style={styles.featuresList}>
                            <View style={styles.featureItem}>
                                <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
                                <Text style={styles.featureText}>Adaptive AI Planning</Text>
                            </View>
                            <View style={styles.featureItem}>
                                <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
                                <Text style={styles.featureText}>Unlimited Workout Swaps</Text>
                            </View>
                            <View style={styles.featureItem}>
                                <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
                                <Text style={styles.featureText}>Advanced Analytics</Text>
                            </View>
                        </View>

                        <TouchableOpacity style={styles.selectBtnPrimary}>
                            <Text style={styles.selectBtnTextPrimary}>Upgrade to Premium</Text>
                        </TouchableOpacity>
                    </GlassCard>

                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Secure checkout • Cancel anytime • 14-day money back guarantee</Text>
                </View>

            </ScrollView>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingTop: SPACING.xl * 1.5,
        paddingHorizontal: SPACING.l,
        alignItems: 'flex-end',
    },
    backButton: {
        width: 48,
        height: 48,
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    scrollContent: {
        flexGrow: 1,
        padding: SPACING.l,
    },
    heroSection: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
        marginTop: SPACING.m,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255, 45, 45, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.m,
    },
    heroTitle: {
        color: COLORS.text.primary,
        fontSize: 32,
        fontWeight: 'bold',
        fontFamily: FONTS.heading,
        marginBottom: 8,
        textAlign: 'center',
    },
    heroSub: {
        color: COLORS.text.secondary,
        fontSize: 16,
        fontFamily: FONTS.body,
        textAlign: 'center',
    },
    plansContainer: {
        gap: SPACING.l,
    },
    planCard: {
        padding: SPACING.l,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    premiumCard: {
        borderColor: COLORS.primary,
        backgroundColor: 'rgba(255, 45, 45, 0.05)',
        position: 'relative',
    },
    premiumBadge: {
        position: 'absolute',
        top: -12,
        alignSelf: 'center',
        backgroundColor: COLORS.primary,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    premiumBadgeText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
        fontFamily: FONTS.heading,
        letterSpacing: 1,
    },
    planHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: SPACING.m,
    },
    planName: {
        color: COLORS.text.primary,
        fontSize: 24,
        fontWeight: 'bold',
        fontFamily: FONTS.heading,
    },
    planPrice: {
        color: COLORS.text.primary,
        fontSize: 32,
        fontWeight: 'bold',
        fontFamily: FONTS.heading,
    },
    planPeriod: {
        fontSize: 14,
        color: COLORS.text.secondary,
        fontWeight: 'normal',
    },
    planDesc: {
        color: COLORS.text.secondary,
        fontSize: 14,
        fontFamily: FONTS.body,
        marginBottom: SPACING.l,
        lineHeight: 20,
    },
    featuresList: {
        marginBottom: SPACING.xl,
        gap: SPACING.s,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    featureText: {
        color: COLORS.text.primary,
        fontSize: 14,
        fontFamily: FONTS.body,
    },
    selectBtnOutline: {
        borderWidth: 1,
        borderColor: COLORS.glass.border,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    selectBtnTextOutline: {
        color: COLORS.text.primary,
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: FONTS.heading,
    },
    selectBtnPrimary: {
        backgroundColor: COLORS.primary,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    selectBtnTextPrimary: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: FONTS.heading,
    },
    footer: {
        marginTop: SPACING.xl * 1.5,
        alignItems: 'center',
    },
    footerText: {
        color: COLORS.text.secondary,
        fontSize: 12,
        fontFamily: FONTS.body,
        textAlign: 'center',
    },
});
