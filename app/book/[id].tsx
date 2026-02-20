import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { mockBooks } from '../../src/data/mockBooks';
import { theme } from '../../src/styles/theme';

export default function BookScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();

    const book = mockBooks.find(b => b.id === id);

    if (!book) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>Book not found.</Text>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButtonHeader}>
                        <Text style={styles.backText}>Back</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.coverContainer}>
                    <Image
                        source={{ uri: book.coverImage }}
                        style={styles.coverImage}
                        resizeMode="cover"
                    />
                </View>

                <View style={styles.infoContainer}>
                    <Text style={styles.title}>{book.title}</Text>
                    <Text style={styles.author}>{book.author}</Text>

                    <View style={styles.metaRow}>
                        <Text style={styles.metaText}>{book.publishedDate}</Text>
                        <Text style={styles.metaDot}> • </Text>
                        <Text style={styles.metaText}>{book.reviews}</Text>
                    </View>
                </View>

                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionHeading}>About the author</Text>
                    <Text style={styles.paragraph}>{book.aboutAuthor}</Text>
                </View>

                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionHeading}>Overview</Text>
                    <Text style={styles.paragraph}>{book.overview}</Text>
                </View>

                {/* Space for the bottom button */}
                <View style={styles.bottomSpacer} />
            </ScrollView>

            <View style={styles.bottomBar}>
                <TouchableOpacity style={styles.readButton}>
                    <Check color={theme.colors.background} size={24} style={styles.checkIcon} />
                    <Text style={styles.readButtonText}>Book Read</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.colors.background,
    },
    errorText: {
        fontSize: 18,
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
    },
    backButton: {
        padding: theme.spacing.sm,
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.md,
    },
    backButtonText: {
        color: theme.colors.background,
        fontWeight: 'bold',
    },
    scrollContainer: {
        paddingBottom: 100, // Make room for bottom bar
    },
    header: {
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
    },
    backButtonHeader: {
        padding: theme.spacing.xs,
    },
    backText: {
        color: theme.colors.primary,
        fontSize: 16,
    },
    coverContainer: {
        alignItems: 'center',
        marginVertical: theme.spacing.md,
    },
    coverImage: {
        width: 160,
        height: 240,
        borderRadius: theme.borderRadius.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
    },
    infoContainer: {
        alignItems: 'center',
        paddingHorizontal: theme.spacing.xl,
        marginBottom: theme.spacing.lg,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.primary,
        textAlign: 'center',
        marginBottom: theme.spacing.xs,
    },
    author: {
        fontSize: 18,
        color: theme.colors.textLight,
        marginBottom: theme.spacing.sm,
        textAlign: 'center',
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metaText: {
        fontSize: 14,
        color: theme.colors.textLight,
    },
    metaDot: {
        fontSize: 14,
        color: theme.colors.textLight,
    },
    sectionContainer: {
        paddingHorizontal: theme.spacing.xl,
        marginBottom: theme.spacing.lg,
    },
    sectionHeading: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
    },
    paragraph: {
        fontSize: 16,
        lineHeight: 24,
        color: theme.colors.text,
        textAlign: 'left',
    },
    bottomSpacer: {
        height: 40,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: theme.spacing.lg,
        paddingBottom: 34, // Safe area for iOS
        paddingTop: theme.spacing.md,
        backgroundColor: theme.colors.background,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    readButton: {
        backgroundColor: theme.colors.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        width: '100%',
    },
    checkIcon: {
        marginRight: theme.spacing.sm,
    },
    readButtonText: {
        color: theme.colors.background,
        fontSize: 18,
        fontWeight: 'bold',
    }
});
