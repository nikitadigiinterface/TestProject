import React from 'react';
import {StatusBar, StyleSheet, useColorScheme, View} from 'react-native';
import {Provider as ReduxProvider} from 'react-redux';
import {NavigationContainer} from '@react-navigation/native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import store from './src/store';
import StackNavigation from './src/navigation/StackNavigation';
import ErrorBoundary from './src/components/ErrorBoundary';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={styles.container}>
        <StatusBar
          backgroundColor={'transparent'}
          translucent
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        />
        <ReduxProvider store={store}>
          <SafeAreaProvider>
            <NavigationContainer>
              <View style={styles.container}>
                <StackNavigation />
              </View>
            </NavigationContainer>
          </SafeAreaProvider>
        </ReduxProvider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
