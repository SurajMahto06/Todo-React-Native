import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { FilterOptions, FILTER_OPTIONS } from '@/constants/task'
import Colors from '@/constants/Colors'

type FilterTabsProps = {
    selected: FilterOptions
    onSelect: (filter: FilterOptions) => void
}

const FilterTabs = ({ selected, onSelect }: FilterTabsProps) => {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {FILTER_OPTIONS.map((filter) => {
                const isSelected = filter === selected;
                return (
                    <TouchableOpacity
                        key={filter}
                        style={[styles.tab, isSelected && styles.tabSelected]}
                        onPress={() => onSelect(filter)}
                    >
                        <Text style={[styles.tabText, isSelected && styles.tabTextSelected]}>
                            {filter}
                        </Text>
                    </TouchableOpacity>
                )
            })}
        </ScrollView>
    )
}

export default FilterTabs


const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        gap: 10,
        paddingVertical: 12,
    },
    tab: {
        alignSelf: "flex-start",
        paddingHorizontal: 22,
        paddingVertical: 10,
        borderRadius: 22,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    tabSelected: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    tabText: {
        fontSize: 14,
        fontWeight: "500",
        color: Colors.textSecondary,
    },
    tabTextSelected: {
        color: "#FFFFFF",
        fontWeight: "600",
    },
});