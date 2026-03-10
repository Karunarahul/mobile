import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<RootStackParamList, 'DietPreferences'>;

export const DietPreferencesScreen: React.FC<Props> = ({ navigation }) => {
    const [dietType, setDietType] = useState('Balanced Diet');
    const [cuisines, setCuisines] = useState<string[]>([]);

    const toggleCuisine = (id: string) => {
        setCuisines(prev =>
            prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
        );
    };

    return (
        <GradientBackground style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                <View style={styles.progressContainer}>
                    <Text style={styles.progressText}>Step 4 of 5</Text>
                    <View style={styles.progressBarBg}>
                        <View style={[styles.progressBarFill, { width: '80%' }]} />
                    </View>
                </View>

                <View style={styles.headerContainer}>
                    <Text style={styles.title}>Personalize your meals</Text>
                    <Text style={styles.description}>Select your dietary needs and preferred cuisines to tailor your experience.</Text>
                </View>

                <GlassCard style={styles.card}>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Diet Type</Text>
                        <View style={styles.optionsList}>
                            {['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Keto', 'Balanced Diet'].map((item) => (
                                <TouchableOpacity
                                    key={item}
                                    style={[styles.listItem, dietType === item && styles.listItemActive]}
                                    onPress={() => setDietType(item)}
                                >
                                    <View style={styles.radio}>
                                        {dietType === item && <View style={styles.radioInner} />}
                                    </View>
                                    <Text style={styles.listItemText}>{item}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Cuisine Preference</Text>
                        <View style={styles.optionsList}>
                            {['Indian', 'Western', 'Mediterranean', 'Asian'].map((item) => (
                                <TouchableOpacity
                                    key={item}
                                    style={[styles.listItem, cuisines.includes(item) && styles.listItemActive]}
                                    onPress={() => toggleCuisine(item)}
                                >
                                    <View style={styles.checkbox}>
                                        {cuisines.includes(item) && <View style={styles.checkboxInner} />}
                                    </View>
                                    <Text style={styles.listItemText}>{item}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.infoBox}>
                        <Ionicons name="restaurant-outline" size={20} color={COLORS.primary} style={styles.infoIcon} />
                        <View style={styles.infoTextContainer}>
                            <Text style={styles.infoTitle}>Smart Recommendations</Text>
                            <Text style={styles.infoText}>We'll use these preferences to filter the daily menu and suggest high-protein alternatives based on your profile.</Text>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={styles.primaryButton}
                        onPress={() => navigation.navigate('FitnessGoals')} // Route will be created next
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
        padding: SPACING.l,
        paddingTop: SPACING.xl * 2,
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
        padding: SPACING.m,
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
    radio: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: COLORS.glass.border,
        marginRight: SPACING.m,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 48,
        minHeight: 48,
    },
    radioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: COLORS.primary,
        minWidth: 48,
        minHeight: 48,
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
        minWidth: 48,
        minHeight: 48,
    },
    checkboxInner: {
        width: 12,
        height: 12,
        borderRadius: 3,
        backgroundColor: COLORS.primary,
        minWidth: 48,
        minHeight: 48,
    },
    listItemText: {
        color: COLORS.text.primary,
        fontFamily: FONTS.body,
        fontSize: 16,
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: COLORS.glass.bg,
        padding: SPACING.m,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.glass.border,
        marginBottom: SPACING.xl,
        alignItems: 'flex-start',
    },
    infoIcon: {
        marginRight: SPACING.s,
        marginTop: 2,
    },
    infoTextContainer: {
        flex: 1,
    },
    infoTitle: {
        color: COLORS.primary,
        fontFamily: FONTS.heading,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    infoText: {
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        fontSize: 12,
        lineHeight: 18,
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
