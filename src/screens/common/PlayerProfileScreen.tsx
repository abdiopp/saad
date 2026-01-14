import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../../theme';
import { StatsGrid, Button } from '../../components/ui';
import { players, teams } from '../../data';

interface PlayerProfileScreenProps {
    navigation: any;
    route: any;
}

export const PlayerProfileScreen: React.FC<PlayerProfileScreenProps> = ({
    navigation,
    route,
}) => {
    const playerId = route.params?.playerId;
    const player = players.find((p) => p.id === playerId) || players[0];
    const team = player.teamId ? teams.find((t) => t.id === player.teamId) : null;

    const statsData = [
        { label: 'K/D Ratio', value: player.stats.kdRatio.toFixed(2), color: colors.primary },
        { label: 'Win Rate', value: `${player.stats.winRate}%`, color: colors.success },
        { label: 'Games', value: player.stats.gamesPlayed, color: colors.accent },
        { label: 'Kills', value: player.stats.kills.toLocaleString(), color: colors.error },
        { label: 'Deaths', value: player.stats.deaths.toLocaleString(), color: colors.textMuted },
        { label: 'Assists', value: player.stats.assists.toLocaleString(), color: colors.secondary },
    ];

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Header with back button */}
            <View style={styles.headerButtons}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={colors.text} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.shareButton}>
                    <Ionicons name="share-outline" size={24} color={colors.text} />
                </TouchableOpacity>
            </View>

            {/* Profile Header */}
            <View style={styles.profileHeader}>
                <LinearGradient
                    colors={colors.gradients.primary as [string, string]}
                    style={styles.avatarContainer}
                >
                    <Image source={{ uri: player.avatar }} style={styles.avatar} />
                </LinearGradient>
                <Text style={styles.gamerTag}>{player.gamerTag}</Text>
                <Text style={styles.name}>{player.name}</Text>
                <View style={styles.metaRow}>
                    <View style={styles.metaItem}>
                        <Ionicons name="flag" size={14} color={colors.textMuted} />
                        <Text style={styles.metaText}>{player.country}</Text>
                    </View>
                    <View style={styles.metaDot} />
                    <View style={styles.metaItem}>
                        <Ionicons name="game-controller" size={14} color={colors.textMuted} />
                        <Text style={styles.metaText}>{player.role}</Text>
                    </View>
                </View>
                {team && (
                    <TouchableOpacity
                        style={styles.teamBadge}
                        onPress={() => navigation.navigate('TeamProfile', { teamId: team.id })}
                    >
                        <Image source={{ uri: team.logo }} style={styles.teamLogo} />
                        <Text style={styles.teamName}>{team.name}</Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* Stats Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Statistics</Text>
                <View style={styles.statsCard}>
                    <StatsGrid stats={statsData} columns={3} />
                </View>
            </View>

            {/* Achievements Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Achievements</Text>
                {player.achievements.map((achievement) => (
                    <View key={achievement.id} style={styles.achievementCard}>
                        <View style={styles.achievementIcon}>
                            <Ionicons name="trophy" size={24} color={colors.warning} />
                        </View>
                        <View style={styles.achievementContent}>
                            <Text style={styles.achievementTitle}>{achievement.title}</Text>
                            <Text style={styles.achievementDesc}>{achievement.description}</Text>
                            <Text style={styles.achievementDate}>{achievement.date}</Text>
                        </View>
                    </View>
                ))}
            </View>

            {/* Bio Section */}
            {player.bio && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>About</Text>
                    <View style={styles.bioCard}>
                        <Text style={styles.bioText}>{player.bio}</Text>
                    </View>
                </View>
            )}

            <View style={styles.bottomPadding} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    headerButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: spacing.xxl + spacing.sm,
        paddingHorizontal: spacing.lg,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    shareButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileHeader: {
        alignItems: 'center',
        paddingTop: spacing.xxl + spacing.xxl,
        paddingBottom: spacing.lg,
    },
    avatarContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        padding: 4,
        marginBottom: spacing.md,
    },
    avatar: {
        width: '100%',
        height: '100%',
        borderRadius: 58,
    },
    gamerTag: {
        ...typography.h2,
        color: colors.primary,
    },
    name: {
        ...typography.body,
        color: colors.textSecondary,
        marginTop: spacing.xs,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.sm,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    metaDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.textMuted,
        marginHorizontal: spacing.sm,
    },
    metaText: {
        ...typography.bodySmall,
        color: colors.textMuted,
    },
    teamBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.full,
        marginTop: spacing.md,
        gap: spacing.sm,
    },
    teamLogo: {
        width: 24,
        height: 24,
        borderRadius: borderRadius.xs,
    },
    teamName: {
        ...typography.bodySmall,
        color: colors.text,
        fontWeight: '600',
    },
    section: {
        paddingHorizontal: spacing.lg,
        marginTop: spacing.lg,
    },
    sectionTitle: {
        ...typography.h3,
        color: colors.text,
        marginBottom: spacing.md,
    },
    statsCard: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
    },
    achievementCard: {
        flexDirection: 'row',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        marginBottom: spacing.sm,
        borderWidth: 1,
        borderColor: colors.border,
    },
    achievementIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    achievementContent: {
        flex: 1,
        marginLeft: spacing.md,
    },
    achievementTitle: {
        ...typography.body,
        color: colors.text,
        fontWeight: '600',
    },
    achievementDesc: {
        ...typography.caption,
        color: colors.textSecondary,
        marginTop: spacing.xs,
    },
    achievementDate: {
        ...typography.caption,
        color: colors.textMuted,
        marginTop: spacing.xs,
    },
    bioCard: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
    },
    bioText: {
        ...typography.body,
        color: colors.textSecondary,
        lineHeight: 24,
    },
    bottomPadding: {
        height: spacing.xxl,
    },
});

export default PlayerProfileScreen;
