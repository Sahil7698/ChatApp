import {
  ActivityIndicator,
  Alert,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useRef, useState } from 'react';
import Input from '../components/Input';
import { RootStackParamList } from '../types/RootStackProps';
import { NavigationProp, useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const emailRef = useRef('');
  const passwordRef = useRef('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    if (!emailRef?.current || !passwordRef?.current) {
      Alert.alert('Login', 'Please fill all the fields');
      setIsLoading(false);
      return;
    } else {
      const credentials = { username: 'john_doe', password: 'pass123' };
      await fetch('https://fakestoreapi.com/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      })
        .then(response => response.json())
        .then(data => {
          console.log(data, 'Login Data');
          // if (data.token) {
          //   navigation.navigate('ProductListScreen');
          // }
        })
        .catch(error => {
          console.error('Login error:', error);
          Alert.alert('Error', 'Something went wrong during login.');
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  };
  return (
    <ImageBackground
      source={require('../assets/images/chatBg.jpg')}
      style={styles.background}
    >
      <View style={styles.headerStyle}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../assets/icons/back_icon.png')}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.helpText} onPress={() => {}}>
          Forget Password?
        </Text>
      </View>
      <KeyboardAvoidingView style={styles.keyboardAvoidingView}>
        <Text style={styles.welcomeText}>Welcome back!</Text>
        <Text style={styles.continueText}>We are happy to see you again!</Text>
        <Input
          placeholder="Enter your email"
          onChangeText={(text: string) => (emailRef.current = text)}
          containerStyle={styles.inputContainer}
          icon={
            <Image
              source={require('../assets/icons/emailIcon.png')}
              style={styles.inputIcon}
              resizeMode="cover"
            />
          }
        />
        <Input
          placeholder="Enter your password"
          onChangeText={(text: string) => (passwordRef.current = text)}
          secureTextEntry
          icon={
            <Image
              source={require('../assets/icons/passwordIcon.png')}
              style={styles.inputIcon}
              resizeMode="cover"
            />
          }
        />
        <TouchableOpacity
          style={styles.signUpButton}
          onPress={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFDA62" />
          ) : (
            <Text style={styles.signUpButtonText}>Login</Text>
          )}
        </TouchableOpacity>
        <Text style={[styles.continueText, { textAlign: 'center' }]}>
          Don't have an account?{' '}
          <Text
            style={styles.loginText}
            onPress={() => navigation.navigate('RegisterScreen')}
          >
            Register
          </Text>
        </Text>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    paddingTop: 30,
  },
  headerStyle: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backIcon: {
    height: 20,
    width: 20,
    tintColor: 'white',
  },
  helpText: {
    color: 'white',
    fontSize: 16,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  keyboardAvoidingView: {
    flex: 1,
    padding: 20,
    backgroundColor: 'white',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    marginTop: 20,
  },
  continueText: {
    fontSize: 16,
    color: '#666',
  },
  inputIcon: {
    height: 20,
    width: 20,
    tintColor: '#666',
  },
  signUpButton: {
    marginTop: 30,
    width: '100%',
    backgroundColor: '#FFB399',
    padding: 12,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 10,
  },
  signUpButtonText: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginText: {
    color: '#FFB399',
    fontWeight: 'bold',
  },
  inputContainer: {
    marginTop: 30,
  },
});
