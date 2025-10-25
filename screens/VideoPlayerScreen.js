import React, { useRef, useState } from "react";
import { View, Button, StyleSheet, Text } from "react-native";
import { Video, ResizeMode } from "expo-av";

export default function VideoPlayerScreen() {
  const videoRef = useRef(null);
  const [status, setStatus] = useState({});
  const [isMuted, setIsMuted] = useState(false);

  const skipTime = async (seconds) => {
    if (status.positionMillis != null && videoRef.current) {
      await videoRef.current.setPositionAsync(
        Math.max(status.positionMillis + seconds * 1000, 0)
      );
    }
  };

  const toggleMute = async () => {
    setIsMuted(!isMuted);
    await videoRef.current.setIsMutedAsync(!isMuted);
  };

  return (
    <View style={styles.container}>
      <Video
        ref={videoRef}
        style={styles.video}
        source={{ uri: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" }}
        resizeMode={ResizeMode.CONTAIN}
        isLooping
        onPlaybackStatusUpdate={(s) => setStatus(() => s)}
      />
      <View style={styles.controls}>
        <Button
          title={status.isPlaying ? "⏸ Pause" : "▶️ Play"}
          onPress={() =>
            status.isPlaying
              ? videoRef.current.pauseAsync()
              : videoRef.current.playAsync()
          }
        />
        <Button title="⏪ 10s" onPress={() => skipTime(-10)} />
        <Button title="⏩ 10s" onPress={() => skipTime(10)} />
        <Button title={isMuted ? "🔊 Unmute" : "🔇 Mute"} onPress={toggleMute} />
        <Button
          title="⛶ Fullscreen"
          onPress={() => videoRef.current.presentFullscreenPlayer()}
        />
      </View>
      <Text style={styles.timeText}>
        {status.positionMillis
          ? `${(status.positionMillis / 1000).toFixed(0)}s / ${
              (status.durationMillis / 1000).toFixed(0)
            }s`
          : "Loading..."}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", alignItems: "center" },
  video: {
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: "#222",
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginVertical: 10,
    flexWrap: "wrap",
  },
  timeText: { color: "#fff", marginTop: 5 },
});
