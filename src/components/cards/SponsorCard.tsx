import React from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography, shadows } from '../../theme';
import { Sponsor } from '../../types';

interface SponsorCardProps {
    sponsor: Sponsor;
    onPress?: () => void;
    variant?: 'default' | 'compact';
}

export const SponsorCard: React.FC<SponsorCardProps> = ({
    sponsor,
    onPress,
    variant = 'default',
}) => {
    if (variant === 'compact') {
        return (
            <TouchableOpacity
                style={styles.compactCard}
                onPress={onPress}
                activeOpacity={0.8}
            >
                <Image source={{ uri: sponsor.logo }} style={styles.compactLogo} />
                <View style={styles.compactContent}>
                    <Text style={styles.compactName}>{sponsor.name}</Text>
                    <Text style={styles.compactIndustry}>{sponsor.industry}</Text>
                </View>
                <View style={styles.compactDeals}>
                    <Text style={styles.compactDealsCount}>{sponsor.activeDeals}</Text>
                    <Text style={styles.compactDealsLabel}>deals</Text>
                </View>
            </TouchableOpacity>
        );
    }

    // Default variant
    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <View style={styles.header}>
                <Image source={{ uri: sponsor.logo }} style={styles.logo} />
                <View style={styles.headerContent}>
                    <Text style={styles.name}>{sponsor.name}</Text>
                    <View style={styles.industryBadge}>
                        <Text style={styles.industry}>{sponsor.industry}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.statsRow}>
                <View style={styles.statItem}>
                    <Ionicons name="briefcase" size={16} color={colors.primary} />
                    <Text style={styles.statValue}>{sponsor.activeDeals}</Text>
                    <Text style={styles.statLabel}>Active Deals</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                    <Ionicons name="person" size={16} color={colors.secondary} />
                    <Text style={styles.statValue}>{sponsor.sponsoredPlayers.length}</Text>
                    <Text style={styles.statLabel}>Players</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                    <Ionicons name="people" size={16} color={colors.accent} />
                    <Text style={styles.statValue}>{sponsor.sponsoredTeams.length}</Text>
                    <Text style={styles.statLabel}>Teams</Text>
                </View>
            </View>
            <View style={styles.footer}>
                <Ionicons name="globe-outline" size={14} color={colors.textMuted} />
                <Text style={styles.website}>{sponsor.website.replace('https://', '')}</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    // Default card styles
    card: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        padding: spacing.md,
        marginBottom: spacing.md,
        ...shadows.sm,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logo: {
        width: 60,
        height: 60,
        borderRadius: borderRadius.md,
        backgroundColor: colors.surfaceLight,
    },
    headerContent: {
        marginLeft: spacing.md,
        flex: 1,
    },
    name: {
        ...typography.h4,
        color: colors.text,
    },
    industryBadge: {
        alignSelf: 'flex-start',
        backgroundColor: colors.surfaceLight,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.full,
        marginTop: spacing.xs,
    },
    industry: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: spacing.md,
        marginTop: spacing.md,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statDivider: {
        width: 1,
        backgroundColor: colors.border,
    },
    statValue: {
        ...typography.h4,
        color: colors.text,
        marginTop: spacing.xs,
    },
    statLabel: {
        ...typography.caption,
        color: colors.textMuted,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.md,
        gap: spacing.xs,
    },
    website: {
        ...typography.caption,
        color: colors.textMuted,
    },

    // Compact card styles
    compactCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        borderWidth: 1,
        borderColor: colors.border,
        padding: spacing.md,
        marginBottom: spacing.sm,
    },
    compactLogo: {
        width: 40,
        height: 40,
        borderRadius: borderRadius.sm,
        backgroundColor: colors.surfaceLight,
    },
    compactContent: {
        flex: 1,
        marginLeft: spacing.md,
    },
    compactName: {
        ...typography.body,
        color: colors.text,
        fontWeight: '600',
    },
    compactIndustry: {
        ...typography.caption,
        color: colors.textMuted,
    },
    compactDeals: {
        alignItems: 'center',
    },
    compactDealsCount: {
        ...typography.h4,
        color: colors.primary,
    },
    compactDealsLabel: {
        ...typography.caption,
        color: colors.textMuted,
    },
});

export default SponsorCard;
