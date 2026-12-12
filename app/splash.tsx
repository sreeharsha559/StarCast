import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../context';
import { Colors, Typography, Spacing } from '../constants';

export default function SplashScreen() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const loadUserRole = async () => {
      try {
        const role = await AsyncStorage.getItem('userRole');
        setUserRole(role);
      } catch (error) {
        console.error('Error loading user role:', error);
      }
    };
    loadUserRole();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isLoading) {
        if (isAuthenticated && user) {
          if (user.role === 'talent') {
            router.replace('/talent/home');
          } else if (user.role === 'recruiter') {
            router.replace('/recruiter/dashboard');
          } else if (user.role === 'admin') {
            router.replace('/admin/dashboard');
          } else {
            router.replace('/welcome');
          }
        } else {
          router.replace('/welcome');
        }
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [isAuthenticated, isLoading, user]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>STARCAST</Text>
      <Text style={styles.tagline}>Your Talent. Your Stage. Your Opportunity.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: Typography.hero,
    fontWeight: Typography.bold,
    color: Colors.primary,
    letterSpacing: 4,
    marginBottom: Spacing.md,
  },
  tagline: {
    fontSize: Typography.md,
    color: Colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: Spacing.xxl,
  },
});
