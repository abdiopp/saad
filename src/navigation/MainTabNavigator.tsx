import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '../theme';
import { UserRole } from '../types';

// Common screens
import { HomeScreen, MatchesScreen, EventsScreen } from '../screens/common';
// Role-specific screens
import { PlayerDashboard } from '../screens/player';
import { ManagerDashboard } from '../screens/manager';
import { SponsorDashboard } from '../screens/sponsor';
import { BusinessDashboard } from '../screens/business';

const Tab = createBottomTabNavigator();

interface MainTabNavigatorProps {
    role: UserRole;
}

const getTabIcon = (routeName: string, focused: boolean) => {
    let iconName: string;

    switch (routeName) {
        case 'Home':
        case 'Dashboard':
            iconName = focused ? 'home' : 'home-outline';
            break;
        case 'Matches':
            iconName = focused ? 'game-controller' : 'game-controller-outline';
            break;
        case 'Events':
            iconName = focused ? 'calendar' : 'calendar-outline';
            break;
        case 'Players':
        case 'Roster':
            iconName = focused ? 'people' : 'people-outline';
            break;
        case 'Teams':
            iconName = focused ? 'shield' : 'shield-outline';
            break;
        case 'Sponsors':
        case 'Deals':
            iconName = focused ? 'briefcase' : 'briefcase-outline';
            break;
        case 'Browse':
            iconName = focused ? 'search' : 'search-outline';
            break;
        case 'Contracts':
            iconName = focused ? 'document-text' : 'document-text-outline';
            break;
        case 'Profile':
            iconName = focused ? 'person' : 'person-outline';
            break;
        case 'Stats':
            iconName = focused ? 'stats-chart' : 'stats-chart-outline';
            break;
        default:
            iconName = 'ellipse-outline';
    }

    return iconName as any;
};

const tabScreenOptions = {
    headerShown: false,
    tabBarStyle: {
        backgroundColor: colors.surface,
        borderTopColor: colors.border,
        borderTopWidth: 1,
        height: 85,
        paddingBottom: 25,
        paddingTop: 10,
    },
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.textMuted,
    tabBarLabelStyle: {
        ...typography.caption,
        marginTop: 4,
    },
};

// Player tabs
const PlayerTabs = () => (
    <Tab.Navigator
        screenOptions={({ route }) => ({
            ...tabScreenOptions,
            tabBarIcon: ({ focused, color }) => (
                <Ionicons name={getTabIcon(route.name, focused)} size={24} color={color} />
            ),
        })}
    >
        <Tab.Screen name="Dashboard" component={PlayerDashboard} />
        <Tab.Screen name="Matches" component={MatchesScreen} />
        <Tab.Screen name="Events" component={EventsScreen} />
        <Tab.Screen name="Stats" component={HomeScreen} />
        <Tab.Screen name="Profile" component={HomeScreen} />
    </Tab.Navigator>
);

// Manager tabs
const ManagerTabs = () => (
    <Tab.Navigator
        screenOptions={({ route }) => ({
            ...tabScreenOptions,
            tabBarIcon: ({ focused, color }) => (
                <Ionicons name={getTabIcon(route.name, focused)} size={24} color={color} />
            ),
        })}
    >
        <Tab.Screen name="Dashboard" component={ManagerDashboard} />
        <Tab.Screen name="Matches" component={MatchesScreen} />
        <Tab.Screen name="Roster" component={HomeScreen} />
        <Tab.Screen name="Sponsors" component={HomeScreen} />
        <Tab.Screen name="Profile" component={HomeScreen} />
    </Tab.Navigator>
);

// Sponsor tabs
const SponsorTabs = () => (
    <Tab.Navigator
        screenOptions={({ route }) => ({
            ...tabScreenOptions,
            tabBarIcon: ({ focused, color }) => (
                <Ionicons name={getTabIcon(route.name, focused)} size={24} color={color} />
            ),
        })}
    >
        <Tab.Screen name="Dashboard" component={SponsorDashboard} />
        <Tab.Screen name="Players" component={HomeScreen} />
        <Tab.Screen name="Teams" component={HomeScreen} />
        <Tab.Screen name="Deals" component={HomeScreen} />
        <Tab.Screen name="Profile" component={HomeScreen} />
    </Tab.Navigator>
);

// Business tabs
const BusinessTabs = () => (
    <Tab.Navigator
        screenOptions={({ route }) => ({
            ...tabScreenOptions,
            tabBarIcon: ({ focused, color }) => (
                <Ionicons name={getTabIcon(route.name, focused)} size={24} color={color} />
            ),
        })}
    >
        <Tab.Screen name="Dashboard" component={BusinessDashboard} />
        <Tab.Screen name="Browse" component={HomeScreen} />
        <Tab.Screen name="Contracts" component={HomeScreen} />
        <Tab.Screen name="Profile" component={HomeScreen} />
    </Tab.Navigator>
);

// Viewer tabs (public)
const ViewerTabs = () => (
    <Tab.Navigator
        screenOptions={({ route }) => ({
            ...tabScreenOptions,
            tabBarIcon: ({ focused, color }) => (
                <Ionicons name={getTabIcon(route.name, focused)} size={24} color={color} />
            ),
        })}
    >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Matches" component={MatchesScreen} />
        <Tab.Screen name="Events" component={EventsScreen} />
        <Tab.Screen name="Players" component={HomeScreen} />
        <Tab.Screen name="Teams" component={HomeScreen} />
    </Tab.Navigator>
);

export const MainTabNavigator: React.FC<MainTabNavigatorProps> = ({ role }) => {
    switch (role) {
        case 'player':
            return <PlayerTabs />;
        case 'manager':
            return <ManagerTabs />;
        case 'sponsor':
            return <SponsorTabs />;
        case 'business':
            return <BusinessTabs />;
        default:
            return <ViewerTabs />;
    }
};

export default MainTabNavigator;
