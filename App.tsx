import React from 'react';
import AppNavigation from './src/navigation/AppNavigation';
import { StatusBar } from 'react-native';

const App = () => {
  return (
    <>
      <StatusBar barStyle={'dark-content'} translucent/>
      <AppNavigation />
    </>
  );
};

export default App;
