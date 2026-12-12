import { Stack } from 'expo-router';
import { Shield } from 'lucide-react-native';
import { Colors } from '../../constants';

export default function AdminLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.background,
        },
        headerTintColor: Colors.text,
        headerTitleStyle: {
          fontWeight: '600',
        },
        contentStyle: {
          backgroundColor: Colors.background,
        },
      }}
    >
      <Stack.Screen 
        name="dashboard" 
        options={{ 
          title: 'Admin Dashboard',
          headerRight: () => <Shield size={24} color={Colors.primary} />
        }} 
      />
      <Stack.Screen 
        name="users" 
        options={{ title: 'User Management' }} 
      />
      <Stack.Screen 
        name="verification" 
        options={{ title: 'Recruiter Verification' }} 
      />
      <Stack.Screen 
        name="moderation" 
        options={{ title: 'Content Moderation' }} 
      />
    </Stack>
  );
}
