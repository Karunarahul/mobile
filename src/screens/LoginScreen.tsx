import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { RootStackParamList } from '../navigation/types';
import { useAuthStore } from '../store/authStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const { login } = useAuthStore();

    const handleLogin = () => {
        // In a real app, this would call an API
        login({ email });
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
                        <Text style={styles.title}>FitVerse AI</Text>
                        <Text style={styles.subtitle}>Welcome Back</Text>
                        <Text style={styles.description}>Log in to your AI fitness coach</Text>
                    </View>

                    <GlassCard style={styles.card}>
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
                                placeholder="Enter your password"
                                placeholderTextColor={COLORS.text.secondary}
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                            />
                        </View>

                        <TouchableOpacity style={styles.forgotPassword}>
                            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.primaryButton}
                            onPress={handleLogin}
                        >
                            <Text style={styles.primaryButtonText}>Log In</Text>
                        </TouchableOpacity>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>Don't have an account? </Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                                <Text style={styles.footerLink}>Create Account</Text>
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
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: SPACING.l,
        paddingVertical: SPACING.s, // Minimum touch target
    },
    forgotPasswordText: {
        color: COLORS.primary,
        fontSize: 14,
        fontWeight: '600',
        fontFamily: FONTS.body,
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
        marginTop: SPACING.m,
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
        padding: SPACING.s, // Ensure touch target
    },
});
