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
import { TeamCard, PlayerCard } from '../../components/cards';
import { teams, players, sponsors as sponsorsData, contracts } from '../../data';

interface ManagerDashboardProps {
    navigation: any;
}

export const ManagerDashboard: React.FC<ManagerDashboardProps> = ({ navigation }) => {
    // Mock current team (first team)
    const currentTeam = teams[0];
    const teamPlayers = players.filter((p) => p.teamId === currentTeam.id);
    const teamSponsors = sponsorsData.filter((s) => currentTeam.sponsors.includes(s.id));
    const pendingOffers = contracts.filter((c) => c.status === 'pending' && c.toId === currentTeam.id);

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <LinearGradient
                colors={colors.gradients.secondary as [string, string]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.header}
            >
                <View style={styles.headerContent}>
                    <Text style={styles.headerLabel}>Team Manager</Text>
                    <View style={styles.teamRow}>
                        <Image source={{ uri: currentTeam.logo }} style={styles.teamLogo} />
                        <View style={styles.teamInfo}>
                            <Text style={styles.teamName}>{currentTeam.name}</Text>
                            <Text style={styles.teamRank}>Rank #{currentTeam.stats.ranking}</Text>
                        </View>
                    </View>
                </View>
            </LinearGradient>

            {/* Quick Stats */}
            <View style={styles.quickStats}>
                <View style={styles.quickStatItem}>
                    <Text style={styles.quickStatValue}>{teamPlayers.length}</Text>
                    <Text style={styles.quickStatLabel}>Players</Text>
                </View>
                <View style={styles.quickStatItem}>
                    <Text style={[styles.quickStatValue, { color: colors.success }]}>{currentTeam.stats.wins}</Text>
                    <Text style={styles.quickStatLabel}>Wins</Text>
                </View>
                <View style={styles.quickStatItem}>
                    <Text style={[styles.quickStatValue, { color: colors.warning }]}>{teamSponsors.length}</Text>
                    <Text style={styles.quickStatLabel}>Sponsors</Text>
                </View>
            </View>

            {/* Quick Actions */}
            <View style={styles.actionsGrid}>
                <TouchableOpacity style={styles.actionCard}>
                    <Ionicons name="person-add" size={24} color={colors.primary} />
                    <Text style={styles.actionLabel}>Invite Player</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionCard}>
                    <Ionicons name="create" size={24} color={colors.secondary} />
                    <Text style={styles.actionLabel}>Edit Team</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionCard}>
                    <Ionicons name="megaphone" size={24} color={colors.accent} />
                    <Text style={styles.actionLabel}>Find Sponsors</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionCard}>
                    <Ionicons name="calendar" size={24} color={colors.warning} />
                    <Text style={styles.actionLabel}>Schedule</Text>
                </TouchableOpacity>
            </View>

            {/* Pending Offers */}
            {pendingOffers.length > 0 && (
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Pending Offers</Text>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{pendingOffers.length}</Text>
                        </View>
                    </View>
                    {pendingOffers.map((offer) => (
                        <View key={offer.id} style={styles.offerCard}>
                            <View style={styles.offerContent}>
                                <Text style={styles.offerType}>Sponsorship Offer</Text>
                                <Text style={styles.offerFrom}>{offer.fromName}</Text>
                                <Text style={styles.offerValue}>{offer.value}</Text>
                            </View>
                            <TouchableOpacity style={styles.viewButton}>
                                <Text style={styles.viewButtonText}>View</Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>
            )}

            {/* Roster */}
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>My Roster</Text>
                    <TouchableOpacity>
                        <Text style={styles.manageLink}>Manage</Text>
                    </TouchableOpacity>
                </View>
                {teamPlayers.map((player) => (
                    <PlayerCard
                        key={player.id}
                        player={player}
                        variant="compact"
                        onPress={() => navigation.navigate('PlayerProfile', { playerId: player.id })}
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
    headerLabel: {
        ...typography.caption,
        color: 'rgba(255, 255, 255, 0.7)',
        marginBottom: spacing.sm,
    },
    teamRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    teamLogo: {
        width: 64,
        height: 64,
        borderRadius: borderRadius.md,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    teamInfo: {
        marginLeft: spacing.md,
    },
    teamName: {
        ...typography.h2,
        color: colors.text,
    },
    teamRank: {
        ...typography.body,
        color: 'rgba(255, 255, 255, 0.8)',
    },
    quickStats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: colors.surface,
        marginHorizontal: spacing.lg,
        marginTop: -spacing.md,
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.border,
    },
    quickStatItem: {
        alignItems: 'center',
    },
    quickStatValue: {
        ...typography.h3,
        color: colors.text,
    },
    quickStatLabel: {
        ...typography.caption,
        color: colors.textMuted,
    },
    actionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: spacing.lg,
        marginTop: spacing.lg,
        gap: spacing.sm,
    },
    actionCard: {
        width: '48%',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
    },
    actionLabel: {
        ...typography.bodySmall,
        color: colors.text,
        marginTop: spacing.sm,
    },
    section: {
        paddingHorizontal: spacing.lg,
        marginTop: spacing.lg,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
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
    },
    badgeText: {
        ...typography.caption,
        color: colors.text,
        fontWeight: '700',
    },
    manageLink: {
        ...typography.bodySmall,
        color: colors.primary,
    },
    offerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        marginBottom: spacing.sm,
        borderWidth: 1,
        borderColor: colors.border,
    },
    offerContent: {
        flex: 1,
    },
    offerType: {
        ...typography.caption,
        color: colors.primary,
    },
    offerFrom: {
        ...typography.body,
        color: colors.text,
        fontWeight: '600',
    },
    offerValue: {
        ...typography.caption,
        color: colors.success,
    },
    viewButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.sm,
    },
    viewButtonText: {
        ...typography.caption,
        color: colors.text,
        fontWeight: '600',
    },
    bottomPadding: {
        height: spacing.xxl,
    },
});

export default ManagerDashboard;
