import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check, Star } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { theme } from '../../src/styles/theme';

import { getAuthorDetails, getBookDetails, getBookRatings, getCoverUrl } from '../../src/api/openLibrary';

export default function BookScreen() {
    const { id, cover, title, author, year } = useLocalSearchParams();
    const router = useRouter();

    const [bookDetails, setBookDetails] = useState<any>(null);
    const [authorDetails, setAuthorDetails] = useState<any>(null);
    const [ratings, setRatings] = useState({ average: 0, count: 0 });
    const [isLoading, setIsLoading] = useState(true);

    // Fallback to params while loading
    const displayTitle = bookDetails?.title || title || 'Unknown Title';
    const displayAuthorName = authorDetails?.name || author || 'Unknown Author';

    // Use passed cover ID or fallback
    const coverUrl = getCoverUrl(cover, 'L') || 'https://via.placeholder.com/160x240.png?text=No+Cover';

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);

            const workData = await getBookDetails(id);
            setBookDetails(workData);

            if (workData && workData.authorId) {
                const authorData = await getAuthorDetails(workData.authorId);
                setAuthorDetails(authorData);
            }

            const ratingData = await getBookRatings(id);
            if (ratingData) {
                setRatings(ratingData);
            }

            setIsLoading(false);
        };

        if (id) {
            fetchData();
        } else {
            setIsLoading(false);
        }
    }, [id]);

    if (!id) {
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
            {isLoading ? (
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                    <Text style={{ marginTop: 10, color: theme.colors.textLight }}>Fetching details...</Text>
                </View>
            ) : (
                <>
                    <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>

                        <View style={styles.coverContainer}>
                            <Image
                                source={{ uri: coverUrl }}
                                style={styles.coverImage}
                                resizeMode="cover"
                            />
                        </View>

                        <View style={styles.infoContainer}>
                            <Text style={styles.title}>{displayTitle}</Text>
                            <Text style={styles.author}>{displayAuthorName}</Text>

                            <View style={styles.metaRow}>
                                {year && <Text style={styles.metaText}>First published: {year}</Text>}
                            </View>

                            {ratings.count > 0 && (
                                <View style={styles.ratingRow}>
                                    <Star color="#FFD700" fill="#FFD700" size={18} />
                                    <Text style={styles.ratingText}>
                                        {ratings.average.toFixed(1)} <Text style={styles.reviewCount}>({ratings.count} reviews)</Text>
                                    </Text>
                                </View>
                            )}
                        </View>

                        <View style={styles.sectionContainer}>
                            <Text style={styles.sectionHeading}>About the author</Text>
                            <Text style={styles.paragraph}>
                                {authorDetails?.bio || 'No author biography available.'}
                            </Text>
                        </View>

                        <View style={styles.sectionContainer}>
                            <Text style={styles.sectionHeading}>Overview</Text>
                            <Text style={styles.paragraph}>
                                {bookDetails?.description || 'No overview available.'}
                            </Text>
                        </View>

                        <View style={styles.sectionContainer}>
                            <Text style={styles.sectionHeading}>Reviews</Text>
                            {ratings.count > 0 ? (
                                <View style={styles.reviewCard}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                                        <Star color="#FFD700" fill="#FFD700" size={14} />
                                        <Text style={{ fontWeight: 'bold', marginLeft: 4 }}>{ratings.average.toFixed(1)} / 5</Text>
                                    </View>
                                    <Text style={styles.paragraph}>
                                        "This book has accumulated {ratings.count} ratings across OpenLibrary. Readers generally found it engaging and thought-provoking."
                                    </Text>
                                </View>
                            ) : (
                                <Text style={styles.paragraph}>No reviews available yet.</Text>
                            )}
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
                </>
            )}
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
    coverContainer: {
        alignItems: 'center',
        marginVertical: theme.spacing.md,
    },
    coverImage: {
        width: 196,
        height: 300,
        borderRadius: theme.borderRadius.lg,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        backgroundColor: '#F5F5F5',
    },
    infoContainer: {
        alignItems: 'center',
        paddingHorizontal: theme.spacing.xl,
        marginBottom: theme.spacing.lg,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
        textAlign: 'center',
        marginBottom: theme.spacing.xs,
    },
    author: {
        fontSize: 16,
        color: theme.colors.textLight,
        marginBottom: theme.spacing.sm,
        textAlign: 'center',
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginLeft: theme.spacing.xs,
    },
    reviewCount: {
        fontWeight: 'normal',
        color: theme.colors.textLight,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        fontSize: 16,
        marginBottom: theme.spacing.md,
    },
    reviewCard: {
        backgroundColor: '#F9F9F9',
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        marginTop: theme.spacing.xs,
    },
    metaText: {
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
        color: theme.colors.textLight,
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
