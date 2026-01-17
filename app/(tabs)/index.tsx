import { Text, View, StyleSheet } from "react-native";
import { Image } from "expo-image";
import ImageViewer from "@/components/ImageViewer";
const PlaceholderImage = require("@/assets/background-image.png");

export default function Index() {
  return (
    <View style={styles.container}> //flex col by default
    <View style={styles.imageContainer}>
      <ImageViewer imageSource={PlaceholderImage}/>
    </View>
      //one btn
      //another btn
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#25292e"
  },
  imageContainer: {
    flex: 1,
  }
});