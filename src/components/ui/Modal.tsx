import React from 'react';
import {
    Modal as RNModal,
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TouchableWithoutFeedback,
    Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../../theme';
import { Button } from './Button';

const { width } = Dimensions.get('window');

interface ModalProps {
    visible: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    showCloseButton?: boolean;
    size?: 'small' | 'medium' | 'large' | 'full';
}

export const Modal: React.FC<ModalProps> = ({
    visible,
    onClose,
    title,
    children,
    showCloseButton = true,
    size = 'medium',
}) => {
    const getModalWidth = () => {
        switch (size) {
            case 'small':
                return width * 0.75;
            case 'large':
                return width * 0.95;
            case 'full':
                return width;
            default:
                return width * 0.85;
        }
    };

    return (
        <RNModal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={[styles.container, { width: getModalWidth() }]}>
                            {(title || showCloseButton) && (
                                <View style={styles.header}>
                                    {title && <Text style={styles.title}>{title}</Text>}
                                    {showCloseButton && (
                                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                                            <Ionicons name="close" size={24} color={colors.textSecondary} />
                                        </TouchableOpacity>
                                    )}
                                </View>
                            )}
                            <View style={styles.content}>{children}</View>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </RNModal>
    );
};

interface ConfirmModalProps {
    visible: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    variant?: 'info' | 'success' | 'warning' | 'danger';
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
    visible,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    variant = 'info',
}) => {
    const getIconColor = () => {
        switch (variant) {
            case 'success':
                return colors.success;
            case 'warning':
                return colors.warning;
            case 'danger':
                return colors.error;
            default:
                return colors.primary;
        }
    };

    const getIconName = () => {
        switch (variant) {
            case 'success':
                return 'checkmark-circle';
            case 'warning':
                return 'warning';
            case 'danger':
                return 'alert-circle';
            default:
                return 'information-circle';
        }
    };

    return (
        <Modal visible={visible} onClose={onClose} showCloseButton={false}>
            <View style={styles.confirmContent}>
                <Ionicons name={getIconName() as any} size={48} color={getIconColor()} />
                <Text style={styles.confirmTitle}>{title}</Text>
                <Text style={styles.confirmMessage}>{message}</Text>
                <View style={styles.confirmButtons}>
                    <Button
                        title={cancelText}
                        onPress={onClose}
                        variant="ghost"
                        style={styles.confirmButton}
                    />
                    <Button
                        title={confirmText}
                        onPress={() => {
                            onConfirm();
                            onClose();
                        }}
                        variant={variant === 'danger' ? 'primary' : 'primary'}
                        style={styles.confirmButton}
                    />
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        maxHeight: '80%',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.lg,
    },
    title: {
        ...typography.h3,
        color: colors.text,
        flex: 1,
    },
    closeButton: {
        padding: spacing.xs,
    },
    content: {
        padding: spacing.lg,
    },
    confirmContent: {
        alignItems: 'center',
        paddingVertical: spacing.md,
    },
    confirmTitle: {
        ...typography.h3,
        color: colors.text,
        marginTop: spacing.md,
        textAlign: 'center',
    },
    confirmMessage: {
        ...typography.body,
        color: colors.textSecondary,
        marginTop: spacing.sm,
        textAlign: 'center',
    },
    confirmButtons: {
        flexDirection: 'row',
        marginTop: spacing.lg,
        gap: spacing.md,
    },
    confirmButton: {
        minWidth: 100,
    },
});

export default Modal;
