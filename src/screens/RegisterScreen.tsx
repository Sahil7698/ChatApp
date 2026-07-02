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
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../types/RootStackProps';
import Input from '../components/Input';

const RegisterScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const userNameRef = useRef('');
  const emailRef = useRef('');
  const passwordRef = useRef('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!userNameRef?.current || !emailRef?.current || !passwordRef?.current) {
      Alert.alert('Signup', 'Please fill all the fields');
      return;
    }

    try {
      setIsLoading(true);
      const response = await fetch('https://fakestoreapi.com/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: userNameRef.current,
          email: emailRef.current,
          password: passwordRef.current,
        }),
      });
      const data = await response.json();
      console.log(data, 'Registration Data');
      if (response.ok) {
        Alert.alert('Success', 'Registration successful!');
        navigation.navigate('HomeScreen');
      }
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Error', 'Something went wrong during registration.');
    } finally {
      setIsLoading(false);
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
        <Text style={styles.helpText}>Need some help?</Text>
      </View>
      <KeyboardAvoidingView style={styles.keyboardAvoidingView}>
        <Text style={styles.welcomeText}>Getting started with our app!</Text>
        <Text style={styles.continueText}>Create an account to continue</Text>
        <Input
          placeholder="Enter your username"
          onChangeText={(text: string) => (userNameRef.current = text)}
          containerStyle={styles.inputContainer}
          icon={
            <Image
              source={require('../assets/icons/userIcon.png')}
              style={styles.inputIcon}
              resizeMode="cover"
            />
          }
        />
        <Input
          placeholder="Enter your email"
          onChangeText={(text: string) => (emailRef.current = text)}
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
            <Text style={styles.signUpButtonText}>Sign Up</Text>
          )}
        </TouchableOpacity>
        <Text style={[styles.continueText, { textAlign: 'center' }]}>
          Already have an account?{' '}
          <Text
            style={styles.loginText}
            onPress={() => navigation.navigate('LoginScreen')}
          >
            Login
          </Text>
        </Text>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

export default RegisterScreen;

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
