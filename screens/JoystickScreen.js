import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, PanResponder, Animated, TouchableOpacity, ScrollView } from 'react-native';

export default function JoystickScreen() {
  const position = useRef(new Animated.ValueXY()).current;
  const [direction, setDirection] = useState('NEUTRAL');
  const [selectedRobot, setSelectedRobot] = useState(null);

  const robots = ['Robot A', 'Robot B', 'Robot C'];

  const getDirection = (x, y) => {
    if (Math.abs(x) < 20 && Math.abs(y) < 20) return 'NEUTRAL';
    if (Math.abs(x) > Math.abs(y)) {
      return x > 0 ? 'RIGHT' : 'LEFT';
    } else {
      return y > 0 ? 'DOWN' : 'UP';
    }
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gesture) => {
        const { dx, dy } = gesture;
        position.setValue({ x: dx, y: dy });
        const dir = getDirection(dx, dy);
        if (dir !== direction) setDirection(dir);
      },
      onPanResponderRelease: () => {
        Animated.spring(position, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
        setDirection('NEUTRAL');
      },
    })
  ).current;

  const colorMap = {
    UP: '#66ccff',
    DOWN: '#ff9966',
    LEFT: '#ff6666',
    RIGHT: '#66ff99',
    NEUTRAL: '#cccccc',
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Joystick Demo</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.robotSelector}>
        {robots.map((robot, idx) => (
          <TouchableOpacity
            key={idx}
            style={[
              styles.robotButton,
              selectedRobot === robot && styles.robotButtonSelected,
            ]}
            onPress={() => setSelectedRobot(robot)}
          >
            <Text style={styles.robotButtonText}>{robot}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.subtitle}>
        Controlando: {selectedRobot ? selectedRobot : 'Ninguno'}
      </Text>
      <Text style={styles.subtitle}>Dirección: {direction}</Text>

      <View style={styles.joystickContainer}>
        <Animated.View
          {...panResponder.panHandlers}
          style={[
            styles.stick,
            {
              transform: position.getTranslateTransform(),
              backgroundColor: colorMap[direction],
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', paddingTop: 50 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  subtitle: { fontSize: 18, marginVertical: 10 },
  joystickContainer: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#f2f2f2',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#999',
    marginTop: 30,
  },
  stick: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#cccccc' },
  robotSelector: { flexDirection: 'row', marginBottom: 15 },
  robotButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: '#eee',
    borderRadius: 10,
    marginHorizontal: 5,
  },
  robotButtonSelected: { backgroundColor: '#0066cc' },
  robotButtonText: { color: '#000', fontWeight: 'bold' },
});
