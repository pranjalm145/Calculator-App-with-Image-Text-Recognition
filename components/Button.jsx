import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import React from 'react';

const Button = ({ title, type, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor:
            type === 'top' ? '#737373ff' : type === 'right' ? '#f0713eff' : '#2d2d2dff',
        },
      ]}
      onPress={onPress}
    >
      <Text style={{ fontSize: 34, color: type === 'number' ? 'white' : 'white' }}>{title}</Text>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  button: {
    height: 75,
    width: 75,
    marginTop: 20,
    borderRadius: 50,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#944feeff',
  },
});
