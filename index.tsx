import type { ComponentType } from "react";
import { AppRegistry } from "react-native";
import { Navigation } from "react-native-navigation";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "react-native-reanimated";

import { MAIN_BOTTOM_TABS_ID } from "@/components/bottom-nav";
import ClassicScreen from "@/screens/ClassicScreen";
import ExoticsScreen from "@/screens/ExoticsScreen";
import ModalScreen from "@/screens/ModalScreen";
import MuscleScreen from "@/screens/MuscleScreen";

const SCREEN_NAMES = {
  Classic: "pufdemo.ClassicScreen",
  Exotics: "pufdemo.ExoticsScreen",
  Muscle: "pufdemo.MuscleScreen",
  Modal: "pufdemo.ModalScreen",
} as const;

/** RNN mounts each screen in its own root – wrap with SafeAreaProvider so useSafeAreaInsets() works. */
function withSafeAreaProvider<P extends object>(
  Component: ComponentType<P>
) {
  return function Wrapper(props: P) {
    return (
      <SafeAreaProvider>
        <Component {...props} />
      </SafeAreaProvider>
    );
  };
}

function initRNN() {
  try {
    Navigation.registerComponent(SCREEN_NAMES.Classic, () =>
      withSafeAreaProvider(ClassicScreen)
    );
    Navigation.registerComponent(SCREEN_NAMES.Exotics, () =>
      withSafeAreaProvider(ExoticsScreen)
    );
    Navigation.registerComponent(SCREEN_NAMES.Muscle, () =>
      withSafeAreaProvider(MuscleScreen)
    );
    Navigation.registerComponent(SCREEN_NAMES.Modal, () =>
      withSafeAreaProvider(ModalScreen)
    );

    Navigation.events().registerAppLaunchedListener(() => {
      try {
        Navigation.setRoot({
          root: {
            bottomTabs: {
              id: MAIN_BOTTOM_TABS_ID,
              options: {
                bottomTabs: {
                  visible: false,
                },
              },
              children: [
                {
                  stack: {
                    id: "CLASSIC_TAB",
                    children: [
                      {
                        component: {
                          name: SCREEN_NAMES.Classic,
                          options: {
                            topBar: {
                              title: { text: "Classic" },
                              visible: true,
                            },
                          },
                        },
                      },
                    ],
                  },
                },
                {
                  stack: {
                    id: "EXOTICS_TAB",
                    children: [
                      {
                        component: {
                          name: SCREEN_NAMES.Exotics,
                          options: {
                            topBar: {
                              title: { text: "Exotics" },
                              visible: true,
                            },
                          },
                        },
                      },
                    ],
                  },
                },
                {
                  stack: {
                    id: "MUSCLE_TAB",
                    children: [
                      {
                        component: {
                          name: SCREEN_NAMES.Muscle,
                          options: {
                            topBar: {
                              title: { text: "Muscle" },
                              visible: true,
                            },
                          },
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        });
      } catch (e) {
        console.error("[RNN] setRoot failed:", e);
      }
    });
  } catch (e) {
    console.error("[RNN] init failed:", e);
  }
}

initRNN();

AppRegistry.registerComponent("main", () => () => null);
