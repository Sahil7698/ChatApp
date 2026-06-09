import {
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../types/RootStackProps';

const RegisterScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  return (
    <ImageBackground
      source={require('../assets/images/chatBg.jpg')}
      style={styles.background}
    >
      <View style={styles.headerStyle}>
        <TouchableOpacity onPress={() => navigation.goBack()} >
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
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    paddingVertical: 30,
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
});
