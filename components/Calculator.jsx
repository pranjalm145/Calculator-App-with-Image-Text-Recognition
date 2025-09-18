import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState, useEffect } from 'react';
import Button from './Button';
import { useRoute } from '@react-navigation/native';

const Calculator = ({ navigation }) => {
  const route = useRoute();
  const [expression, setExpression] = useState('0');

  useEffect(() => {
    if (route.params?.ocrText) {
      setExpression(route.params.ocrText.replace(/\s+/g, ""));
    }
  }, [route.params?.ocrText]);

  const handleInput = (value) => {
    if (expression === '0') {
      setExpression(value);
    } else {
      setExpression(expression + value);
    }
  };

  const handleCalculation = () => {
    try {
      const result = eval(expression);
      setExpression(result.toString());
    } catch (e) {
      setExpression("Error");
    }
  };

  const handleClear = () => {
    setExpression('0');
  };

  const handleDelete = () => {
    if (expression.length === 1) setExpression('0');
    else setExpression(expression.slice(0, -1));
  };

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={{ fontSize: 50, fontWeight: '300', color: 'white' }}>
          {expression}
        </Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Camera")}>
          <Text>Cam</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.keypad}>
        <Button title="C" type="top" onPress={handleClear} />
        <Button title="Del" type="top" onPress={handleDelete} />
        <Button title="%" type="top" onPress={() => handleInput('%')} />
        <Button title="/" type="right" onPress={() => handleInput('/')} />
        <Button title="7" type="number" onPress={() => handleInput('7')} />
        <Button title="8" type="number" onPress={() => handleInput('8')} />
        <Button title="9" type="number" onPress={() => handleInput('9')} />
        <Button title="X" type="right" onPress={() => handleInput('*')} />
        <Button title="6" type="number" onPress={() => handleInput('6')} />
        <Button title="5" type="number" onPress={() => handleInput('5')} />
        <Button title="4" type="number" onPress={() => handleInput('4')} />
        <Button title="-" type="right" onPress={() => handleInput('-')} />
        <Button title="1" type="number" onPress={() => handleInput('1')} />
        <Button title="2" type="number" onPress={() => handleInput('2')} />
        <Button title="3" type="number" onPress={() => handleInput('3')} />
        <Button title="+" type="right" onPress={() => handleInput('+')} />
        <Button title="0" type="number" onPress={() => handleInput('0')} />
        <Button title="00" type="number" onPress={() => handleInput('00')} />
        <Button title="." type="number" onPress={() => handleInput('.')} />
        <Button title="=" type="right" onPress={handleCalculation} />
      </View>
    </View>
  );
};

export default Calculator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  display: {
    flex: 1,
    backgroundColor: '#000000ff',
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  keypad: {
    flex: 2,
    backgroundColor: '#000000ff',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 15,
    padding: 10,
  },
  btn: {
    position: 'absolute',
    left: 10,
    top: 80,
    padding: 20,
    backgroundColor: '#f0713eff',
    borderRadius: 50,
  }
});
