import React from 'react';
import AppNavigation from './src/navigation/AppNavigation';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { persistor, store } from './src/redux/store/store';
import { PersistGate } from 'redux-persist/integration/react';

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <StatusBar barStyle={'dark-content'} translucent />
        <AppNavigation />
      </PersistGate>
    </Provider>
  );
};

export default App;
