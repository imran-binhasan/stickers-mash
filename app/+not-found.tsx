import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function NotFound() {
    return (
        <>
        <Stack.Screen options={{ title: "404"}} />
        <View style={styles.container}>
            <Text style={styles.text}>404 - Page Not Found</Text>
            <Link style={styles.link} href="/">Go Home</Link>
        </View>
        </>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f7f7f7ff"
  },
  text: {
    fontSize: 20,
    color: "#000000ff",
    fontWeight: "semibold"
  },
    link: {
    fontSize: 20,
    textDecorationLine: "underline",
  }
});