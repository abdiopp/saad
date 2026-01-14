import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { colors } from '../theme';
import { RootStackParamList } from '../types';

// Auth screens
import {
    SplashScreen,
    RoleSelectionScreen,
    LoginScreen,
    SignupScreen,
} from '../screens/auth';

// Common screens
import {
    PlayerProfileScreen,
    TeamProfileScreen,
} from '../screens/common';

// Navigation
import { MainTabNavigator } from './MainTabNavigator';

const Stack = createStackNavigator<RootStackParamList>();

// Wrapper component for Main tabs to extract role from params
const MainScreen = ({ route }: any) => {
    const role = route.params?.role || 'viewer';
    return <MainTabNavigator role={role} />;
};

export const AppNavigator: React.FC = () => {
    return (
        <NavigationContainer
            theme={{
                dark: true,
                colors: {
                    primary: colors.primary,
                    background: colors.background,
                    card: colors.surface,
                    text: colors.text,
                    border: colors.border,
                    notification: colors.error,
                },
                fonts: {
                    regular: { fontFamily: 'System', fontWeight: '400' as const },
                    medium: { fontFamily: 'System', fontWeight: '500' as const },
                    bold: { fontFamily: 'System', fontWeight: '700' as const },
                    heavy: { fontFamily: 'System', fontWeight: '900' as const },
                },
            }}
        >
            <Stack.Navigator
                initialRouteName="Splash"
                screenOptions={{
                    headerShown: false,
                    cardStyle: { backgroundColor: colors.background },
                }}
            >
                {/* Auth Flow */}
                <Stack.Screen name="Splash" component={SplashScreen} />
                <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Signup" component={SignupScreen} />

                {/* Main App */}
                <Stack.Screen name="Main" component={MainScreen} />

                {/* Detail Screens */}
                <Stack.Screen
                    name="PlayerProfile"
                    component={PlayerProfileScreen}
                    options={{
                        presentation: 'card',
                    }}
                />
                <Stack.Screen
                    name="TeamProfile"
                    component={TeamProfileScreen}
                    options={{
                        presentation: 'card',
                    }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
