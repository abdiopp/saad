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
import { Match } from '../../types';

const { width } = Dimensions.get('window');

interface MatchCardProps {
    match: Match;
    onPress?: () => void;
    variant?: 'default' | 'compact' | 'featured';
}

export const MatchCard: React.FC<MatchCardProps> = ({
    match,
    onPress,
    variant = 'default',
}) => {
    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const isLive = match.status === 'live';
    const isCompleted = match.status === 'completed';

    if (variant === 'compact') {
        return (
            <TouchableOpacity
                style={styles.compactCard}
                onPress={onPress}
                activeOpacity={0.8}
            >
                <View style={styles.compactTeams}>
                    <View style={styles.compactTeamRow}>
                        <Image source={{ uri: match.team1.logo }} style={styles.compactLogo} />
                        <Text style={styles.compactTeamName} numberOfLines={1}>{match.team1.name}</Text>
                        {(isLive || isCompleted) && (
                            <Text style={[styles.compactScore, match.team1.score! > match.team2.score! && styles.winningScore]}>
                                {match.team1.score}
                            </Text>
                        )}
                    </View>
                    <View style={styles.compactTeamRow}>
                        <Image source={{ uri: match.team2.logo }} style={styles.compactLogo} />
                        <Text style={styles.compactTeamName} numberOfLines={1}>{match.team2.name}</Text>
                        {(isLive || isCompleted) && (
                            <Text style={[styles.compactScore, match.team2.score! > match.team1.score! && styles.winningScore]}>
                                {match.team2.score}
                            </Text>
                        )}
                    </View>
                </View>
                {isLive && (
                    <View style={styles.liveBadgeCompact}>
                        <View style={styles.liveIndicator} />
                        <Text style={styles.liveText}>LIVE</Text>
                    </View>
                )}
                {!isLive && (
                    <Text style={styles.compactTime}>
                        {isCompleted ? 'Final' : `${formatDate(match.date)} • ${match.time}`}
                    </Text>
                )}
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
                    colors={isLive ? [colors.error, colors.primaryDark] : colors.gradients.card as [string, string]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.featuredGradient}
                >
                    {isLive && (
                        <View style={styles.liveBadgeFeatured}>
                            <View style={styles.liveIndicator} />
                            <Text style={styles.liveText}>LIVE NOW</Text>
                        </View>
                    )}
                    <View style={styles.featuredTeams}>
                        <View style={styles.featuredTeamSection}>
                            <Image source={{ uri: match.team1.logo }} style={styles.featuredLogo} />
                            <Text style={styles.featuredTeamName}>{match.team1.name}</Text>
                            {(isLive || isCompleted) && (
                                <Text style={styles.featuredScore}>{match.team1.score}</Text>
                            )}
                        </View>
                        <View style={styles.featuredVs}>
                            <Text style={styles.vsText}>VS</Text>
                            {!isLive && !isCompleted && (
                                <>
                                    <Text style={styles.featuredDate}>{formatDate(match.date)}</Text>
                                    <Text style={styles.featuredTime}>{match.time}</Text>
                                </>
                            )}
                        </View>
                        <View style={styles.featuredTeamSection}>
                            <Image source={{ uri: match.team2.logo }} style={styles.featuredLogo} />
                            <Text style={styles.featuredTeamName}>{match.team2.name}</Text>
                            {(isLive || isCompleted) && (
                                <Text style={styles.featuredScore}>{match.team2.score}</Text>
                            )}
                        </View>
                    </View>
                    <View style={styles.featuredMeta}>
                        <Text style={styles.featuredTournament}>{match.tournament}</Text>
                        <Text style={styles.featuredBestOf}>BO{match.bestOf}</Text>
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
            {isLive && (
                <View style={styles.liveBadge}>
                    <View style={styles.liveIndicator} />
                    <Text style={styles.liveText}>LIVE</Text>
                </View>
            )}
            <Text style={styles.tournament}>{match.tournament}</Text>
            <View style={styles.teamsContainer}>
                <View style={styles.team}>
                    <Image source={{ uri: match.team1.logo }} style={styles.logo} />
                    <Text style={styles.teamName} numberOfLines={1}>{match.team1.name}</Text>
                </View>
                <View style={styles.scoreContainer}>
                    {isLive || isCompleted ? (
                        <View style={styles.scores}>
                            <Text style={[styles.score, match.team1.score! > match.team2.score! && styles.winningScore]}>
                                {match.team1.score}
                            </Text>
                            <Text style={styles.scoreDivider}>-</Text>
                            <Text style={[styles.score, match.team2.score! > match.team1.score! && styles.winningScore]}>
                                {match.team2.score}
                            </Text>
                        </View>
                    ) : (
                        <View style={styles.timeContainer}>
                            <Text style={styles.date}>{formatDate(match.date)}</Text>
                            <Text style={styles.time}>{match.time}</Text>
                        </View>
                    )}
                </View>
                <View style={styles.team}>
                    <Image source={{ uri: match.team2.logo }} style={styles.logo} />
                    <Text style={styles.teamName} numberOfLines={1}>{match.team2.name}</Text>
                </View>
            </View>
            <View style={styles.metaRow}>
                <Text style={styles.bestOf}>Best of {match.bestOf}</Text>
                {match.streamUrl && (
                    <View style={styles.streamBadge}>
                        <Ionicons name="videocam" size={12} color={colors.error} />
                        <Text style={styles.streamText}>Watch</Text>
                    </View>
                )}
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
    liveBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(239, 68, 68, 0.2)',
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.full,
        marginBottom: spacing.sm,
    },
    liveIndicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.error,
        marginRight: spacing.xs,
    },
    liveText: {
        ...typography.caption,
        color: colors.error,
        fontWeight: '700',
    },
    tournament: {
        ...typography.caption,
        color: colors.textMuted,
        textAlign: 'center',
        marginBottom: spacing.md,
    },
    teamsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    team: {
        alignItems: 'center',
        flex: 1,
    },
    logo: {
        width: 50,
        height: 50,
        borderRadius: borderRadius.sm,
        marginBottom: spacing.sm,
    },
    teamName: {
        ...typography.bodySmall,
        color: colors.text,
        textAlign: 'center',
        fontWeight: '600',
    },
    scoreContainer: {
        alignItems: 'center',
        paddingHorizontal: spacing.md,
    },
    scores: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    score: {
        ...typography.h2,
        color: colors.textSecondary,
    },
    winningScore: {
        color: colors.primary,
    },
    scoreDivider: {
        ...typography.h3,
        color: colors.textMuted,
        marginHorizontal: spacing.sm,
    },
    timeContainer: {
        alignItems: 'center',
    },
    date: {
        ...typography.bodySmall,
        color: colors.text,
        fontWeight: '600',
    },
    time: {
        ...typography.caption,
        color: colors.textMuted,
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: spacing.md,
        gap: spacing.md,
    },
    bestOf: {
        ...typography.caption,
        color: colors.textMuted,
    },
    streamBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    streamText: {
        ...typography.caption,
        color: colors.error,
    },

    // Compact card styles
    compactCard: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        borderWidth: 1,
        borderColor: colors.border,
        padding: spacing.md,
        marginBottom: spacing.sm,
    },
    compactTeams: {
        gap: spacing.sm,
    },
    compactTeamRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    compactLogo: {
        width: 24,
        height: 24,
        borderRadius: borderRadius.xs,
        marginRight: spacing.sm,
    },
    compactTeamName: {
        ...typography.bodySmall,
        color: colors.text,
        flex: 1,
    },
    compactScore: {
        ...typography.body,
        color: colors.textSecondary,
        fontWeight: '600',
        width: 24,
        textAlign: 'center',
    },
    liveBadgeCompact: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.sm,
    },
    compactTime: {
        ...typography.caption,
        color: colors.textMuted,
        marginTop: spacing.sm,
    },

    // Featured card styles
    featuredCard: {
        width: width - spacing.lg * 2,
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        marginBottom: spacing.md,
        ...shadows.lg,
    },
    featuredGradient: {
        padding: spacing.lg,
    },
    liveBadgeFeatured: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'center',
        marginBottom: spacing.md,
    },
    featuredTeams: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    featuredTeamSection: {
        alignItems: 'center',
        flex: 1,
    },
    featuredLogo: {
        width: 64,
        height: 64,
        borderRadius: borderRadius.md,
        marginBottom: spacing.sm,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    featuredTeamName: {
        ...typography.body,
        color: colors.text,
        fontWeight: '600',
        textAlign: 'center',
    },
    featuredScore: {
        ...typography.h1,
        color: colors.text,
        marginTop: spacing.sm,
    },
    featuredVs: {
        alignItems: 'center',
        paddingHorizontal: spacing.md,
    },
    vsText: {
        ...typography.h3,
        color: colors.textMuted,
    },
    featuredDate: {
        ...typography.body,
        color: colors.text,
        marginTop: spacing.sm,
    },
    featuredTime: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    featuredMeta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: spacing.lg,
        paddingTop: spacing.md,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.1)',
    },
    featuredTournament: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    featuredBestOf: {
        ...typography.caption,
        color: colors.textSecondary,
    },
});

export default MatchCard;
