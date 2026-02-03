import { Pressable, StyleSheet, View } from "react-native";
import { Navigation } from "react-native-navigation";
import { useSafeAreaInsets } from "react-native-safe-area-context";
// @ts-ignore
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

import { ThemedText } from "@/components/themed-text";

/** RNN bottom tabs layout id – use when switching tabs via mergeOptions. */
export const MAIN_BOTTOM_TABS_ID = "MAIN_BOTTOM_TABS";

export const BOTTOM_NAV_TABS: TabItem[] = [
  { key: "classic", label: "Classic", iconName: "car-convertible" },
  { key: "exotics", label: "Exotics", iconName: "car-sports" },
  { key: "muscle", label: "Muscle", iconName: "car-side" },
];

/** Switch the main bottom tabs by index (0 = Classic, 1 = Exotics, 2 = Muscle). */
export function switchTab(index: number) {
  Navigation.mergeOptions(MAIN_BOTTOM_TABS_ID, {
    bottomTabs: { currentTabIndex: index },
  });
}

const BAR_BG = "#1C1C1E";
const ICON_SIZE = 20;
const ICON_COLOR_ACTIVE = "#EBEBEB";
const ICON_COLOR_INACTIVE = "#8E8E93";
const TEXT_COLOR_ACTIVE = "#EBEBEB";
const TEXT_COLOR_INACTIVE = "#8E8E93";

export type TabItem = {
  key: string;
  label: string;
  iconName: string;
};

type BottomNavProps = {
  tabs: TabItem[];
  selectedIndex: number;
  onSelect: (index: number) => void;
};

export function BottomNav({ tabs, selectedIndex, onSelect }: BottomNavProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom - 16 }]}>
      {tabs.map((tab, index) => {
        const isSelected = index === selectedIndex;
        const iconColor = isSelected ? ICON_COLOR_ACTIVE : ICON_COLOR_INACTIVE;
        const textColor = isSelected ? TEXT_COLOR_ACTIVE : TEXT_COLOR_INACTIVE;

        return (
          <Pressable
            key={tab.key}
            style={({ pressed }) => [styles.tab, pressed && styles.tabPressed]}
            onPress={() => onSelect(index)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={tab.label}
          >
            <MaterialCommunityIcons
              name={tab.iconName}
              size={ICON_SIZE}
              color={iconColor}
            />
            <ThemedText
              style={[styles.label, { color: textColor }]}
              numberOfLines={1}
            >
              {tab.label}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: BAR_BG,
    paddingTop: 4,
    paddingHorizontal: 6,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    paddingVertical: 2,
  },
  tabPressed: {
    opacity: 0.7,
  },
  label: {
    fontSize: 9,
  },
});
