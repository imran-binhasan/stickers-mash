import { Text, View, StyleSheet } from "react-native";
import ImageViewer from "@/components/ImageViewer";
import  Button from "@/components/Button";

const PlaceholderImage = require("@/assets/background-image.png");

export default function Index() {
  return (
    <View style={styles.container}> //flex col by default
    <View style={styles.imageContainer}>
      <ImageViewer imageSource={PlaceholderImage}/>
    </View>
    <View style={styles.footerContainer}>
      <Button label="Choose a photo"/>
      <Button label="Use this photo"/>
    </View>
      //another btn
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#25292e",
    borderWidth:2
  },
  imageContainer: {
    flex: 1,
    borderWidth:2
  },
  footerContainer: {
     flex: 1/3,
    borderWidth:2
  }
});