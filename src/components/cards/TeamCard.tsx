import React from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
    ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography, shadows } from '../../theme';
import { Team } from '../../types';

const { width } = Dimensions.get('window');

interface TeamCardProps {
    team: Team;
    onPress?: () => void;
    variant?: 'default' | 'compact' | 'featured';
}

export const TeamCard: React.FC<TeamCardProps> = ({
    team,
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
                <Image source={{ uri: team.logo }} style={styles.compactLogo} />
                <View style={styles.compactContent}>
                    <Text style={styles.compactName}>{team.name}</Text>
                    <Text style={styles.compactRegion}>{team.region}</Text>
                </View>
                <View style={styles.compactStats}>
                    <Text style={styles.compactRanking}>#{team.stats.ranking}</Text>
                </View>
            </TouchableOpacity>
        );
    }

    if (variant === 'featured') {
        return (
            <TouchableOpacity
                style={styles.featuredCard}
                onPress={onPress}
                activeOpacity={0.8}
            >
                <ImageBackground
                    source={{ uri: team.banner }}
                    style={styles.featuredBanner}
                    imageStyle={styles.featuredBannerImage}
                >
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.9)']}
                        style={styles.featuredOverlay}
                    >
                        <View style={styles.featuredHeader}>
                            <Image source={{ uri: team.logo }} style={styles.featuredLogo} />
                            <View style={styles.featuredRankBadge}>
                                <Text style={styles.featuredRank}>#{team.stats.ranking}</Text>
                            </View>
                        </View>
                        <View style={styles.featuredContent}>
                            <Text style={styles.featuredName}>{team.name}</Text>
                            <Text style={styles.featuredRegion}>{team.region}</Text>
                            <View style={styles.featuredStatsRow}>
                                <View style={styles.featuredStatItem}>
                                    <Text style={styles.featuredStatValue}>{team.stats.wins}</Text>
                                    <Text style={styles.featuredStatLabel}>Wins</Text>
                                </View>
                                <View style={styles.featuredStatItem}>
                                    <Text style={styles.featuredStatValue}>{team.stats.winRate}%</Text>
                                    <Text style={styles.featuredStatLabel}>Win Rate</Text>
                                </View>
                                <View style={styles.featuredStatItem}>
                                    <Text style={styles.featuredStatValue}>{team.stats.tournamentWins}</Text>
                                    <Text style={styles.featuredStatLabel}>Trophies</Text>
                                </View>
                            </View>
                        </View>
                    </LinearGradient>
                </ImageBackground>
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
            <Image source={{ uri: team.banner }} style={styles.banner} />
            <LinearGradient
                colors={['transparent', colors.surface]}
                style={styles.bannerOverlay}
            />
            <View style={styles.content}>
                <Image source={{ uri: team.logo }} style={styles.logo} />
                <View style={styles.info}>
                    <Text style={styles.name}>{team.name}</Text>
                    <View style={styles.metaRow}>
                        <Ionicons name="location" size={12} color={colors.textMuted} />
                        <Text style={styles.region}>{team.region}</Text>
                        <View style={styles.dot} />
                        <Ionicons name="people" size={12} color={colors.textMuted} />
                        <Text style={styles.playerCount}>{team.players.length} players</Text>
                    </View>
                </View>
                <View style={styles.rankingBadge}>
                    <Text style={styles.ranking}>#{team.stats.ranking}</Text>
                </View>
            </View>
            <View style={styles.statsRow}>
                <View style={styles.statItem}>
                    <Text style={styles.statValue}>{team.stats.wins}</Text>
                    <Text style={styles.statLabel}>Wins</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                    <Text style={[styles.statValue, { color: colors.success }]}>
                        {team.stats.winRate}%
                    </Text>
                    <Text style={styles.statLabel}>Win Rate</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                    <Text style={[styles.statValue, { color: colors.warning }]}>
                        {team.stats.tournamentWins}
                    </Text>
                    <Text style={styles.statLabel}>Titles</Text>
                </View>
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
        marginBottom: spacing.md,
        overflow: 'hidden',
        ...shadows.md,
    },
    banner: {
        width: '100%',
        height: 80,
    },
    bannerOverlay: {
        position: 'absolute',
        top: 40,
        left: 0,
        right: 0,
        height: 40,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        marginTop: -30,
    },
    logo: {
        width: 60,
        height: 60,
        borderRadius: borderRadius.md,
        borderWidth: 2,
        borderColor: colors.border,
    },
    info: {
        flex: 1,
        marginLeft: spacing.md,
    },
    name: {
        ...typography.h4,
        color: colors.text,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.xs,
        gap: spacing.xs,
    },
    region: {
        ...typography.caption,
        color: colors.textMuted,
    },
    dot: {
        width: 3,
        height: 3,
        borderRadius: 2,
        backgroundColor: colors.textMuted,
        marginHorizontal: spacing.xs,
    },
    playerCount: {
        ...typography.caption,
        color: colors.textMuted,
    },
    rankingBadge: {
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.sm,
    },
    ranking: {
        ...typography.button,
        color: colors.text,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: spacing.md,
        marginHorizontal: spacing.md,
        marginBottom: spacing.sm,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statDivider: {
        width: 1,
        height: '100%',
        backgroundColor: colors.border,
    },
    statValue: {
        ...typography.h4,
        color: colors.text,
    },
    statLabel: {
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
        width: 48,
        height: 48,
        borderRadius: borderRadius.sm,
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
    compactRegion: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    compactStats: {
        alignItems: 'center',
    },
    compactRanking: {
        ...typography.h4,
        color: colors.primary,
    },

    // Featured card styles
    featuredCard: {
        width: width - spacing.lg * 2,
        height: 220,
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        marginBottom: spacing.md,
        ...shadows.lg,
    },
    featuredBanner: {
        flex: 1,
    },
    featuredBannerImage: {
        borderRadius: borderRadius.lg,
    },
    featuredOverlay: {
        flex: 1,
        padding: spacing.lg,
        justifyContent: 'space-between',
    },
    featuredHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    featuredLogo: {
        width: 60,
        height: 60,
        borderRadius: borderRadius.md,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    featuredRankBadge: {
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.sm,
    },
    featuredRank: {
        ...typography.button,
        color: colors.text,
    },
    featuredContent: {
        marginTop: 'auto',
    },
    featuredName: {
        ...typography.h2,
        color: colors.text,
    },
    featuredRegion: {
        ...typography.body,
        color: colors.textSecondary,
    },
    featuredStatsRow: {
        flexDirection: 'row',
        marginTop: spacing.md,
        gap: spacing.lg,
    },
    featuredStatItem: {
        alignItems: 'center',
    },
    featuredStatValue: {
        ...typography.h4,
        color: colors.text,
    },
    featuredStatLabel: {
        ...typography.caption,
        color: colors.textSecondary,
    },
});

export default TeamCard;
