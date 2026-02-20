import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { theme } from '../src/styles/theme';

export default function HomeScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Book Explorer</Text>
            <Text style={styles.subtitle}>Discover your next great read.</Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.push('/search')}
            >
                <Text style={styles.buttonText}>Search Books</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing.xl,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
    },
    subtitle: {
        fontSize: 16,
        color: theme.colors.textLight,
        marginBottom: theme.spacing.xl * 2,
        textAlign: 'center',
    },
    button: {
        backgroundColor: theme.colors.primary,
        paddingVertical: theme.spacing.md,
        paddingHorizontal: theme.spacing.xl,
        borderRadius: theme.borderRadius.lg,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: theme.colors.background,
        fontSize: 18,
        fontWeight: '600',
    }
});
