import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../types/RootStackProps';

const WelcomeScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  return (
    <ImageBackground
      source={require('../assets/images/chatBg.jpg')}
      style={styles.background}
    >
      <Text style={styles.welcomeTextStyle}>WelcomeScreen</Text>
      <Image
        source={require('../assets/images/welcomeScreenChat.png')}
        style={styles.chatImageStyle}
        resizeMode="cover"
      />
      <Text style={styles.descriptionTextStyle}>Stay Connected</Text>
      <Text style={styles.descriptionTextStyle}>Chat with your friends</Text>
      <Text style={styles.descriptionTextStyle}>anytime, anywhere!</Text>
      <TouchableOpacity
        onPress={() => navigation.navigate('RegisterScreen')}
        style={styles.buttonStyle}
      >
        <Text style={styles.buttonTextStyle}>Get Started</Text>
      </TouchableOpacity>
    </ImageBackground>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    paddingVertical: 30,
  },
  welcomeTextStyle: {
    color: 'white',
    textAlign: 'center',
    fontSize: 26,
    fontWeight: 'bold',
  },
  chatImageStyle: {
    height: 400,
    width: 400,
    alignSelf: 'center',
    marginVertical: 40,
  },
  descriptionTextStyle: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
    paddingLeft: 20,
  },
  buttonTextStyle: {
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
  },
  buttonStyle: {
    alignSelf: 'center',
    backgroundColor: 'white',
    paddingVertical: 10,
    borderRadius: 25,
    width: '88%',
    alignItems: 'center',
    position: 'absolute',
    bottom: 40,
  },
});
