import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth, useApp } from '../context';
import { mockTalents, mockRecruiters } from '../data';
import { Colors, Typography, Spacing, BorderRadius } from '../constants';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { talents, recruiters } = useApp();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    setIsLoading(true);

    // Simulate login - check against mock data
    setTimeout(async () => {
      let user = null;

      // Check if admin login
      if (email === 'admin@starcast.com' && password === 'admin123') {
        user = {
          id: 'admin1',
          name: 'Admin User',
          email: 'admin@starcast.com',
          role: 'admin' as const,
          location: 'Remote',
          createdAt: new Date().toISOString(),
        };
      } else {
        // Check talent users
        const talent = mockTalents.find(t => t.email === email);
        if (talent && password === 'demo123') {
          user = talent;
        }

        // Check recruiter users
        const recruiter = mockRecruiters.find(r => r.email === email);
        if (recruiter && password === 'demo123') {
          user = recruiter;
        }

        // Check registered users (persisted via SQLite/context)
        if (!user) {
          const appTalent = talents.find(t => t.email === email);
          if (appTalent && password === 'demo123') {
            user = appTalent;
          }
          const appRecruiter = recruiters.find(r => r.email === email);
          if (appRecruiter && password === 'demo123') {
            user = appRecruiter;
          }
        }
      }

      if (user) {
        await login(user);
        await AsyncStorage.setItem('userRole', user.role);
        
        if (user.role === 'talent') {
          router.replace('/talent/home');
        } else if (user.role === 'recruiter') {
          router.replace('/recruiter/dashboard');
        } else if (user.role === 'admin') {
          router.replace('/admin/dashboard');
        }
      } else {
        Alert.alert(
          'Login Failed',
          'Invalid credentials. Use demo accounts:\n\nTalent: priya.sharma@email.com / demo123\nRecruiter: rajesh.menon@anuragfilms.com / demo123\nAdmin: admin@starcast.com / admin123'
        );
      }

      setIsLoading(false);
    }, 1000);
  };

  const handleDemoLogin = async (role: 'talent' | 'recruiter') => {
    setIsLoading(true);
    
    setTimeout(async () => {
      let user;
      if (role === 'talent') {
        user = mockTalents[0]; // Priya Sharma
      } else {
        user = mockRecruiters[0]; // Rajesh Menon
      }

      await login(user);
      await AsyncStorage.setItem('userRole', user.role);
      
      if (role === 'talent') {
        router.replace('/talent/home');
      } else {
        router.replace('/recruiter/dashboard');
      }
      
      setIsLoading(false);
    }, 500);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor={Colors.textDark}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor={Colors.textDark}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          style={styles.forgotPassword}
          onPress={() => router.push('/forgot-password')}
        >
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, isLoading && styles.buttonDisabled]}
          onPress={handleLogin}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? 'Signing in...' : 'Sign In'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>Or try demo accounts</Text>
        <View style={styles.dividerLine} />
      </View>

      <TouchableOpacity
        style={[styles.demoButton, styles.talentDemoButton]}
        onPress={() => handleDemoLogin('talent')}
        disabled={isLoading}
      >
        <Text style={styles.demoButtonText}>Demo: Talent Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.demoButton, styles.recruiterDemoButton]}
        onPress={() => handleDemoLogin('recruiter')}
        disabled={isLoading}
      >
        <Text style={styles.demoButtonText}>Demo: Recruiter Login</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
    padding: Spacing.xxl,
  },
  title: {
    fontSize: Typography.xxl,
    fontWeight: Typography.semibold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginBottom: Spacing.xxl,
  },
  form: {
    marginBottom: Spacing.xl,
  },
  inputContainer: {
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.elevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: Typography.md,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: Spacing.lg,
  },
  forgotPasswordText: {
    fontSize: Typography.sm,
    color: Colors.primary,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.background,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  dividerText: {
    paddingHorizontal: Spacing.md,
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  demoButton: {
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    marginBottom: Spacing.md,
    borderWidth: 1,
  },
  talentDemoButton: {
    backgroundColor: Colors.surface,
    borderColor: Colors.primary,
  },
  recruiterDemoButton: {
    backgroundColor: Colors.surface,
    borderColor: Colors.info,
  },
  demoButtonText: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.text,
  },
  backButton: {
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  backButtonText: {
    fontSize: Typography.md,
    color: Colors.textMuted,
  },
});
