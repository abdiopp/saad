import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../../theme';
import { MatchCard, PlayerCard } from '../../components/cards';
import { players, matches, invitations } from '../../data';

interface PlayerDashboardProps {
    navigation: any;
}

export const PlayerDashboard: React.FC<PlayerDashboardProps> = ({ navigation }) => {
    // Mock current player (first player in list)
    const currentPlayer = players[0];
    const pendingInvitations = invitations.filter((i) => i.status === 'pending');
    const upcomingMatches = matches.filter((m) => m.status === 'upcoming').slice(0, 2);

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <LinearGradient
                colors={colors.gradients.primary as [string, string]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.header}
            >
                <View style={styles.headerContent}>
                    <View style={styles.profileRow}>
                        <Image source={{ uri: currentPlayer.avatar }} style={styles.avatar} />
                        <View style={styles.profileInfo}>
                            <Text style={styles.gamerTag}>{currentPlayer.gamerTag}</Text>
                            <Text style={styles.teamName}>{currentPlayer.teamName}</Text>
                        </View>
                    </View>
                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{currentPlayer.stats.wins}</Text>
                            <Text style={styles.statLabel}>Wins</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{currentPlayer.stats.kdRatio.toFixed(2)}</Text>
                            <Text style={styles.statLabel}>K/D</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{currentPlayer.stats.winRate}%</Text>
                            <Text style={styles.statLabel}>Win Rate</Text>
                        </View>
                    </View>
                </View>
            </LinearGradient>

            {/* Quick Actions */}
            <View style={styles.quickActions}>
                <TouchableOpacity style={styles.actionCard}>
                    <View style={[styles.actionIcon, { backgroundColor: colors.primary + '20' }]}>
                        <Ionicons name="person" size={24} color={colors.primary} />
                    </View>
                    <Text style={styles.actionLabel}>Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionCard}>
                    <View style={[styles.actionIcon, { backgroundColor: colors.secondary + '20' }]}>
                        <Ionicons name="stats-chart" size={24} color={colors.secondary} />
                    </View>
                    <Text style={styles.actionLabel}>Stats</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionCard}>
                    <View style={[styles.actionIcon, { backgroundColor: colors.warning + '20' }]}>
                        <Ionicons name="trophy" size={24} color={colors.warning} />
                    </View>
                    <Text style={styles.actionLabel}>Achievements</Text>
                </TouchableOpacity>
            </View>

            {/* Invitations */}
            {pendingInvitations.length > 0 && (
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Pending Invitations</Text>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{pendingInvitations.length}</Text>
                        </View>
                    </View>
                    {pendingInvitations.slice(0, 2).map((invitation) => (
                        <View key={invitation.id} style={styles.invitationCard}>
                            <Image source={{ uri: invitation.fromLogo }} style={styles.invitationLogo} />
                            <View style={styles.invitationContent}>
                                <Text style={styles.invitationType}>
                                    {invitation.type === 'team' ? 'Team Invitation' : 'Sponsor Offer'}
                                </Text>
                                <Text style={styles.invitationFrom}>{invitation.fromName}</Text>
                            </View>
                            <View style={styles.invitationActions}>
                                <TouchableOpacity style={styles.acceptButton}>
                                    <Ionicons name="checkmark" size={20} color={colors.success} />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.rejectButton}>
                                    <Ionicons name="close" size={20} color={colors.error} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                </View>
            )}

            {/* Upcoming Matches */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Your Upcoming Matches</Text>
                {upcomingMatches.map((match) => (
                    <MatchCard
                        key={match.id}
                        match={match}
                        variant="compact"
                        onPress={() => navigation.navigate('MatchDetail', { matchId: match.id })}
                    />
                ))}
            </View>

            <View style={styles.bottomPadding} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingTop: spacing.xxl + spacing.lg,
        paddingBottom: spacing.lg,
        paddingHorizontal: spacing.lg,
        borderBottomLeftRadius: borderRadius.xl,
        borderBottomRightRadius: borderRadius.xl,
    },
    headerContent: {},
    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 64,
        height: 64,
        borderRadius: 32,
        borderWidth: 3,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    profileInfo: {
        marginLeft: spacing.md,
    },
    gamerTag: {
        ...typography.h2,
        color: colors.text,
    },
    teamName: {
        ...typography.body,
        color: 'rgba(255, 255, 255, 0.8)',
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: spacing.lg,
        paddingTop: spacing.md,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.2)',
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        ...typography.h3,
        color: colors.text,
    },
    statLabel: {
        ...typography.caption,
        color: 'rgba(255, 255, 255, 0.7)',
    },
    quickActions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingHorizontal: spacing.lg,
        marginTop: spacing.lg,
    },
    actionCard: {
        alignItems: 'center',
    },
    actionIcon: {
        width: 56,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    actionLabel: {
        ...typography.caption,
        color: colors.textSecondary,
        marginTop: spacing.xs,
    },
    section: {
        paddingHorizontal: spacing.lg,
        marginTop: spacing.lg,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    sectionTitle: {
        ...typography.h3,
        color: colors.text,
    },
    badge: {
        backgroundColor: colors.error,
        paddingHorizontal: spacing.sm,
        paddingVertical: 2,
        borderRadius: borderRadius.full,
        marginLeft: spacing.sm,
    },
    badgeText: {
        ...typography.caption,
        color: colors.text,
        fontWeight: '700',
    },
    invitationCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        marginBottom: spacing.sm,
        borderWidth: 1,
        borderColor: colors.border,
    },
    invitationLogo: {
        width: 40,
        height: 40,
        borderRadius: borderRadius.sm,
    },
    invitationContent: {
        flex: 1,
        marginLeft: spacing.md,
    },
    invitationType: {
        ...typography.caption,
        color: colors.primary,
    },
    invitationFrom: {
        ...typography.body,
        color: colors.text,
        fontWeight: '600',
    },
    invitationActions: {
        flexDirection: 'row',
        gap: spacing.sm,
    },
    acceptButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.success + '20',
        justifyContent: 'center',
        alignItems: 'center',
    },
    rejectButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.error + '20',
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomPadding: {
        height: spacing.xxl,
    },
});

export default PlayerDashboard;
