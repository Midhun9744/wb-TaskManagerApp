import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';

import Colors from '../utils/colors';
import {registerUser} from '../services/authService';

const Register = () => {
  const navigation = useNavigation<any>();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [hidePassword, setHidePassword] = useState(true);
  const [hideConfirmPassword, setHideConfirmPassword] =
    useState(true);

  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name.trim()) {
      Alert.alert('Validation', 'Please enter your name');
      return;
    }

    if (!email.trim()) {
      Alert.alert('Validation', 'Please enter your email');
      return;
    }

    if (!password) {
      Alert.alert('Validation', 'Please enter password');
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        'Validation',
        'Password must be at least 6 characters',
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        'Validation',
        'Passwords do not match',
      );
      return;
    }

    try {
      setLoading(true);

      await registerUser(
        name.trim(),
        email.trim(),
        password,
      );

      Alert.alert(
        'Success',
        'Account created successfully',
      );

      navigation.replace('Login');
    } catch (error: any) {
      Alert.alert(
        'Registration Failed',
        error.message,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
        }}>
    
      <LinearGradient
        colors={['#7A5AF8', '#6C63FF']}
        style={styles.header}>

  <Text style={styles.title}>
    Create Account
  </Text>

  <Text style={styles.subtitle}>
    Sign up to continue
  </Text>

</LinearGradient>

<View style={styles.card}>

  <View style={styles.inputContainer}>
    <Icon
      name="account-outline"
      size={22}
      color="#777"
    />

    <TextInput
      placeholder="Full Name"
      value={name}
      onChangeText={setName}
      style={styles.input}
    />
  </View>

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

  <View style={styles.inputContainer}>
    <Icon
      name="lock-outline"
      size={22}
      color="#777"
    />

    <TextInput
      placeholder="Password"
      secureTextEntry={hidePassword}
      value={password}
      onChangeText={setPassword}
      style={styles.input}
    />

    <TouchableOpacity
      onPress={() =>
        setHidePassword(!hidePassword)
      }>
      <Icon
        name={
          hidePassword
            ? 'eye-off-outline'
            : 'eye-outline'
        }
        size={22}
        color="#777"
      />
    </TouchableOpacity>
  </View>

  <View style={styles.inputContainer}>
    <Icon
      name="lock-check-outline"
      size={22}
      color="#777"
    />

    <TextInput
      placeholder="Confirm Password"
      secureTextEntry={hideConfirmPassword}
      value={confirmPassword}
      onChangeText={setConfirmPassword}
      style={styles.input}
    />

    <TouchableOpacity
      onPress={() =>
        setHideConfirmPassword(
          !hideConfirmPassword,
        )
      }>
      <Icon
        name={
          hideConfirmPassword
            ? 'eye-off-outline'
            : 'eye-outline'
        }
        size={22}
        color="#777"
      />
    </TouchableOpacity>
  </View>

  <TouchableOpacity
    style={styles.button}
    onPress={handleRegister}>

    {loading ? (
      <ActivityIndicator color="#FFFFFF" />
    ) : (
      <Text style={styles.buttonText}>
        Register
      </Text>
    )}

  </TouchableOpacity>

  <TouchableOpacity
    onPress={() => navigation.replace('Login')}>
    <Text style={styles.login}>
      Already have an account?
      <Text
        style={{
          color: Colors.primary,
          fontWeight: '700',
        }}>
        {' '}Login
      </Text>
    </Text>

  </TouchableOpacity>

</View>
</ScrollView>

</KeyboardAvoidingView>
);

};

export default Register;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  header: {
    height: 240,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
  },

  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: '#F1F1F1',
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: -30,
    borderRadius: 20,
    padding: 20,
    elevation: 5,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 18,
    height: 55,
    backgroundColor: '#fff',
  },

  input: {
    flex: 1,
    marginLeft: 12,
    color: '#000',
    fontSize: 16,
  },

  button: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  login: {
    textAlign: 'center',
    marginTop: 25,
    color: '#555',
    fontSize: 15,
  },
});