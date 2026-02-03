import { StyleSheet, View } from "react-native";
// @ts-ignore
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

import { BOTTOM_NAV_TABS, BottomNav, switchTab } from "@/components/bottom-nav";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Fonts } from "@/constants/theme";

export function ExoticsContent() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <MaterialCommunityIcons
          name="car-sports"
          size={310}
          color="#808080"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={{ fontFamily: Fonts.rounded }}>
          Exotics
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.blurbContainer}>
        <ThemedText>
          Exotic cars are high-performance, often limited-production machines
          from brands like Ferrari, Lamborghini, and McLaren. Built for speed,
          cutting-edge engineering, and head-turning design, they represent the
          pinnacle of automotive ambition.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

export default function ExoticsScreen() {
  return (
    <View style={screenStyles.container}>
      <View style={screenStyles.content}>
        <ExoticsContent />
      </View>
      <BottomNav
        tabs={BOTTOM_NAV_TABS}
        selectedIndex={1}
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
});
