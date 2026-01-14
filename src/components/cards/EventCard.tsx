import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
    ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography, shadows } from '../../theme';
import { Event } from '../../types';

const { width } = Dimensions.get('window');

interface EventCardProps {
    event: Event;
    onPress?: () => void;
    variant?: 'default' | 'compact' | 'featured';
}

export const EventCard: React.FC<EventCardProps> = ({
    event,
    onPress,
    variant = 'default',
}) => {
    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const getStatusColor = () => {
        switch (event.status) {
            case 'ongoing':
                return colors.success;
            case 'completed':
                return colors.textMuted;
            default:
                return colors.primary;
        }
    };

    const getStatusText = () => {
        switch (event.status) {
            case 'ongoing':
                return 'LIVE';
            case 'completed':
                return 'ENDED';
            default:
                return 'UPCOMING';
        }
    };

    if (variant === 'compact') {
        return (
            <TouchableOpacity
                style={styles.compactCard}
                onPress={onPress}
                activeOpacity={0.8}
            >
                <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
                <View style={styles.compactContent}>
                    <Text style={styles.compactName} numberOfLines={1}>{event.name}</Text>
                    <Text style={styles.compactDate}>
                        {formatDate(event.startDate)} - {formatDate(event.endDate)}
                    </Text>
                </View>
                <Text style={styles.compactPrize}>{event.prizePool}</Text>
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
                <ImageBackground
                    source={{ uri: event.banner }}
                    style={styles.featuredBanner}
                    imageStyle={styles.featuredBannerImage}
                >
                    <LinearGradient
                        colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.95)']}
                        style={styles.featuredOverlay}
                    >
                        <View style={styles.featuredHeader}>
                            <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
                                <Text style={styles.statusText}>{getStatusText()}</Text>
                            </View>
                        </View>
                        <View style={styles.featuredContent}>
                            <Text style={styles.featuredName}>{event.name}</Text>
                            <View style={styles.featuredMeta}>
                                <View style={styles.metaItem}>
                                    <Ionicons name="calendar" size={14} color={colors.textSecondary} />
                                    <Text style={styles.metaText}>
                                        {formatDate(event.startDate)} - {formatDate(event.endDate)}
                                    </Text>
                                </View>
                                <View style={styles.metaItem}>
                                    <Ionicons name="location" size={14} color={colors.textSecondary} />
                                    <Text style={styles.metaText}>{event.location}</Text>
                                </View>
                            </View>
                            <View style={styles.featuredStats}>
                                <View style={styles.featuredStatItem}>
                                    <Ionicons name="trophy" size={20} color={colors.warning} />
                                    <Text style={styles.featuredPrize}>{event.prizePool}</Text>
                                </View>
                                <View style={styles.featuredStatItem}>
                                    <Ionicons name="people" size={20} color={colors.primary} />
                                    <Text style={styles.featuredTeamCount}>{event.teams.length} Teams</Text>
                                </View>
                            </View>
                        </View>
                    </LinearGradient>
                </ImageBackground>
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
            <ImageBackground
                source={{ uri: event.banner }}
                style={styles.banner}
                imageStyle={styles.bannerImage}
            >
                <LinearGradient
                    colors={['transparent', colors.surface]}
                    style={styles.bannerOverlay}
                />
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
                    <Text style={styles.statusText}>{getStatusText()}</Text>
                </View>
            </ImageBackground>
            <View style={styles.content}>
                <Text style={styles.name}>{event.name}</Text>
                <View style={styles.infoRow}>
                    <View style={styles.infoItem}>
                        <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
                        <Text style={styles.infoText}>
                            {formatDate(event.startDate)} - {formatDate(event.endDate)}
                        </Text>
                    </View>
                </View>
                <View style={styles.infoRow}>
                    <View style={styles.infoItem}>
                        <Ionicons name="location-outline" size={14} color={colors.textMuted} />
                        <Text style={styles.infoText}>{event.location}</Text>
                    </View>
                </View>
                <View style={styles.footer}>
                    <View style={styles.prizeContainer}>
                        <Ionicons name="trophy" size={16} color={colors.warning} />
                        <Text style={styles.prize}>{event.prizePool}</Text>
                    </View>
                    <Text style={styles.teamCount}>{event.teams.length} teams</Text>
                </View>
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
        marginBottom: spacing.md,
        overflow: 'hidden',
        ...shadows.md,
    },
    banner: {
        height: 120,
        justifyContent: 'flex-end',
    },
    bannerImage: {
        borderTopLeftRadius: borderRadius.lg,
        borderTopRightRadius: borderRadius.lg,
    },
    bannerOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 60,
    },
    statusBadge: {
        position: 'absolute',
        top: spacing.sm,
        right: spacing.sm,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.sm,
    },
    statusText: {
        ...typography.caption,
        color: colors.text,
        fontWeight: '700',
    },
    content: {
        padding: spacing.md,
    },
    name: {
        ...typography.h4,
        color: colors.text,
        marginBottom: spacing.sm,
    },
    infoRow: {
        flexDirection: 'row',
        marginBottom: spacing.xs,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    infoText: {
        ...typography.caption,
        color: colors.textMuted,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: spacing.md,
        paddingTop: spacing.md,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    prizeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    prize: {
        ...typography.body,
        color: colors.warning,
        fontWeight: '700',
    },
    teamCount: {
        ...typography.caption,
        color: colors.textSecondary,
    },

    // Compact card styles
    compactCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        borderWidth: 1,
        borderColor: colors.border,
        padding: spacing.md,
        marginBottom: spacing.sm,
    },
    statusDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: spacing.md,
    },
    compactContent: {
        flex: 1,
    },
    compactName: {
        ...typography.body,
        color: colors.text,
        fontWeight: '600',
    },
    compactDate: {
        ...typography.caption,
        color: colors.textMuted,
    },
    compactPrize: {
        ...typography.body,
        color: colors.warning,
        fontWeight: '600',
    },

    // Featured card styles
    featuredCard: {
        width: width - spacing.lg * 2,
        height: 240,
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        marginBottom: spacing.md,
        ...shadows.lg,
    },
    featuredBanner: {
        flex: 1,
    },
    featuredBannerImage: {
        borderRadius: borderRadius.lg,
    },
    featuredOverlay: {
        flex: 1,
        padding: spacing.lg,
        justifyContent: 'space-between',
    },
    featuredHeader: {
        alignItems: 'flex-end',
    },
    featuredContent: {
        marginTop: 'auto',
    },
    featuredName: {
        ...typography.h2,
        color: colors.text,
        marginBottom: spacing.sm,
    },
    featuredMeta: {
        gap: spacing.xs,
        marginBottom: spacing.md,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    metaText: {
        ...typography.bodySmall,
        color: colors.textSecondary,
    },
    featuredStats: {
        flexDirection: 'row',
        gap: spacing.lg,
    },
    featuredStatItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    featuredPrize: {
        ...typography.body,
        color: colors.warning,
        fontWeight: '700',
    },
    featuredTeamCount: {
        ...typography.body,
        color: colors.primary,
        fontWeight: '600',
    },
});

export default EventCard;
