import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';

import Colors from '../utils/colors';
import {loginUser} from '../services/authService';

const LoginScreen = () => {
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [hidePassword, setHidePassword] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim()) {
      Alert.alert('Validation', 'Please enter your email');
      return;
    }

    if (!password.trim()) {
      Alert.alert('Validation', 'Please enter your password');
      return;
    }

    try {
      setLoading(true);

      await loginUser(email.trim(), password);

      // AuthContext will detect the login automatically
      // and AppNavigator will switch to Home.
    } catch (error: any) {
      Alert.alert(
        'Login Failed',
        error?.message || 'Unable to login',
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
          <Icon
            name="clipboard-check-outline"
            size={90}
            color="#FFFFFF"
          />

          <Text style={styles.welcome}>
            Welcome Back
          </Text>

          <Text style={styles.subtitle}>
            Login to continue
          </Text>
        </LinearGradient>

        <View style={styles.card}>
          <Text style={styles.loginTitle}>
            Login
          </Text>

          <View style={styles.inputContainer}>
            <Icon
              name="email-outline"
              size={22}
              color="#777"
            />

            <TextInput
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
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
              value={password}
              secureTextEntry={hidePassword}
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

          <TouchableOpacity
            onPress={() =>
              navigation.navigate(
                'ForgotPassword',
              )
            }>
            <Text style={styles.forgot}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            disabled={loading}
            onPress={handleLogin}>
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.buttonText}>
                Login
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Register')
            }>
            <Text style={styles.register}>
              Don't have an account?
              <Text
                style={{
                  color: Colors.primary,
                  fontWeight: '700',
                }}>
                {' '}
                Register
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    height: 280,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  welcome: {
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
    flex: 1,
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
    elevation: 6,
  },

  loginTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.black,
    marginBottom: 25,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 18,
    height: 58,
    backgroundColor: '#FAFAFA',
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: Colors.black,
  },

  forgot: {
    alignSelf: 'flex-end',
    color: Colors.primary,
    marginBottom: 25,
    fontWeight: '600',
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
    fontSize: 18,
    fontWeight: '700',
  },

  register: {
    marginTop: 30,
    textAlign: 'center',
    color: Colors.gray,
    fontSize: 15,
  },
});