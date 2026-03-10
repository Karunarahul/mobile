import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'BasicInfo'>;

export const BasicInfoScreen: React.FC<Props> = ({ navigation }) => {
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');

    return (
        <GradientBackground style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                    <View style={styles.progressContainer}>
                        <Text style={styles.progressText}>Step 1 of 4</Text>
                        <View style={styles.progressBarBg}>
                            <View style={[styles.progressBarFill, { width: '25%' }]} />
                        </View>
                    </View>

                    <View style={styles.headerContainer}>
                        <Text style={styles.title}>Tell us about yourself</Text>
                        <Text style={styles.description}>Help us personalize your experience by providing some basic details.</Text>
                    </View>

                    <GlassCard style={styles.card}>
                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Age</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="E.g. 28"
                                placeholderTextColor={COLORS.text.secondary}
                                value={age}
                                onChangeText={setAge}
                                keyboardType="number-pad"
                            />
                        </View>

                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Biological Sex</Text>
                            {/* In a real app, this would be a dropdown or segment control. Using buttons for MVP. */}
                            <View style={styles.buttonGroup}>
                                <TouchableOpacity
                                    style={[styles.segmentButton, gender === 'Male' && styles.segmentButtonActive]}
                                    onPress={() => setGender('Male')}
                                >
                                    <Text style={[styles.segmentButtonText, gender === 'Male' && styles.segmentButtonTextActive]}>Male</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.segmentButton, gender === 'Female' && styles.segmentButtonActive]}
                                    onPress={() => setGender('Female')}
                                >
                                    <Text style={[styles.segmentButtonText, gender === 'Female' && styles.segmentButtonTextActive]}>Female</Text>
                                </TouchableOpacity>
                            </View>
                        </View>


                        <TouchableOpacity
                            style={styles.primaryButton}
                            onPress={() => navigation.navigate('PhysicalMetrics')}
                        >
                            <Text style={styles.primaryButtonText}>Continue</Text>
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
        marginBottom: SPACING.l,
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
    buttonGroup: {
        flexDirection: 'row',
        gap: SPACING.m,
    },
    segmentButton: {
        flex: 1,
        backgroundColor: COLORS.glass.input,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.glass.border,
        height: 56,
        justifyContent: 'center',
    },
    segmentButtonActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    segmentButtonText: {
        color: COLORS.text.primary,
        fontFamily: FONTS.body,
        fontWeight: '600',
        fontSize: 16,
    },
    segmentButtonTextActive: {
        color: COLORS.text.primary,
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
});
