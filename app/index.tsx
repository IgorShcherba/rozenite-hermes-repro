import { useNetworkActivityDevTools } from "@rozenite/network-activity-plugin";
import { useEffect } from "react";
import { Text, View } from "react-native";

export default function Index() {
  useNetworkActivityDevTools();

  useEffect(() => {
    fetch("https://httpbin.org/get").catch(() => {});
  }, []);

  return (
    <View>
      <Text>Rozenite Hermes repro</Text>
    </View>
  );
}
