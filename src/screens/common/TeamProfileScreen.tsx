import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../../theme';
import { PlayerCard } from '../../components/cards';
import { teams, players, sponsors as sponsorsData } from '../../data';

interface TeamProfileScreenProps {
    navigation: any;
    route: any;
}

export const TeamProfileScreen: React.FC<TeamProfileScreenProps> = ({
    navigation,
    route,
}) => {
    const teamId = route.params?.teamId;
    const team = teams.find((t) => t.id === teamId) || teams[0];
    const teamPlayers = players.filter((p) => p.teamId === team.id);
    const teamSponsors = sponsorsData.filter((s) => team.sponsors.includes(s.id));

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Banner */}
            <ImageBackground source={{ uri: team.banner }} style={styles.banner}>
                <LinearGradient
                    colors={['transparent', colors.background]}
                    style={styles.bannerOverlay}
                />
                <View style={styles.headerButtons}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color={colors.text} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.shareButton}>
                        <Ionicons name="share-outline" size={24} color={colors.text} />
                    </TouchableOpacity>
                </View>
            </ImageBackground>

            {/* Team Info */}
            <View style={styles.teamInfo}>
                <Image source={{ uri: team.logo }} style={styles.logo} />
                <View style={styles.teamDetails}>
                    <View style={styles.rankBadge}>
                        <Text style={styles.rankText}>#{team.stats.ranking}</Text>
                    </View>
                    <Text style={styles.teamName}>{team.name}</Text>
                    <View style={styles.metaRow}>
                        <Ionicons name="location" size={14} color={colors.textMuted} />
                        <Text style={styles.metaText}>{team.region}</Text>
                        <View style={styles.metaDot} />
                        <Text style={styles.metaText}>Est. {team.founded}</Text>
                    </View>
                </View>
            </View>

            {/* Stats */}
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

            {/* Bio */}
            {team.bio && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>About</Text>
                    <View style={styles.bioCard}>
                        <Text style={styles.bioText}>{team.bio}</Text>
                    </View>
                </View>
            )}

            {/* Roster */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Roster</Text>
                {teamPlayers.map((player) => (
                    <PlayerCard
                        key={player.id}
                        player={player}
                        variant="compact"
                        onPress={() => navigation.navigate('PlayerProfile', { playerId: player.id })}
                    />
                ))}
            </View>

            {/* Sponsors */}
            {teamSponsors.length > 0 && (
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Sponsors</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {teamSponsors.map((sponsor) => (
                            <View key={sponsor.id} style={styles.sponsorCard}>
                                <Image source={{ uri: sponsor.logo }} style={styles.sponsorLogo} />
                                <Text style={styles.sponsorName}>{sponsor.name}</Text>
                            </View>
                        ))}
                    </ScrollView>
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
    banner: {
        height: 200,
    },
    bannerOverlay: {
        ...StyleSheet.absoluteFillObject,
    },
    headerButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: spacing.xxl + spacing.sm,
        paddingHorizontal: spacing.lg,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    shareButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    teamInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.lg,
        marginTop: -40,
    },
    logo: {
        width: 80,
        height: 80,
        borderRadius: borderRadius.lg,
        borderWidth: 3,
        borderColor: colors.background,
    },
    teamDetails: {
        flex: 1,
        marginLeft: spacing.md,
    },
    rankBadge: {
        alignSelf: 'flex-start',
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.sm,
        marginBottom: spacing.xs,
    },
    rankText: {
        ...typography.caption,
        color: colors.text,
        fontWeight: '700',
    },
    teamName: {
        ...typography.h2,
        color: colors.text,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.xs,
        gap: spacing.xs,
    },
    metaText: {
        ...typography.caption,
        color: colors.textMuted,
    },
    metaDot: {
        width: 3,
        height: 3,
        borderRadius: 2,
        backgroundColor: colors.textMuted,
        marginHorizontal: spacing.xs,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: colors.surface,
        marginHorizontal: spacing.lg,
        marginTop: spacing.lg,
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.border,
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
        ...typography.h3,
        color: colors.text,
    },
    statLabel: {
        ...typography.caption,
        color: colors.textMuted,
        marginTop: spacing.xs,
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
    sponsorCard: {
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        marginRight: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
        width: 100,
    },
    sponsorLogo: {
        width: 48,
        height: 48,
        borderRadius: borderRadius.sm,
        marginBottom: spacing.sm,
    },
    sponsorName: {
        ...typography.caption,
        color: colors.textSecondary,
        textAlign: 'center',
    },
    bottomPadding: {
        height: spacing.xxl,
    },
});

export default TeamProfileScreen;
