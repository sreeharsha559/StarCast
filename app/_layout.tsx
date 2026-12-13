import { Stack } from 'expo-router';
import { View, useWindowDimensions } from 'react-native';
import { AuthProvider, AppProvider } from '../context';
import { Colors } from '../constants';

export default function RootLayout() {
  const { width } = useWindowDimensions();
  const contentMaxWidth = width > 768 ? 720 : '100%';

  return (
    <AuthProvider>
      <AppProvider>
        <View style={{ flex: 1, backgroundColor: Colors.background, alignItems: 'center' }}>
        <View style={{ flex: 1, width: '100%', maxWidth: contentMaxWidth, backgroundColor: Colors.background }}>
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
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="splash" options={{ headerShown: false }} />
          <Stack.Screen name="welcome" options={{ headerShown: false }} />
          <Stack.Screen name="role-selection" options={{ headerShown: false }} />
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="register" options={{ headerShown: false }} />
          <Stack.Screen name="forgot-password" options={{ headerShown: false }} />
          <Stack.Screen 
            name="talent-onboarding" 
            options={{ title: 'Complete Your Profile', headerShown: true }} 
          />
          <Stack.Screen 
            name="recruiter-onboarding" 
            options={{ title: 'Complete Your Profile', headerShown: true }} 
          />
          <Stack.Screen 
            name="talent/index" 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="talent/home" 
            options={{ title: 'Home' }} 
          />
          <Stack.Screen 
            name="talent/explore" 
            options={{ title: 'Explore' }} 
          />
          <Stack.Screen 
            name="talent/upload" 
            options={{ title: 'Upload Video' }} 
          />
          <Stack.Screen 
            name="talent/auditions" 
            options={{ title: 'Auditions' }} 
          />
          <Stack.Screen 
            name="talent/profile" 
            options={{ title: 'Profile' }} 
          />
          <Stack.Screen 
            name="talent/messages" 
            options={{ title: 'Messages' }} 
          />
          <Stack.Screen 
            name="talent/chat" 
            options={{ title: 'Chat' }} 
          />
          <Stack.Screen 
            name="talent/casting-detail" 
            options={{ title: 'Casting Details' }} 
          />
          <Stack.Screen 
            name="talent/talent-profile" 
            options={{ title: 'Talent Profile' }} 
          />
          <Stack.Screen 
            name="recruiter/index" 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="recruiter/dashboard" 
            options={{ title: 'Dashboard' }} 
          />
          <Stack.Screen 
            name="recruiter/discover" 
            options={{ title: 'Discover Talent' }} 
          />
          <Stack.Screen 
            name="recruiter/post-casting" 
            options={{ title: 'Post Casting Call' }} 
          />
          <Stack.Screen 
            name="recruiter/shortlist" 
            options={{ title: 'Shortlist' }} 
          />
          <Stack.Screen 
            name="recruiter/profile" 
            options={{ title: 'Profile' }} 
          />
          <Stack.Screen 
            name="recruiter/messages" 
            options={{ title: 'Messages' }} 
          />
          <Stack.Screen 
            name="recruiter/chat" 
            options={{ title: 'Chat' }} 
          />
          <Stack.Screen 
            name="recruiter/talent-profile" 
            options={{ title: 'Talent Profile' }} 
          />
          <Stack.Screen 
            name="recruiter/applicants" 
            options={{ title: 'Applicants' }} 
          />
          <Stack.Screen 
            name="recruiter/edit-casting" 
            options={{ title: 'Edit Casting Call' }} 
          />
          <Stack.Screen 
            name="admin/index" 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="admin/dashboard" 
            options={{ title: 'Admin Dashboard' }} 
          />
          <Stack.Screen 
            name="admin/users" 
            options={{ title: 'User Management' }} 
          />
          <Stack.Screen 
            name="admin/verification" 
            options={{ title: 'Recruiter Verification' }} 
          />
          <Stack.Screen 
            name="admin/moderation" 
            options={{ title: 'Content Moderation' }} 
          />
        </Stack>
        </View>
        </View>
      </AppProvider>
    </AuthProvider>
  );
}
