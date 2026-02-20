import { useRouter } from 'expo-router';
import { Search } from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Platform, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { searchBooks } from '../src/api/openLibrary';
import { theme } from '../src/styles/theme';

export default function SearchScreen() {
    const [searchQuery, setSearchQuery] = useState('');
    const [displayBooks, setDisplayBooks] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const router = useRouter();
    const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        // Clear the previous timeout
        if (searchTimeout.current) {
            clearTimeout(searchTimeout.current);
        }

        if (searchQuery.trim().length === 0) {
            setDisplayBooks([]);
            setIsLoading(false);
            return;
        }

        // Set a new timeout to trigger search
        searchTimeout.current = setTimeout(async () => {
            setIsLoading(true);
            const results = await searchBooks(searchQuery);
            setDisplayBooks(results || []);
            setIsLoading(false);
        }, 600); // 600ms debounce

        // Cleanup when unmounting
        return () => {
            if (searchTimeout.current) clearTimeout(searchTimeout.current);
        };
    }, [searchQuery]);


    const renderBookItem = ({ item }: { item: any }) => {
        // The id we get from search looks like "/works/OL27448W". 
        // We encode it so Next router doesn't parse slashes improperly, or just slice it.
        // For simplicity, we'll replace slashes with dashes which we can revert in the target screen,
        // or we just substring it out to "OL27448W"

        // Safest approach: just extract the OL ID
        const workId = item.id.replace('/works/', '');

        return (
            <TouchableOpacity
                style={styles.tile}
                onPress={() => router.push(`/book/${workId}?cover=${item.cover_i}&title=${encodeURIComponent(item.title)}&author=${encodeURIComponent(item.author)}&year=${item.first_publish_year}`)}
            >
                <View style={styles.tileContent}>
                    <Text style={styles.bookTitle} numberOfLines={1}>{item.title}</Text>
                    <Text style={styles.bookAuthor} numberOfLines={1}>{item.author}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>

                <View style={styles.searchContainer}>
                    <Search color={theme.colors.textLight} size={20} style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Book title or author"
                        placeholderTextColor={theme.colors.textLight}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        autoCapitalize="none"
                        autoCorrect={false}
                    />
                </View>

                {isLoading ? (
                    <View style={styles.centerContainer}>
                        <ActivityIndicator size="large" color={theme.colors.primary} />
                    </View>
                ) : (
                    <FlatList
                        data={displayBooks}
                        keyExtractor={(item) => item.id}
                        renderItem={renderBookItem}
                        contentContainerStyle={styles.listContainer}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={
                            searchQuery.trim().length > 0 && !isLoading ? (
                                <Text style={styles.emptyText}>No results found.</Text>
                            ) : null
                        }
                    />
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.colors.background,
        paddingTop: Platform.OS === 'android' ? 25 : 0,
    },
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        borderRadius: theme.borderRadius.md,
        marginHorizontal: theme.spacing.md,
        marginBottom: theme.spacing.md,
        marginTop: theme.spacing.sm,
        paddingHorizontal: theme.spacing.sm,
        height: 44,
    },
    searchIcon: {
        marginRight: theme.spacing.sm,
    },
    searchInput: {
        flex: 1,
        color: theme.colors.text,
        fontSize: 16,
        height: '100%',
    },
    listContainer: {
        paddingHorizontal: theme.spacing.md,
        paddingBottom: theme.spacing.xl,
    },
    tile: {
        backgroundColor: '#FFFFFF',
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.sm,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    tileContent: {
        flex: 1,
    },
    bookTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: theme.colors.primary,
        marginBottom: 4,
    },
    bookAuthor: {
        fontSize: 14,
        color: theme.colors.textLight,
    },
    emptyText: {
        textAlign: 'center',
        color: theme.colors.textLight,
        marginTop: theme.spacing.xl,
        fontSize: 16,
    }
});
