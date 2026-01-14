import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../../theme';
import { Button } from '../../components/ui/Button';
import { UserRole } from '../../types';

interface SignupScreenProps {
    navigation: any;
    route: any;
}

interface RoleFields {
    [key: string]: { placeholder: string; icon: string; key: string }[];
}

const roleFields: RoleFields = {
    player: [
        { placeholder: 'Gamer Tag', icon: 'game-controller-outline', key: 'gamerTag' },
        { placeholder: 'Country', icon: 'globe-outline', key: 'country' },
        { placeholder: 'Preferred Role (e.g., Entry Fragger)', icon: 'person-outline', key: 'preferredRole' },
    ],
    manager: [
        { placeholder: 'Team Name', icon: 'people-outline', key: 'teamName' },
        { placeholder: 'Organization', icon: 'business-outline', key: 'organization' },
        { placeholder: 'Region', icon: 'earth-outline', key: 'region' },
    ],
    sponsor: [
        { placeholder: 'Company Name', icon: 'business-outline', key: 'companyName' },
        { placeholder: 'Industry', icon: 'briefcase-outline', key: 'industry' },
        { placeholder: 'Website', icon: 'globe-outline', key: 'website' },
    ],
    business: [
        { placeholder: 'Organization Name', icon: 'business-outline', key: 'orgName' },
        { placeholder: 'Industry', icon: 'briefcase-outline', key: 'industry' },
        { placeholder: 'Website', icon: 'globe-outline', key: 'website' },
    ],
};

const roleLabels: Record<UserRole, string> = {
    player: 'Player',
    manager: 'Team Manager',
    sponsor: 'Sponsor',
    business: 'Business / Organization',
    viewer: 'Viewer',
};

export const SignupScreen: React.FC<SignupScreenProps> = ({ navigation, route }) => {
    const role: UserRole = route.params?.role || 'player';
    const [formData, setFormData] = useState<Record<string, string>>({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [showPassword, setShowPassword] = useState(false);

    const updateField = (key: string, value: string) => {
        setFormData({ ...formData, [key]: value });
    };

    const handleSignup = () => {
        // UI only - navigate to main app
        navigation.replace('Main', { role });
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color={colors.text} />
                </TouchableOpacity>

                <View style={styles.header}>
                    <Text style={styles.title}>Create Account</Text>
                    <View style={styles.roleBadge}>
                        <Text style={styles.roleText}>{roleLabels[role]}</Text>
                    </View>
                </View>

                <View style={styles.form}>
                    {/* Common fields */}
                    <View style={styles.inputContainer}>
                        <Ionicons name="person-outline" size={20} color={colors.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Full Name"
                            placeholderTextColor={colors.textMuted}
                            value={formData.fullName}
                            onChangeText={(v) => updateField('fullName', v)}
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Ionicons name="mail-outline" size={20} color={colors.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Email"
                            placeholderTextColor={colors.textMuted}
                            value={formData.email}
                            onChangeText={(v) => updateField('email', v)}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Ionicons name="lock-closed-outline" size={20} color={colors.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Password"
                            placeholderTextColor={colors.textMuted}
                            value={formData.password}
                            onChangeText={(v) => updateField('password', v)}
                            secureTextEntry={!showPassword}
                        />
                        <TouchableOpacity
                            onPress={() => setShowPassword(!showPassword)}
                            style={styles.eyeButton}
                        >
                            <Ionicons
                                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                size={20}
                                color={colors.textMuted}
                            />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.inputContainer}>
                        <Ionicons name="lock-closed-outline" size={20} color={colors.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Confirm Password"
                            placeholderTextColor={colors.textMuted}
                            value={formData.confirmPassword}
                            onChangeText={(v) => updateField('confirmPassword', v)}
                            secureTextEntry={!showPassword}
                        />
                    </View>

                    {/* Role-specific fields */}
                    <View style={styles.roleSection}>
                        <Text style={styles.roleSectionTitle}>Profile Details</Text>
                        {roleFields[role]?.map((field) => (
                            <View key={field.key} style={styles.inputContainer}>
                                <Ionicons name={field.icon as any} size={20} color={colors.textMuted} style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder={field.placeholder}
                                    placeholderTextColor={colors.textMuted}
                                    value={formData[field.key] || ''}
                                    onChangeText={(v) => updateField(field.key, v)}
                                />
                            </View>
                        ))}
                    </View>

                    <Button
                        title="Create Account"
                        onPress={handleSignup}
                        fullWidth
                        style={styles.signupButton}
                    />

                    <Text style={styles.terms}>
                        By signing up, you agree to our{' '}
                        <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
                        <Text style={styles.termsLink}>Privacy Policy</Text>
                    </Text>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Already have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Login', { role })}>
                        <Text style={styles.loginLink}>Sign In</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.xxl,
        paddingBottom: spacing.xl,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    header: {
        marginBottom: spacing.lg,
    },
    title: {
        ...typography.h1,
        color: colors.text,
        marginBottom: spacing.sm,
    },
    roleBadge: {
        alignSelf: 'flex-start',
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.full,
    },
    roleText: {
        ...typography.caption,
        color: colors.text,
        fontWeight: '600',
    },
    form: {
        flex: 1,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        borderWidth: 1,
        borderColor: colors.border,
        paddingHorizontal: spacing.md,
        marginBottom: spacing.md,
    },
    inputIcon: {
        marginRight: spacing.sm,
    },
    input: {
        flex: 1,
        paddingVertical: spacing.md,
        color: colors.text,
        ...typography.body,
    },
    eyeButton: {
        padding: spacing.sm,
    },
    roleSection: {
        marginTop: spacing.md,
        marginBottom: spacing.lg,
    },
    roleSectionTitle: {
        ...typography.h4,
        color: colors.text,
        marginBottom: spacing.md,
    },
    signupButton: {
        marginBottom: spacing.md,
    },
    terms: {
        ...typography.caption,
        color: colors.textMuted,
        textAlign: 'center',
        marginBottom: spacing.lg,
    },
    termsLink: {
        color: colors.primary,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: spacing.md,
    },
    footerText: {
        ...typography.body,
        color: colors.textSecondary,
    },
    loginLink: {
        ...typography.body,
        color: colors.primary,
        fontWeight: '600',
    },
});

export default SignupScreen;
