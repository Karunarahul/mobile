import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { RootStackParamList } from '../navigation/types';
import { useAuthStore } from '../store/authStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Signup'>;

export const SignupScreen: React.FC<Props> = ({ navigation }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const { login } = useAuthStore();

    const handleSignup = () => {
        // In a real app, this would call an API
        login({ fullName: name, email });
        // Navigation is now handled by AppNavigator listening to auth state
    };

    return (
        <GradientBackground style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    <View style={styles.headerContainer}>
                        <Text style={styles.title}>Sign Up</Text>
                        <Text style={styles.subtitle}>Join FitVerse AI</Text>
                        <Text style={styles.description}>Your personalized fitness journey begins here.</Text>
                    </View>

                    <GlassCard style={styles.card}>

                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Full Name</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="John Doe"
                                placeholderTextColor={COLORS.text.secondary}
                                value={name}
                                onChangeText={setName}
                                autoCapitalize="words"
                            />
                        </View>

                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Email Address</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="name@example.com"
                                placeholderTextColor={COLORS.text.secondary}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>

                        <View style={styles.inputContainer}>
                            <Text style={styles.label}>Password</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Create a password"
                                placeholderTextColor={COLORS.text.secondary}
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                            />
                        </View>

                        <View style={styles.termsContainer}>
                            <Text style={styles.termsText}>By creating an account you agree to our </Text>
                            <View style={styles.termsLinks}>
                                <TouchableOpacity>
                                    <Text style={styles.footerLink}>Terms of Service</Text>
                                </TouchableOpacity>
                                <Text style={styles.termsText}> and </Text>
                                <TouchableOpacity>
                                    <Text style={styles.footerLink}>Privacy Policy</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.primaryButton}
                            onPress={handleSignup}
                        >
                            <Text style={styles.primaryButtonText}>Create Account</Text>
                        </TouchableOpacity>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>Already have an account? </Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                <Text style={styles.footerLink}>Log in</Text>
                            </TouchableOpacity>
                        </View>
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
    headerContainer: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.primary,
        fontFamily: FONTS.heading,
        marginBottom: SPACING.s,
    },
    subtitle: {
        fontSize: 36,
        fontWeight: 'bold',
        color: COLORS.text.primary,
        fontFamily: FONTS.heading,
        marginBottom: SPACING.s,
    },
    description: {
        fontSize: 16,
        color: COLORS.text.secondary,
        fontFamily: FONTS.body,
        textAlign: 'center',
        paddingHorizontal: SPACING.l,
    },
    card: {
        padding: SPACING.l,
    },
    inputContainer: {
        marginBottom: SPACING.m,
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
    termsContainer: {
        marginTop: SPACING.s,
        marginBottom: SPACING.l,
        alignItems: 'center',
    },
    termsText: {
        color: COLORS.text.secondary,
        fontSize: 12,
        fontFamily: FONTS.body,
    },
    termsLinks: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    primaryButton: {
        backgroundColor: COLORS.primary,
        height: 56,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.l,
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
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: SPACING.s,
    },
    footerText: {
        color: COLORS.text.secondary,
        fontSize: 14,
        fontFamily: FONTS.body,
    },
    footerLink: {
        color: COLORS.primary,
        fontSize: 14,
        fontWeight: '600',
        fontFamily: FONTS.body,
    },
});
