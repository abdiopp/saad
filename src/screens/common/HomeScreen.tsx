import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../../theme';
import { PlayerCard, TeamCard, MatchCard, EventCard } from '../../components/cards';
import { players, teams, matches, events } from '../../data';

const { width } = Dimensions.get('window');

interface HomeScreenProps {
    navigation: any;
    route: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation, route }) => {
    const role = route.params?.role || 'viewer';

    const upcomingMatches = matches.filter((m) => m.status === 'upcoming').slice(0, 3);
    const liveMatches = matches.filter((m) => m.status === 'live');
    const featuredEvents = events.filter((e) => e.status !== 'completed').slice(0, 3);
    const topPlayers = players.slice(0, 4);
    const topTeams = teams.slice(0, 3);

    const getRoleGreeting = () => {
        switch (role) {
            case 'player':
                return 'Ready to compete?';
            case 'manager':
                return 'Manage your team';
            case 'sponsor':
                return 'Discover talent';
            case 'business':
                return 'Find your champions';
            default:
                return 'Welcome to NEXUS';
        }
    };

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
                    <View>
                        <Text style={styles.greeting}>Hello 👋</Text>
                        <Text style={styles.subtitle}>{getRoleGreeting()}</Text>
                    </View>
                    <TouchableOpacity style={styles.notificationButton}>
                        <Ionicons name="notifications-outline" size={24} color={colors.text} />
                        <View style={styles.notificationBadge} />
                    </TouchableOpacity>
                </View>
            </LinearGradient>

            {/* Live Matches Alert */}
            {liveMatches.length > 0 && (
                <View style={styles.section}>
                    <View style={styles.liveHeader}>
                        <View style={styles.liveIndicator} />
                        <Text style={styles.liveTitle}>Live Now</Text>
                    </View>
                    {liveMatches.map((match) => (
                        <MatchCard
                            key={match.id}
                            match={match}
                            onPress={() => navigation.navigate('MatchDetail', { matchId: match.id })}
                        />
                    ))}
                </View>
            )}

            {/* Upcoming Matches */}
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Upcoming Matches</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Matches')}>
                        <Text style={styles.seeAll}>See All</Text>
                    </TouchableOpacity>
                </View>
                {upcomingMatches.map((match) => (
                    <MatchCard
                        key={match.id}
                        match={match}
                        variant="compact"
                        onPress={() => navigation.navigate('MatchDetail', { matchId: match.id })}
                    />
                ))}
            </View>

            {/* Featured Events */}
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Featured Events</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Events')}>
                        <Text style={styles.seeAll}>See All</Text>
                    </TouchableOpacity>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {featuredEvents.map((event, index) => (
                        <View key={event.id} style={[styles.carouselItem, index === 0 && { marginLeft: 0 }]}>
                            <EventCard
                                event={event}
                                variant="featured"
                                onPress={() => navigation.navigate('EventDetail', { eventId: event.id })}
                            />
                        </View>
                    ))}
                </ScrollView>
            </View>

            {/* Top Players */}
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Top Players</Text>
                    <TouchableOpacity>
                        <Text style={styles.seeAll}>See All</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.playersGrid}>
                    {topPlayers.map((player) => (
                        <PlayerCard
                            key={player.id}
                            player={player}
                            onPress={() => navigation.navigate('PlayerProfile', { playerId: player.id })}
                        />
                    ))}
                </View>
            </View>

            {/* Top Teams */}
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Top Teams</Text>
                    <TouchableOpacity>
                        <Text style={styles.seeAll}>See All</Text>
                    </TouchableOpacity>
                </View>
                {topTeams.map((team) => (
                    <TeamCard
                        key={team.id}
                        team={team}
                        variant="compact"
                        onPress={() => navigation.navigate('TeamProfile', { teamId: team.id })}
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
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    greeting: {
        ...typography.h2,
        color: colors.text,
    },
    subtitle: {
        ...typography.body,
        color: 'rgba(255, 255, 255, 0.8)',
        marginTop: spacing.xs,
    },
    notificationButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    notificationBadge: {
        position: 'absolute',
        top: 10,
        right: 10,
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.error,
        borderWidth: 2,
        borderColor: colors.primary,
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
    liveHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    liveIndicator: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.error,
        marginRight: spacing.sm,
    },
    liveTitle: {
        ...typography.h3,
        color: colors.error,
    },
    carouselItem: {
        marginLeft: spacing.md,
    },
    playersGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    bottomPadding: {
        height: spacing.xxl,
    },
});

export default HomeScreen;
