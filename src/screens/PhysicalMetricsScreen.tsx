import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'PhysicalMetrics'>;

export const PhysicalMetricsScreen: React.FC<Props> = ({ navigation }) => {
    const [weight, setWeight] = useState('');
    const [heightFt, setHeightFt] = useState('');
    const [heightIn, setHeightIn] = useState('');

    return (
        <GradientBackground style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                    <View style={styles.progressContainer}>
                        <Text style={styles.progressText}>Step 2 of 4</Text>
                        <View style={styles.progressBarBg}>
                            <View style={[styles.progressBarFill, { width: '50%' }]} />
                        </View>
                    </View>

                    <View style={styles.headerContainer}>
                        <Text style={styles.title}>Precision matters.</Text>
                        <Text style={styles.description}>Enter your current physical stats so FitVerse AI can calculate your baseline performance metrics.</Text>
                    </View>

                    <GlassCard style={styles.card}>

                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Weight (lbs)</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="E.g. 175"
                                placeholderTextColor={COLORS.text.secondary}
                                value={weight}
                                onChangeText={setWeight}
                                keyboardType="number-pad"
                            />
                        </View>

                        <Text style={styles.label}>Height</Text>
                        <View style={styles.row}>
                            <View style={[styles.inputContainer, styles.flex1]}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Feet"
                                    placeholderTextColor={COLORS.text.secondary}
                                    value={heightFt}
                                    onChangeText={setHeightFt}
                                    keyboardType="number-pad"
                                />
                            </View>
                            <View style={[styles.inputContainer, styles.flex1]}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Inches"
                                    placeholderTextColor={COLORS.text.secondary}
                                    value={heightIn}
                                    onChangeText={setHeightIn}
                                    keyboardType="number-pad"
                                />
                            </View>
                        </View>

                        <View style={styles.infoBox}>
                            <Text style={styles.infoTitle}>Body Mass Index (BMI)</Text>
                            <Text style={styles.infoText}>By continuing, you agree to our Health Privacy Policy. FitVerse AI uses these metrics to optimize your safety.</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.primaryButton}
                            onPress={() => navigation.navigate('WorkoutPreferences')}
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
            </KeyboardAvoidingView>
        </GradientBackground>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    keyboardView: {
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
    inputContainer: {
        marginBottom: SPACING.m,
    },
    flex1: {
        flex: 1,
    },
    row: {
        flexDirection: 'row',
        gap: SPACING.m,
    },
    label: {
        color: COLORS.text.primary,
        fontSize: 14,
        fontWeight: '600',
        marginBottom: SPACING.s,
        fontFamily: FONTS.body,
    },
    input: {
        backgroundColor: COLORS.glass.input,
        borderRadius: 12,
        padding: 16,
        color: COLORS.text.primary,
        borderWidth: 1,
        borderColor: COLORS.glass.border,
        fontSize: 16,
        fontFamily: FONTS.body,
    },
    infoBox: {
        backgroundColor: COLORS.glass.bg,
        padding: SPACING.m,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.glass.border,
        marginBottom: SPACING.l,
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
