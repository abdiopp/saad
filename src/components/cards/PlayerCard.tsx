import React from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography, shadows } from '../../theme';
import { Player } from '../../types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - spacing.lg * 3) / 2;

interface PlayerCardProps {
    player: Player;
    onPress?: () => void;
    variant?: 'default' | 'compact' | 'featured';
}

export const PlayerCard: React.FC<PlayerCardProps> = ({
    player,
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
                <Image source={{ uri: player.avatar }} style={styles.compactAvatar} />
                <View style={styles.compactContent}>
                    <Text style={styles.compactTag}>{player.gamerTag}</Text>
                    <Text style={styles.compactName}>{player.name}</Text>
                    {player.teamName && (
                        <Text style={styles.compactTeam}>{player.teamName}</Text>
                    )}
                </View>
                <View style={styles.compactStats}>
                    <Text style={styles.statValue}>{player.stats.kdRatio.toFixed(2)}</Text>
                    <Text style={styles.statLabel}>K/D</Text>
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
                <LinearGradient
                    colors={colors.gradients.primary as [string, string]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.featuredGradient}
                >
                    <Image source={{ uri: player.avatar }} style={styles.featuredAvatar} />
                    <View style={styles.featuredContent}>
                        <Text style={styles.featuredTag}>{player.gamerTag}</Text>
                        <Text style={styles.featuredName}>{player.name}</Text>
                        <View style={styles.featuredMeta}>
                            <Text style={styles.featuredRole}>{player.role}</Text>
                            <View style={styles.dot} />
                            <Text style={styles.featuredTeam}>{player.teamName}</Text>
                        </View>
                    </View>
                    <View style={styles.featuredStats}>
                        <View style={styles.featuredStatItem}>
                            <Text style={styles.featuredStatValue}>{player.stats.wins}</Text>
                            <Text style={styles.featuredStatLabel}>Wins</Text>
                        </View>
                        <View style={styles.featuredStatItem}>
                            <Text style={styles.featuredStatValue}>{player.stats.winRate}%</Text>
                            <Text style={styles.featuredStatLabel}>Win Rate</Text>
                        </View>
                    </View>
                </LinearGradient>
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
            <View style={styles.cardBorder}>
                <Image source={{ uri: player.avatar }} style={styles.avatar} />
                <View style={styles.content}>
                    <Text style={styles.gamerTag}>{player.gamerTag}</Text>
                    <Text style={styles.name}>{player.name}</Text>
                    <View style={styles.meta}>
                        <View style={styles.roleContainer}>
                            <Ionicons name="game-controller" size={12} color={colors.primary} />
                            <Text style={styles.role}>{player.role}</Text>
                        </View>
                    </View>
                    {player.teamName && (
                        <View style={styles.teamBadge}>
                            <Text style={styles.teamName}>{player.teamName}</Text>
                        </View>
                    )}
                </View>
                <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{player.stats.kdRatio.toFixed(2)}</Text>
                        <Text style={styles.statLabel}>K/D</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={[styles.statValue, { color: colors.success }]}>
                            {player.stats.winRate}%
                        </Text>
                        <Text style={styles.statLabel}>Win</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    // Default card styles
    card: {
        width: CARD_WIDTH,
        marginBottom: spacing.md,
        borderRadius: borderRadius.lg,
        ...shadows.md,
    },
    cardBorder: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        padding: spacing.md,
        overflow: 'hidden',
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        alignSelf: 'center',
        marginBottom: spacing.sm,
        borderWidth: 2,
        borderColor: colors.primary,
    },
    content: {
        alignItems: 'center',
    },
    gamerTag: {
        ...typography.h4,
        color: colors.primary,
        textAlign: 'center',
    },
    name: {
        ...typography.bodySmall,
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: spacing.xs,
    },
    meta: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.sm,
    },
    roleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    role: {
        ...typography.caption,
        color: colors.textMuted,
    },
    teamBadge: {
        backgroundColor: colors.surfaceLight,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.full,
        marginTop: spacing.sm,
    },
    teamName: {
        ...typography.caption,
        color: colors.secondary,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: spacing.md,
        paddingTop: spacing.md,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    statItem: {
        alignItems: 'center',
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
    compactAvatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 2,
        borderColor: colors.primary,
    },
    compactContent: {
        flex: 1,
        marginLeft: spacing.md,
    },
    compactTag: {
        ...typography.body,
        color: colors.text,
        fontWeight: '600',
    },
    compactName: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    compactTeam: {
        ...typography.caption,
        color: colors.primary,
        marginTop: spacing.xs,
    },
    compactStats: {
        alignItems: 'center',
    },

    // Featured card styles
    featuredCard: {
        width: width - spacing.lg * 2,
        height: 180,
        marginBottom: spacing.md,
        borderRadius: borderRadius.lg,
        ...shadows.lg,
    },
    featuredGradient: {
        flex: 1,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        flexDirection: 'row',
    },
    featuredAvatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    featuredContent: {
        flex: 1,
        marginLeft: spacing.lg,
        justifyContent: 'center',
    },
    featuredTag: {
        ...typography.h2,
        color: colors.text,
    },
    featuredName: {
        ...typography.body,
        color: 'rgba(255, 255, 255, 0.8)',
    },
    featuredMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.sm,
    },
    featuredRole: {
        ...typography.caption,
        color: 'rgba(255, 255, 255, 0.7)',
    },
    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        marginHorizontal: spacing.sm,
    },
    featuredTeam: {
        ...typography.caption,
        color: 'rgba(255, 255, 255, 0.7)',
    },
    featuredStats: {
        justifyContent: 'center',
    },
    featuredStatItem: {
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    featuredStatValue: {
        ...typography.h3,
        color: colors.text,
    },
    featuredStatLabel: {
        ...typography.caption,
        color: 'rgba(255, 255, 255, 0.7)',
    },
});

export default PlayerCard;
