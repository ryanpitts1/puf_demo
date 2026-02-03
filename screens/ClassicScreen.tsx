import { Pressable, StyleSheet, View } from "react-native";
import { Navigation } from "react-native-navigation";
// @ts-ignore
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

import { BOTTOM_NAV_TABS, BottomNav, switchTab } from "@/components/bottom-nav";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export function ClassicContent({
  onOpenModal,
}: {
  onOpenModal?: () => void;
} = {}) {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <MaterialCommunityIcons
          name="car-convertible"
          size={310}
          color="#808080"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Classic Cars</ThemedText>
      </ThemedView>
      <ThemedView style={styles.blurbContainer}>
        <ThemedText>
          Classic cars are vintage automobiles typically 20 years or older,
          prized for their design, craftsmanship, and nostalgia. From the Ford
          Model T to the Chevrolet Bel Air, they represent a golden age of
          automotive history.
        </ThemedText>
      </ThemedView>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => onOpenModal?.()}
      >
        <ThemedText style={styles.buttonLabel}>Open modal</ThemedText>
      </Pressable>
    </ParallaxScrollView>
  );
}

export default function ClassicScreen({
  componentId,
}: {
  componentId: string;
}) {
  const showModal = () => {
    Navigation.showModal({
      stack: {
        children: [
          {
            component: {
              name: "pufdemo.ModalScreen",
            },
          },
        ],
      },
    });
  };
  return (
    <View style={screenStyles.container}>
      <View style={screenStyles.content}>
        <ClassicContent onOpenModal={showModal} />
      </View>
      <BottomNav
        tabs={BOTTOM_NAV_TABS}
        selectedIndex={0}
        onSelect={switchTab}
      />
    </View>
  );
}

const screenStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#151718" },
  content: { flex: 1 },
});

const styles = StyleSheet.create({
  headerImage: {
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    marginBottom: 12,
  },
  blurbContainer: {
    marginBottom: 24,
  },
  button: {
    alignSelf: "flex-start",
    backgroundColor: "#0a7ea4",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonLabel: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
