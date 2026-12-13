import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth, useApp } from '../context';
import { UserRole, TalentCategory, Talent, Recruiter } from '../data';
import { Colors, Typography, Spacing, BorderRadius } from '../constants';

export default function RegisterScreen() {
  const { role } = useLocalSearchParams<{ role: string }>();
  const isTalent = role === 'talent';
  const isRecruiter = role === 'recruiter';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<string>('actor');
  const [company, setCompany] = useState('');
  const [professionalRole, setProfessionalRole] = useState('');
  const [phone, setPhone] = useState('');
  const [companyDescription, setCompanyDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const { addTalent, addRecruiter } = useApp();

  const handleRegister = async () => {
    if (!name || !email || !password || !location) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (isRecruiter && (!company || !professionalRole)) {
      Alert.alert('Error', 'Please fill in company and professional role');
      return;
    }

    setIsLoading(true);

    setTimeout(async () => {
      try {
        const userData: any = {
          name,
          email,
          password,
          role: role as UserRole,
          location,
        };

        if (isTalent) {
          userData.category = category;
        } else if (isRecruiter) {
          userData.company = company;
          userData.professionalRole = professionalRole;
          userData.phone = phone;
          userData.companyDescription = companyDescription;
        }

        const newUser = await register(userData);
        await AsyncStorage.setItem('userRole', role as string);

        const avatar = `https://i.pravatar.cc/300?u=${newUser.id}`;

        if (isTalent) {
          const talent: Talent = {
            ...newUser,
            role: 'talent',
            avatar,
            category: (category as TalentCategory) || 'actor',
            bio: '',
            skills: [],
            languages: [],
            experience: '',
            followers: 0,
            profileViews: 0,
            achievements: [],
            videos: [],
            savedCastingCalls: [],
            applications: [],
            contactPreferences: {
              showEmail: true,
              showPhone: false,
              allowMessages: true,
            },
          };
          await addTalent(talent);
          router.push('/talent-onboarding');
        } else if (isRecruiter) {
          const recruiter: Recruiter = {
            ...newUser,
            role: 'recruiter',
            avatar,
            company: company || 'Independent',
            professionalRole: professionalRole || 'Casting Professional',
            phone: phone || undefined,
            companyDescription: companyDescription || '',
            verificationStatus: 'pending',
            shortlist: [],
            castingCalls: [],
            messages: [],
          };
          await addRecruiter(recruiter);
          router.push('/recruiter-onboarding');
        } else {
          router.push('/welcome');
        }
      } catch (error) {
        Alert.alert('Error', 'Registration failed. Please try again.');
      }

      setIsLoading(false);
    }, 1000);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>
        {isTalent ? 'Create Talent Account' : isRecruiter ? 'Create Recruiter Account' : 'Create Account'}
      </Text>
      <Text style={styles.subtitle}>
        {isTalent ? 'Join as a performer' : isRecruiter ? 'Join as a production professional' : 'Join STARCAST'}
      </Text>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Full Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            placeholderTextColor={Colors.textDark}
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email *</Text>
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
          <Text style={styles.label}>Password *</Text>
          <TextInput
            style={styles.input}
            placeholder="Create a password"
            placeholderTextColor={Colors.textDark}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Location *</Text>
          <TextInput
            style={styles.input}
            placeholder="City, State"
            placeholderTextColor={Colors.textDark}
            value={location}
            onChangeText={setLocation}
          />
        </View>

        {isTalent && (
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Talent Category *</Text>
            <TextInput
              style={styles.input}
              placeholder="actor, singer, dancer, musician, model, comedian, voice-over, content-creator"
              placeholderTextColor={Colors.textDark}
              value={category}
              onChangeText={setCategory}
              autoCapitalize="none"
            />
          </View>
        )}

        {isRecruiter && (
          <>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Company / Production House *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter company name"
                placeholderTextColor={Colors.textDark}
                value={company}
                onChangeText={setCompany}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Professional Role *</Text>
              <TextInput
                style={styles.input}
                placeholder="Casting Director, Producer, Talent Agent, etc."
                placeholderTextColor={Colors.textDark}
                value={professionalRole}
                onChangeText={setProfessionalRole}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                style={styles.input}
                placeholder="+91 XXXXX XXXXX"
                placeholderTextColor={Colors.textDark}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Company Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Tell us about your company"
                placeholderTextColor={Colors.textDark}
                value={companyDescription}
                onChangeText={setCompanyDescription}
                multiline
                numberOfLines={4}
              />
            </View>
          </>
        )}

        <TouchableOpacity
          style={[styles.button, isLoading && styles.buttonDisabled]}
          onPress={handleRegister}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </Text>
        </TouchableOpacity>
      </View>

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
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.background,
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
