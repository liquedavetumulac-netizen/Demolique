import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

function CalcButton({ label, onPress, type }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        type === 'operator' && styles.operatorButton,
        type === 'equal' && styles.equalButton,
        type === 'clear' && styles.clearButton,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.buttonText, type === 'operator' && styles.operatorText, type === 'equal' && styles.equalText, type === 'clear' && styles.clearText]}>
        {label}
      </Text>
    </Pressable>
  );
}

export default function CalculatorScreen() {
  const [display, setDisplay] = useState('0');
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [newNumber, setNewNumber] = useState(false);

  const buttons = [
    { label: 'C', type: 'clear' }, { label: '⌫', type: 'clear' }, { label: '%', type: 'operator' }, { label: '÷', type: 'operator' },
    { label: '7' }, { label: '8' }, { label: '9' }, { label: '×', type: 'operator' },
    { label: '4' }, { label: '5' }, { label: '6' }, { label: '-', type: 'operator' },
    { label: '1' }, { label: '2' }, { label: '3' }, { label: '+', type: 'operator' },
    { label: '0', wide: true }, { label: '.' }, { label: '=', type: 'equal', wide: true },
  ];

  const handlePress = (label) => {
    if (label === 'C') {
      setDisplay('0'); setFirstNumber(null); setOperator(null); setNewNumber(false); return;
    }
    if (label === '⌫') {
      if (!newNumber) setDisplay((prev) => prev.length > 1 && prev !== 'Error' ? prev.slice(0, -1) : '0');
      return;
    }
    if (label === '%') { setDisplay(String(parseFloat(display) / 100)); setNewNumber(true); return; }
    if (['+', '-', '×', '÷'].includes(label)) { setFirstNumber(parseFloat(display)); setOperator(label); setNewNumber(true); return; }
    if (label === '=') {
      if (firstNumber === null || operator === null) return;
      const secondNumber = parseFloat(display); let result;
      switch (operator) {
        case '+': result = firstNumber + secondNumber; break;
        case '-': result = firstNumber - secondNumber; break;
        case '×': result = firstNumber * secondNumber; break;
        case '÷': result = secondNumber !== 0 ? firstNumber / secondNumber : 'Error'; break;
        default: return;
      }
      if (result !== 'Error') result = Number(result.toPrecision(12));
      setDisplay(String(result)); setFirstNumber(null); setOperator(null); setNewNumber(true); return;
    }
    if (label === '.') {
      if (newNumber) { setDisplay('0.'); setNewNumber(false); }
      else if (!display.includes('.')) setDisplay(display + '.');
      return;
    }
    if (newNumber || display === '0' || display === 'Error') { setDisplay(label); setNewNumber(false); }
    else setDisplay(display + label);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simple Calculator</Text>
      <View style={styles.display}><Text style={styles.displayText} numberOfLines={1}>{display}</Text></View>
      <View style={styles.buttonContainer}>
        {buttons.map((button, index) => (
          <View key={index} style={[styles.buttonWrapper, button.wide && styles.wideWrapper]}>
            <CalcButton label={button.label} type={button.type} onPress={() => handlePress(button.label)} />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9', justifyContent: 'center', padding: 20 },
  title: { fontSize: 27, fontWeight: 'bold', color: '#2563EB', textAlign: 'center', marginBottom: 22 },
  display: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24, marginBottom: 20, elevation: 3 },
  displayText: { fontSize: 40, fontWeight: 'bold', color: '#1E293B', textAlign: 'right' },
  buttonContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  buttonWrapper: { width: '23%', height: 72, marginBottom: 10 },
  wideWrapper: { width: '48%' },
  button: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 18, justifyContent: 'center', alignItems: 'center', elevation: 2 },
  operatorButton: { backgroundColor: '#DBEAFE' },
  equalButton: { backgroundColor: '#2563EB' },
  clearButton: { backgroundColor: '#E2E8F0' },
  buttonText: { fontSize: 24, fontWeight: 'bold', color: '#334155' },
  operatorText: { color: '#2563EB' },
  equalText: { color: '#FFFFFF' },
  clearText: { color: '#475569' },
  pressed: { opacity: 0.65, transform: [{ scale: 0.96 }] },
});
