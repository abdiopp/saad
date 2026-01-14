import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { colors, spacing, borderRadius, typography } from '../../theme';
import { EventCard } from '../../components/cards';
import { SearchFilter, EmptyState } from '../../components/ui';
import { events } from '../../data';

interface EventsScreenProps {
    navigation: any;
}

type TabType = 'all' | 'upcoming' | 'ongoing' | 'completed';

export const EventsScreen: React.FC<EventsScreenProps> = ({ navigation }) => {
    const [activeTab, setActiveTab] = useState<TabType>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const getFilteredEvents = () => {
        let filtered = events;

        if (activeTab !== 'all') {
            filtered = filtered.filter((e) => e.status === activeTab);
        }

        if (searchQuery) {
            filtered = filtered.filter(
                (e) =>
                    e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    e.location.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }
        return filtered;
    };

    const tabs: { key: TabType; label: string }[] = [
        { key: 'all', label: 'All' },
        { key: 'ongoing', label: 'Live' },
        { key: 'upcoming', label: 'Upcoming' },
        { key: 'completed', label: 'Past' },
    ];

    const filteredEvents = getFilteredEvents();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Events</Text>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.tabsContainer}
                contentContainerStyle={styles.tabs}
            >
                {tabs.map((tab) => (
                    <TouchableOpacity
                        key={tab.key}
                        style={[styles.tab, activeTab === tab.key && styles.activeTab]}
                        onPress={() => setActiveTab(tab.key)}
                    >
                        <Text style={[styles.tabText, activeTab === tab.key && styles.activeTabText]}>
                            {tab.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <View style={styles.searchContainer}>
                <SearchFilter
                    placeholder="Search events..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            <ScrollView
                style={styles.content}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                {filteredEvents.length === 0 ? (
                    <EmptyState
                        icon="calendar-outline"
                        title="No Events Found"
                        message={searchQuery ? 'Try a different search term' : 'Events will appear here'}
                    />
                ) : (
                    filteredEvents.map((event) => (
                        <EventCard
                            key={event.id}
                            event={event}
                            onPress={() => navigation.navigate('EventDetail', { eventId: event.id })}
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
    tabsContainer: {
        maxHeight: 50,
    },
    tabs: {
        paddingHorizontal: spacing.lg,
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
    searchContainer: {
        paddingHorizontal: spacing.lg,
        marginTop: spacing.md,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.xl,
    },
});

export default EventsScreen;
