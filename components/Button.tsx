import { Pressable, StyleSheet, View, Text } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

type Props = {
  label: string;
  theme?: "primary";
}

export default function Button({ label, theme }: Props) {
  if (theme == "primary") {
    return (
      <View
        style={[
          styles.buttonContainer,
          { borderWidth: 3, borderColor: "#f8e113", borderRadius: 20, backgroundColor: '#fff' },
        ]}
      >
        <Pressable
          style={styles.button}
          onPress={() => alert(`${label} is pressed`)}
        >
          <FontAwesome name="picture-o" size={18} color="#25292e" style={styles.buttonIcon} />
          <Text style={styles.buttonLabel}>{label}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.buttonContainer}>
      <Pressable
        style={styles.button}
        onPress={() => alert(`${label} is pressed`)}
      >
        <Text style={styles.buttonLabel}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    width: 320,
    height: 68,
    marginHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    padding: 3,
  },
  button: {
    borderRadius: 8,
    marginHorizontal: 20,
    height: "100%",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  buttonLabel: {
    fontSize: 16,
    color: "#000",
  },
  buttonIcon: {
    paddingRight: 6
  }
});
