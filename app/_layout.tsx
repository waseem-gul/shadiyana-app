import { Stack } from 'expo-router';
import { theme } from '../src/styles/theme';

export default function RootLayout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: theme.colors.background,
                },
                headerTintColor: theme.colors.text,
                contentStyle: { backgroundColor: theme.colors.background },
            }}>
            <Stack.Screen name="index" options={{ title: 'Home', headerShown: false }} />
            <Stack.Screen name="search" options={{ title: 'Search Book', headerBackTitle: 'Home' }} />
            <Stack.Screen name="book/[id]" options={{ title: 'Book Details', headerBackTitle: 'Search' }} />
        </Stack>
    );
}
