import { Link } from "expo-router";
import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello World !</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#38363fcc"
  },
  text: {
    fontSize: 20,
    color: "#f2f2f2",
    fontWeight: "semibold"
  },
  link: {
    fontSize: 20,
    textDecorationLine: "underline",
  }
});