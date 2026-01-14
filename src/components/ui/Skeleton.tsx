import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, borderRadius, spacing } from '../../theme';

interface SkeletonProps {
    width?: number | string;
    height?: number;
    borderRadius?: number;
    style?: any;
}

export const Skeleton: React.FC<SkeletonProps> = ({
    width = '100%',
    height = 20,
    borderRadius: customRadius = borderRadius.sm,
    style,
}) => {
    const animatedValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const animation = Animated.loop(
            Animated.timing(animatedValue, {
                toValue: 1,
                duration: 1500,
                easing: Easing.ease,
                useNativeDriver: true,
            })
        );
        animation.start();
        return () => animation.stop();
    }, []);

    const translateX = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [-200, 200],
    });

    return (
        <View
            style={[
                styles.skeleton,
                {
                    width: width as any,
                    height,
                    borderRadius: customRadius,
                },
                style,
            ]}
        >
            <Animated.View
                style={[
                    styles.shimmer,
                    {
                        transform: [{ translateX }],
                    },
                ]}
            >
                <LinearGradient
                    colors={['transparent', 'rgba(255,255,255,0.1)', 'transparent']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradient}
                />
            </Animated.View>
        </View>
    );
};

// Common skeleton presets
export const PlayerCardSkeleton: React.FC = () => (
    <View style={styles.playerCard}>
        <Skeleton width={60} height={60} borderRadius={30} />
        <View style={styles.playerCardContent}>
            <Skeleton width="60%" height={16} style={styles.mb8} />
            <Skeleton width="40%" height={12} style={styles.mb8} />
            <Skeleton width="80%" height={12} />
        </View>
    </View>
);

export const MatchCardSkeleton: React.FC = () => (
    <View style={styles.matchCard}>
        <View style={styles.matchTeams}>
            <Skeleton width={40} height={40} borderRadius={8} />
            <Skeleton width={40} height={24} borderRadius={8} />
            <Skeleton width={40} height={40} borderRadius={8} />
        </View>
        <Skeleton width="60%" height={14} style={[styles.mt8, styles.center]} />
    </View>
);

export const EventCardSkeleton: React.FC = () => (
    <View style={styles.eventCard}>
        <Skeleton width="100%" height={120} borderRadius={borderRadius.md} style={styles.mb12} />
        <Skeleton width="70%" height={18} style={styles.mb8} />
        <Skeleton width="50%" height={14} style={styles.mb8} />
        <Skeleton width="40%" height={14} />
    </View>
);

const styles = StyleSheet.create({
    skeleton: {
        backgroundColor: colors.surfaceLight,
        overflow: 'hidden',
    },
    shimmer: {
        width: '100%',
        height: '100%',
    },
    gradient: {
        width: 200,
        height: '100%',
    },
    playerCard: {
        flexDirection: 'row',
        padding: spacing.md,
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        marginBottom: spacing.sm,
    },
    playerCardContent: {
        marginLeft: spacing.md,
        flex: 1,
        justifyContent: 'center',
    },
    matchCard: {
        padding: spacing.md,
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        marginBottom: spacing.sm,
    },
    matchTeams: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    eventCard: {
        padding: spacing.md,
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        marginBottom: spacing.sm,
    },
    mb8: {
        marginBottom: 8,
    },
    mb12: {
        marginBottom: 12,
    },
    mt8: {
        marginTop: 8,
    },
    center: {
        alignSelf: 'center',
    },
});

export default Skeleton;
