import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'WorkoutPreferences'>;

export const WorkoutPreferencesScreen: React.FC<Props> = ({ navigation }) => {
    const [location, setLocation] = useState('');
    const [equipment, setEquipment] = useState<string[]>([]);
    const [duration, setDuration] = useState('');

    const toggleEquipment = (id: string) => {
        setEquipment(prev =>
            prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
        );
    };

    return (
        <GradientBackground style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                <View style={styles.progressContainer}>
                    <Text style={styles.progressText}>Step 3 of 4</Text>
                    <View style={styles.progressBarBg}>
                        <View style={[styles.progressBarFill, { width: '75%' }]} />
                    </View>
                </View>

                <View style={styles.headerContainer}>
                    <Text style={styles.title}>Workout Preferences</Text>
                    <Text style={styles.description}>Tell us how you like to train so we can generate the perfect plan.</Text>
                </View>

                <GlassCard style={styles.card}>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Where do you want to train?</Text>
                        <View style={styles.optionsGrid}>
                            {['Gym', 'Home', 'Outdoors'].map((item) => (
                                <TouchableOpacity
                                    key={item}
                                    style={[styles.optionCard, location === item && styles.optionCardActive]}
                                    onPress={() => setLocation(item)}
                                >
                                    <Text style={[styles.optionText, location === item && styles.optionTextActive]}>{item}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Available Equipment</Text>
                        <View style={styles.optionsList}>
                            {['Dumbbells', 'Barbell', 'Kettlebell', 'Resistance Bands', 'None (Bodyweight)'].map((item) => (
                                <TouchableOpacity
                                    key={item}
                                    style={[styles.listItem, equipment.includes(item) && styles.listItemActive]}
                                    onPress={() => toggleEquipment(item)}
                                >
                                    <View style={styles.checkbox}>
                                        {equipment.includes(item) && <View style={styles.checkboxInner} />}
                                    </View>
                                    <Text style={styles.listItemText}>{item}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Session Duration</Text>
                        <View style={styles.optionsGrid}>
                            {['30 min', '45 min', '60 min', '90+ min'].map((item) => (
                                <TouchableOpacity
                                    key={item}
                                    style={[styles.optionCard, duration === item && styles.optionCardActive]}
                                    onPress={() => setDuration(item)}
                                >
                                    <Text style={[styles.optionText, duration === item && styles.optionTextActive]}>{item}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <TouchableOpacity
                        style={styles.primaryButton}
                        onPress={() => navigation.navigate('HealthConditions')}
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
        marginBottom: SPACING.xl,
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
    section: {
        marginBottom: SPACING.xl,
    },
    sectionTitle: {
        color: COLORS.text.primary,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: SPACING.m,
        fontFamily: FONTS.heading,
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.s,
    },
    optionCard: {
        backgroundColor: COLORS.glass.input,
        borderWidth: 1,
        borderColor: COLORS.glass.border,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 20,
        height: 48,
        justifyContent: 'center',
    },
    optionCardActive: {
        backgroundColor: 'rgba(255, 45, 45, 0.2)', // tinted primary
        borderColor: COLORS.primary,
    },
    optionText: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontWeight: '500',
    },
    optionTextActive: {
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    optionsList: {
        gap: SPACING.s,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.glass.input,
        padding: 16,
        borderRadius: 12,
        height: 56,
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
    },
    primaryButton: {
        backgroundColor: COLORS.primary,
        height: 56,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: SPACING.m,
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
        fontFamily: FONTS.heading,
    },
    secondaryButton: {
        height: 56,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: SPACING.s,
    },
    secondaryButtonText: {
        color: COLORS.text.secondary,
        fontWeight: '600',
        fontSize: 16,
        fontFamily: FONTS.body,
    },
});
