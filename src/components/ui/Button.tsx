import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ViewStyle,
    TextStyle,
    ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, typography } from '../../theme';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'small' | 'medium' | 'large';
    disabled?: boolean;
    loading?: boolean;
    icon?: React.ReactNode;
    style?: ViewStyle;
    textStyle?: TextStyle;
    fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    size = 'medium',
    disabled = false,
    loading = false,
    icon,
    style,
    textStyle,
    fullWidth = false,
}) => {
    const getSizeStyles = () => {
        switch (size) {
            case 'small':
                return { paddingVertical: spacing.sm, paddingHorizontal: spacing.md };
            case 'large':
                return { paddingVertical: spacing.lg, paddingHorizontal: spacing.xl };
            default:
                return { paddingVertical: spacing.md, paddingHorizontal: spacing.lg };
        }
    };

    const getTextSize = () => {
        switch (size) {
            case 'small':
                return { fontSize: 14 };
            case 'large':
                return { fontSize: 18 };
            default:
                return { fontSize: 16 };
        }
    };

    if (variant === 'primary' || variant === 'secondary') {
        const gradientColors = variant === 'primary'
            ? colors.gradients.primary
            : colors.gradients.secondary;

        return (
            <TouchableOpacity
                onPress={onPress}
                disabled={disabled || loading}
                style={[fullWidth && styles.fullWidth, style]}
                activeOpacity={0.8}
            >
                <LinearGradient
                    colors={disabled ? [colors.surfaceLight, colors.surface] : gradientColors as [string, string]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[
                        styles.button,
                        getSizeStyles(),
                        disabled && styles.disabled,
                    ]}
                >
                    {loading ? (
                        <ActivityIndicator color={colors.text} />
                    ) : (
                        <>
                            {icon}
                            <Text style={[styles.text, getTextSize(), textStyle]}>{title}</Text>
                        </>
                    )}
                </LinearGradient>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled || loading}
            style={[
                styles.button,
                getSizeStyles(),
                variant === 'outline' && styles.outline,
                variant === 'ghost' && styles.ghost,
                disabled && styles.disabled,
                fullWidth && styles.fullWidth,
                style,
            ]}
            activeOpacity={0.8}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'outline' ? colors.primary : colors.textSecondary} />
            ) : (
                <>
                    {icon}
                    <Text
                        style={[
                            styles.text,
                            getTextSize(),
                            variant === 'outline' && styles.outlineText,
                            variant === 'ghost' && styles.ghostText,
                            textStyle,
                        ]}
                    >
                        {title}
                    </Text>
                </>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: borderRadius.md,
        gap: spacing.sm,
    },
    text: {
        color: colors.text,
        fontWeight: '600',
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: colors.primary,
    },
    outlineText: {
        color: colors.primary,
    },
    ghost: {
        backgroundColor: 'transparent',
    },
    ghostText: {
        color: colors.textSecondary,
    },
    disabled: {
        opacity: 0.5,
    },
    fullWidth: {
        width: '100%',
    },
});

export default Button;
