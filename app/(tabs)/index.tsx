import { Button, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle } from "react-native-svg";

export default function HomeScreen() {
  const width = useSharedValue(100);
  const translateX = useSharedValue<number>(0);

  // test 1
  const handlePress = () => {
    width.value = withSpring(width.value + 50);
  };
  const handleReset = () => {
    width.value = withSpring(100);
  };

  // test 2
  const anotherHandlePress = () => {
    translateX.value += -50;
  };
  const anotherHandleReset = () => {
    translateX.value += 50;
  };
  const animatedStyles = useAnimatedStyle(() => ({
    transform: [{ translateX: withSpring(translateX.value * 2) }],
  }));

  // test 3
  const AnimatedCircle = Animated.createAnimatedComponent(Circle);
  const r = useSharedValue<number>(20);
  const thirdHandlePress = () => {
    r.value += 10;
  };
  const animatedProps = useAnimatedProps(() => ({
    r: withTiming(r.value),
  }));

  return (
    <View style={styles.container}>
      <Animated.View
        style={{
          ...styles.box,
          width,
        }}
      />
      <Animated.View style={[styles.boxTwo, animatedStyles]} />
      <Svg style={styles.svg}>
        <AnimatedCircle
          cx="50%"
          cy="50%"
          fill="#b58df1"
          animatedProps={animatedProps}
        />
      </Svg>

      <Button onPress={thirdHandlePress} title="Another Press Me" />
      <Button onPress={anotherHandleReset} title="Reset" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    height: 100,
    backgroundColor: "#b58df1",
    borderRadius: 20,
    marginVertical: 10,
  },
  boxTwo: {
    width: 100,
    height: 100,
    backgroundColor: "#F54927",
    borderRadius: 20,
    marginVertical: 10,
  },
  svg: {
    height: 250,
    width: "100%",
  },
});
