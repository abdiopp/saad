import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, typography } from '../../theme';

const { width } = Dimensions.get('window');

interface StatsGraphProps {
    data: { label: string; value: number }[];
    title?: string;
    maxValue?: number;
    type?: 'bar' | 'horizontal';
    color?: string[];
}

export const StatsGraph: React.FC<StatsGraphProps> = ({
    data,
    title,
    maxValue,
    type = 'bar',
    color = colors.gradients.primary,
}) => {
    const max = maxValue || Math.max(...data.map((d) => d.value));

    if (type === 'horizontal') {
        return (
            <View style={styles.container}>
                {title && <Text style={styles.title}>{title}</Text>}
                <View style={styles.horizontalContainer}>
                    {data.map((item, index) => (
                        <View key={index} style={styles.horizontalItem}>
                            <Text style={styles.horizontalLabel}>{item.label}</Text>
                            <View style={styles.horizontalBarContainer}>
                                <LinearGradient
                                    colors={color as [string, string]}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={[
                                        styles.horizontalBar,
                                        { width: `${(item.value / max) * 100}%` },
                                    ]}
                                />
                            </View>
                            <Text style={styles.horizontalValue}>{item.value}</Text>
                        </View>
                    ))}
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {title && <Text style={styles.title}>{title}</Text>}
            <View style={styles.barContainer}>
                {data.map((item, index) => (
                    <View key={index} style={styles.barItem}>
                        <View style={styles.barWrapper}>
                            <LinearGradient
                                colors={color as [string, string]}
                                style={[
                                    styles.bar,
                                    { height: `${(item.value / max) * 100}%` },
                                ]}
                            />
                        </View>
                        <Text style={styles.barLabel}>{item.label}</Text>
                        <Text style={styles.barValue}>{item.value}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
};

interface StatItemProps {
    label: string;
    value: string | number;
    icon?: React.ReactNode;
    color?: string;
}

export const StatItem: React.FC<StatItemProps> = ({ label, value, icon, color }) => (
    <View style={styles.statItem}>
        {icon}
        <Text style={[styles.statValue, color ? { color } : null]}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
    </View>
);

interface StatsGridProps {
    stats: { label: string; value: string | number; icon?: React.ReactNode; color?: string }[];
    columns?: number;
}

export const StatsGrid: React.FC<StatsGridProps> = ({ stats, columns = 3 }) => (
    <View style={[styles.statsGrid, { flexWrap: 'wrap' }]}>
        {stats.map((stat, index) => (
            <View key={index} style={[styles.statsGridItem, { width: `${100 / columns}%` }]}>
                <StatItem {...stat} />
            </View>
        ))}
    </View>
);

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
    },
    title: {
        ...typography.h4,
        color: colors.text,
        marginBottom: spacing.md,
    },
    barContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        height: 150,
    },
    barItem: {
        alignItems: 'center',
        flex: 1,
    },
    barWrapper: {
        width: 30,
        height: 120,
        backgroundColor: colors.surfaceLight,
        borderRadius: borderRadius.sm,
        justifyContent: 'flex-end',
        overflow: 'hidden',
    },
    bar: {
        width: '100%',
        borderRadius: borderRadius.sm,
    },
    barLabel: {
        ...typography.caption,
        color: colors.textMuted,
        marginTop: spacing.xs,
    },
    barValue: {
        ...typography.caption,
        color: colors.text,
        fontWeight: '600',
    },
    horizontalContainer: {
        gap: spacing.sm,
    },
    horizontalItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    horizontalLabel: {
        ...typography.caption,
        color: colors.textSecondary,
        width: 60,
    },
    horizontalBarContainer: {
        flex: 1,
        height: 20,
        backgroundColor: colors.surfaceLight,
        borderRadius: borderRadius.sm,
        overflow: 'hidden',
        marginHorizontal: spacing.sm,
    },
    horizontalBar: {
        height: '100%',
        borderRadius: borderRadius.sm,
    },
    horizontalValue: {
        ...typography.caption,
        color: colors.text,
        fontWeight: '600',
        width: 40,
        textAlign: 'right',
    },
    statItem: {
        alignItems: 'center',
        padding: spacing.sm,
    },
    statValue: {
        ...typography.h3,
        color: colors.text,
        marginTop: spacing.xs,
    },
    statLabel: {
        ...typography.caption,
        color: colors.textMuted,
        marginTop: spacing.xs,
    },
    statsGrid: {
        flexDirection: 'row',
    },
    statsGridItem: {
        alignItems: 'center',
    },
});

export default StatsGraph;
