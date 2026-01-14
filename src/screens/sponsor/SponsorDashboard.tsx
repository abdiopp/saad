import React, { useState } from 'react';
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
import { PlayerCard, TeamCard } from '../../components/cards';
import { SearchFilter } from '../../components/ui';
import { sponsors, players, teams, contracts } from '../../data';

interface SponsorDashboardProps {
    navigation: any;
}

export const SponsorDashboard: React.FC<SponsorDashboardProps> = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');

    // Mock current sponsor (first sponsor)
    const currentSponsor = sponsors[0];
    const activeContracts = contracts.filter(
        (c) => c.status === 'active' && c.fromId === currentSponsor.id
    );
    const sponsoredPlayers = players.filter((p) => currentSponsor.sponsoredPlayers.includes(p.id));
    const sponsoredTeams = teams.filter((t) => currentSponsor.sponsoredTeams.includes(t.id));

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <LinearGradient
                colors={[colors.accent, colors.accentDark]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.header}
            >
                <View style={styles.headerContent}>
                    <View style={styles.sponsorRow}>
                        <Image source={{ uri: currentSponsor.logo }} style={styles.sponsorLogo} />
                        <View style={styles.sponsorInfo}>
                            <Text style={styles.sponsorName}>{currentSponsor.name}</Text>
                            <Text style={styles.sponsorIndustry}>{currentSponsor.industry}</Text>
                        </View>
                    </View>
                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{currentSponsor.activeDeals}</Text>
                            <Text style={styles.statLabel}>Active Deals</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{sponsoredPlayers.length}</Text>
                            <Text style={styles.statLabel}>Players</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{sponsoredTeams.length}</Text>
                            <Text style={styles.statLabel}>Teams</Text>
                        </View>
                    </View>
                </View>
            </LinearGradient>

            {/* Search */}
            <View style={styles.searchSection}>
                <SearchFilter
                    placeholder="Search players or teams..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            {/* Quick Actions */}
            <View style={styles.actionsRow}>
                <TouchableOpacity style={styles.actionCard}>
                    <Ionicons name="person-add" size={24} color={colors.primary} />
                    <Text style={styles.actionLabel}>Sponsor Player</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionCard}>
                    <Ionicons name="people" size={24} color={colors.secondary} />
                    <Text style={styles.actionLabel}>Sponsor Team</Text>
                </TouchableOpacity>
            </View>

            {/* Sponsored Players */}
            {sponsoredPlayers.length > 0 && (
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Sponsored Players</Text>
                        <TouchableOpacity>
                            <Text style={styles.seeAll}>See All</Text>
                        </TouchableOpacity>
                    </View>
                    {sponsoredPlayers.map((player) => (
                        <PlayerCard
                            key={player.id}
                            player={player}
                            variant="compact"
                            onPress={() => navigation.navigate('PlayerProfile', { playerId: player.id })}
                        />
                    ))}
                </View>
            )}

            {/* Sponsored Teams */}
            {sponsoredTeams.length > 0 && (
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Sponsored Teams</Text>
                        <TouchableOpacity>
                            <Text style={styles.seeAll}>See All</Text>
                        </TouchableOpacity>
                    </View>
                    {sponsoredTeams.map((team) => (
                        <TeamCard
                            key={team.id}
                            team={team}
                            variant="compact"
                            onPress={() => navigation.navigate('TeamProfile', { teamId: team.id })}
                        />
                    ))}
                </View>
            )}

            {/* Browse Top Players */}
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Discover Talent</Text>
                    <TouchableOpacity>
                        <Text style={styles.seeAll}>Browse All</Text>
                    </TouchableOpacity>
                </View>
                {players.slice(0, 3).map((player) => (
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
    sponsorRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    sponsorLogo: {
        width: 64,
        height: 64,
        borderRadius: borderRadius.md,
        backgroundColor: colors.surface,
    },
    sponsorInfo: {
        marginLeft: spacing.md,
    },
    sponsorName: {
        ...typography.h2,
        color: colors.text,
    },
    sponsorIndustry: {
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
    searchSection: {
        paddingHorizontal: spacing.lg,
        marginTop: spacing.lg,
    },
    actionsRow: {
        flexDirection: 'row',
        paddingHorizontal: spacing.lg,
        gap: spacing.md,
    },
    actionCard: {
        flex: 1,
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
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    sectionTitle: {
        ...typography.h3,
        color: colors.text,
    },
    seeAll: {
        ...typography.bodySmall,
        color: colors.primary,
    },
    bottomPadding: {
        height: spacing.xxl,
    },
});

export default SponsorDashboard;
