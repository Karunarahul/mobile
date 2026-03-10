import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<RootStackParamList, 'HealthConditions'>;

export const HealthConditionsScreen: React.FC<Props> = ({ navigation }) => {
    const [conditions, setConditions] = useState<string[]>([]);

    const toggleCondition = (id: string) => {
        setConditions(prev =>
            prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
        );
    };

    return (
        <GradientBackground style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                <View style={styles.progressContainer}>
                    <Text style={styles.progressText}>Step 4 of 4</Text>
                    <View style={styles.progressBarBg}>
                        <View style={[styles.progressBarFill, { width: '100%' }]} />
                    </View>
                </View>

                <View style={styles.headerContainer}>
                    <Text style={styles.overline}>Health Assessment</Text>
                    <Text style={styles.title}>Health Conditions</Text>
                </View>

                <GlassCard style={styles.card}>

                    <View style={styles.questionHeader}>
                        <Ionicons name="medical" size={24} color={COLORS.primary} />
                        <Text style={styles.questionTitle}>Do you have any existing conditions?</Text>
                    </View>

                    <Text style={styles.description}>
                        Your health data is encrypted and stored securely. We use this information only to personalize your fitness plan.
                    </Text>

                    <View style={styles.optionsList}>
                        {[
                            'None (Healthy)',
                            'Joint/Back Pain',
                            'Asthma',
                            'High Blood Pressure',
                            'Diabetes',
                            'Heart Condition'
                        ].map((item) => (
                            <TouchableOpacity
                                key={item}
                                style={[styles.listItem, conditions.includes(item) && styles.listItemActive]}
                                onPress={() => {
                                    if (item === 'None (Healthy)') {
                                        setConditions(['None (Healthy)']);
                                    } else {
                                        setConditions(prev => {
                                            const newArray = prev.filter(c => c !== 'None (Healthy)');
                                            return newArray.includes(item)
                                                ? newArray.filter(c => c !== item)
                                                : [...newArray, item];
                                        });
                                    }
                                }}
                            >
                                <View style={styles.checkbox}>
                                    {conditions.includes(item) && <View style={styles.checkboxInner} />}
                                </View>
                                <Text style={styles.listItemText}>{item}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <TouchableOpacity
                        style={[
                            styles.primaryButton,
                            conditions.length === 0 && styles.primaryButtonDisabled
                        ]}
                        disabled={conditions.length === 0}
                        // We will link to the next onboarding or main app here
                        onPress={() => navigation.navigate('DietPreferences')}
                    >
                        <Text style={styles.primaryButtonText}>Continue</Text>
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
        marginBottom: SPACING.l,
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
    card: {
        padding: SPACING.l,
    },
    questionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.s,
        gap: SPACING.s,
    },
    questionTitle: {
        color: COLORS.text.primary,
        fontSize: 18,
        fontWeight: 'bold',
        flex: 1,
        fontFamily: FONTS.heading,
    },
    description: {
        fontSize: 14,
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        lineHeight: 20,
        marginBottom: SPACING.xl,
    },
    optionsList: {
        gap: SPACING.s,
        marginBottom: SPACING.xl,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.glass.input,
        padding: 16,
        borderRadius: 12,
        minHeight: 56,
        borderWidth: 1,
        borderColor: COLORS.glass.border,
    },
    listItemActive: {
        borderColor: COLORS.primary,
        backgroundColor: 'rgba(255, 45, 45, 0.1)',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: COLORS.glass.border,
        marginRight: SPACING.m,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxInner: {
        width: 12,
        height: 12,
        borderRadius: 3,
        backgroundColor: COLORS.primary,
    },
    listItemText: {
        color: COLORS.text.primary,
        fontFamily: FONTS.body,
        fontSize: 16,
        flex: 1,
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
