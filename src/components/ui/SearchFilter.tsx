import React, { useState } from 'react';
import {
    View,
    TextInput,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../../theme';

interface SearchFilterProps {
    placeholder?: string;
    value: string;
    onChangeText: (text: string) => void;
    filters?: FilterOption[];
    activeFilters?: string[];
    onFilterChange?: (filters: string[]) => void;
}

interface FilterOption {
    id: string;
    label: string;
}

export const SearchFilter: React.FC<SearchFilterProps> = ({
    placeholder = 'Search...',
    value,
    onChangeText,
    filters = [],
    activeFilters = [],
    onFilterChange,
}) => {
    const toggleFilter = (filterId: string) => {
        if (!onFilterChange) return;

        if (activeFilters.includes(filterId)) {
            onFilterChange(activeFilters.filter((f) => f !== filterId));
        } else {
            onFilterChange([...activeFilters, filterId]);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color={colors.textMuted} style={styles.searchIcon} />
                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor={colors.textMuted}
                    value={value}
                    onChangeText={onChangeText}
                />
                {value.length > 0 && (
                    <TouchableOpacity onPress={() => onChangeText('')} style={styles.clearButton}>
                        <Ionicons name="close-circle" size={20} color={colors.textMuted} />
                    </TouchableOpacity>
                )}
            </View>

            {filters.length > 0 && (
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.filtersContainer}
                    contentContainerStyle={styles.filtersContent}
                >
                    {filters.map((filter) => (
                        <TouchableOpacity
                            key={filter.id}
                            style={[
                                styles.filterChip,
                                activeFilters.includes(filter.id) && styles.filterChipActive,
                            ]}
                            onPress={() => toggleFilter(filter.id)}
                        >
                            <Text
                                style={[
                                    styles.filterText,
                                    activeFilters.includes(filter.id) && styles.filterTextActive,
                                ]}
                            >
                                {filter.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.md,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        borderWidth: 1,
        borderColor: colors.border,
        paddingHorizontal: spacing.md,
    },
    searchIcon: {
        marginRight: spacing.sm,
    },
    input: {
        flex: 1,
        paddingVertical: spacing.md,
        color: colors.text,
        ...typography.body,
    },
    clearButton: {
        padding: spacing.xs,
    },
    filtersContainer: {
        marginTop: spacing.sm,
    },
    filtersContent: {
        paddingHorizontal: spacing.xs,
        gap: spacing.sm,
    },
    filterChip: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        backgroundColor: colors.surface,
        borderRadius: borderRadius.full,
        borderWidth: 1,
        borderColor: colors.border,
        marginRight: spacing.sm,
    },
    filterChipActive: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    filterText: {
        ...typography.caption,
        color: colors.textSecondary,
    },
    filterTextActive: {
        color: colors.text,
    },
});

export default SearchFilter;
