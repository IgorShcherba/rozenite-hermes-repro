import { withOnBootNetworkActivityRecording } from "@rozenite/network-activity-plugin";
import { Stack } from "expo-router";

withOnBootNetworkActivityRecording();
export default function RootLayout() {
  return <Stack />;
}
