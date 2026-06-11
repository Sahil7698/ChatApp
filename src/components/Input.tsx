import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import React, { useState } from 'react';

export interface InputProps extends TextInputProps {
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  inputRef?: React.RefObject<Text>;
}

const Input = (props: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  return (
    <View
      style={[
        styles.container,
        props.containerStyle && props.containerStyle,
        isFocused && styles.primaryBorder,
      ]}
    >
      {props.icon && props.icon}
      <TextInput
        {...props}
        style={[styles.input, props.inputStyle]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholderTextColor={props.placeholderTextColor || '#999'}
      />
    </View>
  );
};

export default Input;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderWidth: 1,
    borderColor: '#F5F5F5',
    borderRadius: 30,
    paddingHorizontal: 12,
    borderCurve: 'continuous',
    gap: 8,
    backgroundColor: '#F5F5F5',
    marginVertical: 8,
  },
  primaryBorder: {
    borderColor: '#FFB399',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
});
