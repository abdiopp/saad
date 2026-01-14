import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../theme';

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
    navigation: any;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
    const logoScale = useRef(new Animated.Value(0.3)).current;
    const logoOpacity = useRef(new Animated.Value(0)).current;
    const textOpacity = useRef(new Animated.Value(0)).current;
    const loaderOpacity = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Logo animation
        Animated.sequence([
            Animated.parallel([
                Animated.timing(logoScale, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(logoOpacity, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ]),
            Animated.timing(textOpacity, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(loaderOpacity, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start();

        // Pulse animation for loader
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.2,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ])
        ).start();

        // Navigate after delay
        const timer = setTimeout(() => {
            navigation.replace('RoleSelection');
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <LinearGradient
            colors={[colors.background, colors.surface, colors.background]}
            style={styles.container}
        >
            <View style={styles.content}>
                <Animated.View
                    style={[
                        styles.logoContainer,
                        {
                            transform: [{ scale: logoScale }],
                            opacity: logoOpacity,
                        },
                    ]}
                >
                    <LinearGradient
                        colors={colors.gradients.primary as [string, string]}
                        style={styles.logoGradient}
                    >
                        <Ionicons name="game-controller" size={64} color={colors.text} />
                    </LinearGradient>
                </Animated.View>

                <Animated.View style={{ opacity: textOpacity }}>
                    <Text style={styles.title}>NEXUS</Text>
                    <Text style={styles.subtitle}>eSports Management</Text>
                </Animated.View>

                <Animated.View
                    style={[
                        styles.loader,
                        {
                            opacity: loaderOpacity,
                            transform: [{ scale: pulseAnim }],
                        },
                    ]}
                >
                    <View style={styles.loaderDot} />
                    <View style={[styles.loaderDot, styles.loaderDotDelay1]} />
                    <View style={[styles.loaderDot, styles.loaderDotDelay2]} />
                </Animated.View>
            </View>

            <Text style={styles.version}>v1.0.0</Text>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
    },
    logoContainer: {
        marginBottom: spacing.xl,
    },
    logoGradient: {
        width: 120,
        height: 120,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 30,
        elevation: 10,
    },
    title: {
        fontSize: 48,
        fontWeight: '800',
        color: colors.text,
        letterSpacing: 8,
        textAlign: 'center',
    },
    subtitle: {
        ...typography.body,
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: spacing.sm,
        letterSpacing: 2,
    },
    loader: {
        flexDirection: 'row',
        marginTop: spacing.xxl,
        gap: spacing.sm,
    },
    loaderDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.primary,
    },
    loaderDotDelay1: {
        backgroundColor: colors.secondary,
    },
    loaderDotDelay2: {
        backgroundColor: colors.accent,
    },
    version: {
        position: 'absolute',
        bottom: spacing.xl,
        ...typography.caption,
        color: colors.textMuted,
    },
});

export default SplashScreen;
