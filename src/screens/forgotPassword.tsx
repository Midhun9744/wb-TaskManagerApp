import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

import Colors from '../utils/colors';
import auth from '@react-native-firebase/auth';

const ForgotPasswordScreen = () => {
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async () => {
    if (!email.trim()) {
      Alert.alert('Validation', 'Please enter your email');
      return;
    }

    try {
      setLoading(true);

      await auth().sendPasswordResetEmail(email);

      setLoading(false);

      Alert.alert(
        'Success',
        'Password reset email has been sent.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    } catch (error: any) {
      setLoading(false);
      Alert.alert('Error', error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <LinearGradient
          colors={['#7A5AF8', '#6C63FF']}
          style={styles.header}>
          <Icon
            name="lock-reset"
            size={90}
            color="#FFFFFF"
          />

          <Text style={styles.title}>
            Forgot Password
          </Text>

          <Text style={styles.subtitle}>
            Enter your registered email
          </Text>
        </LinearGradient>

        <View style={styles.card}>
          <View style={styles.inputContainer}>
            <Icon
              name="email-outline"
              size={22}
              color="#777"
            />

            <TextInput
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
            />
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={handleResetPassword}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>
                Send Reset Link
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.goBack()}>
            <Text style={styles.back}>
              Back to Login
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ForgotPasswordScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    height: 260,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  title: {
    marginTop: 15,
    fontSize: 30,
    fontWeight: '700',
    color: Colors.white,
  },

  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: Colors.white,
    opacity: 0.9,
  },

  card: {
    backgroundColor: Colors.white,
    marginHorizontal: 20,
    marginTop: -40,
    borderRadius: 25,
    padding: 25,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 5,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 15,
    backgroundColor: '#FAFAFA',
    height: 58,
    paddingHorizontal: 15,
    marginBottom: 20,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: Colors.black,
  },

  button: {
    backgroundColor: Colors.primary,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
  },

  buttonText: {
    color: Colors.white,
    fontSize: 17,
    fontWeight: '700',
  },

  back: {
    marginTop: 25,
    textAlign: 'center',
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 15,
  },
});