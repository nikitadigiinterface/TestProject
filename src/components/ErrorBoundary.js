import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {COLORS} from '../config/constants';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <View style={styles.errorBox}>
            <Text style={styles.title}>Something went wrong</Text>
            <Text style={styles.message}>
              {this.state.error?.message || 'An unexpected error occurred'}
            </Text>
            <TouchableOpacity style={styles.button} onPress={this.handleRetry}>
              <Text style={styles.buttonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: COLORS.LIGHT_GRAY,
  },
  errorBox: {
    backgroundColor: COLORS.WHITE,
    padding: 40,
    borderRadius: 8,
    alignItems: 'center',
    maxWidth: 500,
  },
  title: {
    color: COLORS.DANGER,
    marginBottom: 16,
    fontSize: 24,
    fontWeight: 'bold',
  },
  message: {
    color: COLORS.DARK_GRAY,
    marginBottom: 24,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    backgroundColor: COLORS.PRIMARY,
    padding: 12,
    paddingHorizontal: 24,
    borderRadius: 4,
  },
  buttonText: {
    color: COLORS.WHITE,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ErrorBoundary;

