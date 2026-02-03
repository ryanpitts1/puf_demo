import { StyleSheet, View } from "react-native";
// @ts-ignore
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

import { BOTTOM_NAV_TABS, BottomNav, switchTab } from "@/components/bottom-nav";
import { ExternalLink } from "@/components/external-link";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Fonts } from "@/constants/theme";

export function MuscleContent() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <MaterialCommunityIcons
          name="car-side"
          size={310}
          color="#808080"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={{ fontFamily: Fonts.rounded }}>
          Muscle
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.blurbContainer}>
        <ThemedText>
          Muscle cars are American-born performance coupes built around big V8
          engines and straight-line speed. From the Ford Mustang and Chevrolet
          Camaro to the Dodge Charger and Plymouth Barracuda, they defined an era
          of affordable, tire-shredding power.
        </ThemedText>
      </ThemedView>
      <ExternalLink href="https://www.google.com/search?q=muscle+cars">
        <ThemedText type="link">Search muscle cars on Google</ThemedText>
      </ExternalLink>
    </ParallaxScrollView>
  );
}

export default function MuscleScreen() {
  return (
    <View style={screenStyles.container}>
      <View style={screenStyles.content}>
        <MuscleContent />
      </View>
      <BottomNav
        tabs={BOTTOM_NAV_TABS}
        selectedIndex={2}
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
