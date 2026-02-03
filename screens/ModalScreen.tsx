import { Pressable, StyleSheet } from "react-native";
import { Navigation } from "react-native-navigation";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function ModalScreen({ componentId }: { componentId: string }) {
  const dismiss = () => {
    Navigation.dismissModal(componentId);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">This is a modal</ThemedText>
      <Pressable onPress={dismiss} style={styles.link}>
        <ThemedText type="link">Dismiss modal</ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
