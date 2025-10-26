import React from "react";
import { View, Button, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";
import * as Notifications from "expo-notifications";

export default function WebViewScreen({ navigation }) {
  const sendNotification = async (message, navigateTo) => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "📢 Notification",
        body: message,
        data: { navigateTo },
      },
      trigger: { seconds: 3 },
    });
  };

  const onLoadEnd = () => sendNotification("✅ WebView finished loading!", null);

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: "https://expo.dev" }}
        style={{ flex: 1 }}
        onLoadEnd={onLoadEnd}
      />
      <View style={styles.buttons}>
        <Button
          title="Send Notification 1"
          onPress={() => sendNotification("Hello from Button 1!", null)}
        />
        <Button
          title="Send Video Notification"
          onPress={() =>
            sendNotification("🎬 Tap this to open Video Player!", "VideoPlayer")
          }
        />
       
      </View>
      <View style={styles.button2}>
      <Button
          title="Go to Video Player"
          onPress={() => navigation.navigate("VideoPlayer")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 20,
    flexWrap: "wrap",
  },
  button2: {
    justifyContent: "space-around",
    marginBottom:20,
    paddingHorizontal:20
  },
});
