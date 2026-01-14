import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography, shadows } from '../../theme';
import { UserRole } from '../../types';

const { width } = Dimensions.get('window');

interface RoleOption {
    role: UserRole;
    title: string;
    description: string;
    icon: string;
    gradient: string[];
}

const roles: RoleOption[] = [
    {
        role: 'player',
        title: 'Player',
        description: 'Manage your profile, stats, team invitations, and sponsorships',
        icon: 'game-controller',
        gradient: [colors.primary, colors.primaryDark],
    },
    {
        role: 'manager',
        title: 'Team Manager',
        description: 'Build your team, manage roster, and handle sponsor deals',
        icon: 'people',
        gradient: [colors.secondary, colors.secondaryDark],
    },
    {
        role: 'sponsor',
        title: 'Sponsor',
        description: 'Discover talent, sponsor players and teams',
        icon: 'briefcase',
        gradient: [colors.accent, colors.accentDark],
    },
    {
        role: 'business',
        title: 'Business / Organization',
        description: 'Hire players and teams for events and promotions',
        icon: 'business',
        gradient: [colors.warning, '#B45309'],
    },
];

interface RoleSelectionScreenProps {
    navigation: any;
}

export const RoleSelectionScreen: React.FC<RoleSelectionScreenProps> = ({ navigation }) => {
    const handleRoleSelect = (role: UserRole) => {
        navigation.navigate('Login', { role });
    };

    const handleViewerContinue = () => {
        navigation.navigate('Main', { role: 'viewer' });
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Choose Your Role</Text>
                <Text style={styles.subtitle}>
                    Select how you want to use NEXUS eSports
                </Text>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.rolesContainer}
                showsVerticalScrollIndicator={false}
            >
                {roles.map((item) => (
                    <TouchableOpacity
                        key={item.role}
                        style={styles.roleCard}
                        onPress={() => handleRoleSelect(item.role)}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={item.gradient as [string, string]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.roleGradient}
                        >
                            <View style={styles.roleIconContainer}>
                                <Ionicons name={item.icon as any} size={32} color={colors.text} />
                            </View>
                            <View style={styles.roleContent}>
                                <Text style={styles.roleTitle}>{item.title}</Text>
                                <Text style={styles.roleDescription}>{item.description}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={24} color="rgba(255,255,255,0.7)" />
                        </LinearGradient>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <TouchableOpacity
                style={styles.viewerButton}
                onPress={handleViewerContinue}
                activeOpacity={0.8}
            >
                <Ionicons name="eye-outline" size={20} color={colors.textSecondary} />
                <Text style={styles.viewerText}>Continue as Viewer</Text>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: spacing.xxl + spacing.xl,
    },
    header: {
        paddingHorizontal: spacing.lg,
        marginBottom: spacing.lg,
    },
    title: {
        ...typography.h1,
        color: colors.text,
        marginBottom: spacing.sm,
    },
    subtitle: {
        ...typography.body,
        color: colors.textSecondary,
    },
    scrollView: {
        flex: 1,
    },
    rolesContainer: {
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.lg,
    },
    roleCard: {
        marginBottom: spacing.md,
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        ...shadows.md,
    },
    roleGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.lg,
    },
    roleIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    roleContent: {
        flex: 1,
        marginLeft: spacing.md,
        marginRight: spacing.sm,
    },
    roleTitle: {
        ...typography.h4,
        color: colors.text,
        marginBottom: spacing.xs,
    },
    roleDescription: {
        ...typography.bodySmall,
        color: 'rgba(255,255,255,0.8)',
    },
    viewerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: spacing.lg,
        marginHorizontal: spacing.lg,
        marginBottom: spacing.xl,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: borderRadius.md,
        gap: spacing.sm,
    },
    viewerText: {
        ...typography.button,
        color: colors.textSecondary,
    },
});

export default RoleSelectionScreen;
