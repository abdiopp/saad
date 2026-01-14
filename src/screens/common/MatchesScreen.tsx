import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { colors, spacing, borderRadius, typography } from '../../theme';
import { MatchCard } from '../../components/cards';
import { SearchFilter, EmptyState } from '../../components/ui';
import { matches } from '../../data';

interface MatchesScreenProps {
    navigation: any;
}

type TabType = 'upcoming' | 'live' | 'results';

export const MatchesScreen: React.FC<MatchesScreenProps> = ({ navigation }) => {
    const [activeTab, setActiveTab] = useState<TabType>('upcoming');
    const [searchQuery, setSearchQuery] = useState('');

    const upcomingMatches = matches.filter((m) => m.status === 'upcoming');
    const liveMatches = matches.filter((m) => m.status === 'live');
    const completedMatches = matches.filter((m) => m.status === 'completed');

    const getMatchesByTab = () => {
        let filteredMatches;
        switch (activeTab) {
            case 'live':
                filteredMatches = liveMatches;
                break;
            case 'results':
                filteredMatches = completedMatches;
                break;
            default:
                filteredMatches = upcomingMatches;
        }

        if (searchQuery) {
            return filteredMatches.filter(
                (m) =>
                    m.team1.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    m.team2.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    m.tournament.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }
        return filteredMatches;
    };

    const renderTab = (tab: TabType, label: string, count: number) => (
        <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
        >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                {label}
            </Text>
            <View style={[styles.tabBadge, activeTab === tab && styles.activeTabBadge]}>
                <Text style={[styles.tabBadgeText, activeTab === tab && styles.activeTabBadgeText]}>
                    {count}
                </Text>
            </View>
        </TouchableOpacity>
    );

    const filteredMatches = getMatchesByTab();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Matches</Text>
            </View>

            <View style={styles.tabs}>
                {renderTab('upcoming', 'Upcoming', upcomingMatches.length)}
                {renderTab('live', 'Live', liveMatches.length)}
                {renderTab('results', 'Results', completedMatches.length)}
            </View>

            <View style={styles.searchContainer}>
                <SearchFilter
                    placeholder="Search matches..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            <ScrollView
                style={styles.content}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                {filteredMatches.length === 0 ? (
                    <EmptyState
                        icon={activeTab === 'live' ? 'pulse-outline' : 'calendar-outline'}
                        title={
                            activeTab === 'live'
                                ? 'No Live Matches'
                                : searchQuery
                                    ? 'No matches found'
                                    : 'No Matches'
                        }
                        message={
                            activeTab === 'live'
                                ? 'Check back later for live action!'
                                : searchQuery
                                    ? 'Try a different search term'
                                    : 'Matches will appear here'
                        }
                    />
                ) : (
                    filteredMatches.map((match) => (
                        <MatchCard
                            key={match.id}
                            match={match}
                            onPress={() => navigation.navigate('MatchDetail', { matchId: match.id })}
                        />
                    ))
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingTop: spacing.xxl + spacing.lg,
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.md,
    },
    title: {
        ...typography.h1,
        color: colors.text,
    },
    tabs: {
        flexDirection: 'row',
        paddingHorizontal: spacing.lg,
        gap: spacing.sm,
        marginBottom: spacing.md,
    },
    tab: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        borderRadius: borderRadius.full,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        gap: spacing.xs,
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
    tabBadge: {
        backgroundColor: colors.surfaceLight,
        paddingHorizontal: spacing.sm,
        paddingVertical: 2,
        borderRadius: borderRadius.full,
    },
    activeTabBadge: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    tabBadgeText: {
        ...typography.caption,
        color: colors.textMuted,
    },
    activeTabBadgeText: {
        color: colors.text,
    },
    searchContainer: {
        paddingHorizontal: spacing.lg,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.xl,
    },
});

export default MatchesScreen;
