import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../../theme';
import { PlayerCard, TeamCard } from '../../components/cards';
import { SearchFilter } from '../../components/ui';
import { players, teams, contracts } from '../../data';

interface BusinessDashboardProps {
    navigation: any;
}

export const BusinessDashboard: React.FC<BusinessDashboardProps> = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState<'players' | 'teams'>('players');

    const activeContracts = contracts.filter((c) => c.status === 'active' && c.type === 'hiring');
    const pendingContracts = contracts.filter((c) => c.status === 'pending' && c.type === 'hiring');

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <LinearGradient
                colors={[colors.warning, '#B45309']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.header}
            >
                <View style={styles.headerContent}>
                    <Text style={styles.headerLabel}>Business Dashboard</Text>
                    <Text style={styles.headerTitle}>Find Your Champions</Text>
                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{activeContracts.length}</Text>
                            <Text style={styles.statLabel}>Active Hires</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{pendingContracts.length}</Text>
                            <Text style={styles.statLabel}>Pending</Text>
                        </View>
                    </View>
                </View>
            </LinearGradient>

            {/* Quick Actions */}
            <View style={styles.actionsRow}>
                <TouchableOpacity style={styles.actionCard}>
                    <Ionicons name="person" size={24} color={colors.primary} />
                    <Text style={styles.actionLabel}>Hire Player</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionCard}>
                    <Ionicons name="people" size={24} color={colors.secondary} />
                    <Text style={styles.actionLabel}>Hire Team</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionCard}>
                    <Ionicons name="document-text" size={24} color={colors.accent} />
                    <Text style={styles.actionLabel}>Contracts</Text>
                </TouchableOpacity>
            </View>

            {/* Search & Browse */}
            <View style={styles.browseSection}>
                <Text style={styles.sectionTitle}>Browse Talent</Text>

                <View style={styles.tabs}>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'players' && styles.activeTab]}
                        onPress={() => setActiveTab('players')}
                    >
                        <Text style={[styles.tabText, activeTab === 'players' && styles.activeTabText]}>
                            Players
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'teams' && styles.activeTab]}
                        onPress={() => setActiveTab('teams')}
                    >
                        <Text style={[styles.tabText, activeTab === 'teams' && styles.activeTabText]}>
                            Teams
                        </Text>
                    </TouchableOpacity>
                </View>

                <SearchFilter
                    placeholder={`Search ${activeTab}...`}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />

                {activeTab === 'players' ? (
                    players.slice(0, 5).map((player) => (
                        <PlayerCard
                            key={player.id}
                            player={player}
                            variant="compact"
                            onPress={() => navigation.navigate('PlayerProfile', { playerId: player.id })}
                        />
                    ))
                ) : (
                    teams.map((team) => (
                        <TeamCard
                            key={team.id}
                            team={team}
                            variant="compact"
                            onPress={() => navigation.navigate('TeamProfile', { teamId: team.id })}
                        />
                    ))
                )}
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
    },
    headerTitle: {
        ...typography.h1,
        color: colors.text,
        marginTop: spacing.xs,
    },
    statsRow: {
        flexDirection: 'row',
        marginTop: spacing.lg,
        gap: spacing.xl,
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
    actionsRow: {
        flexDirection: 'row',
        paddingHorizontal: spacing.lg,
        marginTop: spacing.lg,
        gap: spacing.sm,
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
        ...typography.caption,
        color: colors.text,
        marginTop: spacing.sm,
        textAlign: 'center',
    },
    browseSection: {
        paddingHorizontal: spacing.lg,
        marginTop: spacing.lg,
    },
    sectionTitle: {
        ...typography.h3,
        color: colors.text,
        marginBottom: spacing.md,
    },
    tabs: {
        flexDirection: 'row',
        marginBottom: spacing.md,
        gap: spacing.sm,
    },
    tab: {
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        borderRadius: borderRadius.full,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    activeTab: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    tabText: {
        ...typography.bodySmall,
        color: colors.textSecondary,
    },
    activeTabText: {
        color: colors.text,
        fontWeight: '600',
    },
    bottomPadding: {
        height: spacing.xxl,
    },
});

export default BusinessDashboard;
