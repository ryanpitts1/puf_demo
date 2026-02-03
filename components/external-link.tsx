import {
  openBrowserAsync,
  WebBrowserPresentationStyle,
} from "expo-web-browser";
import { type ComponentProps } from "react";
import { Linking, Platform, Pressable } from "react-native";

type Props = ComponentProps<typeof Pressable> & { href: string };

export function ExternalLink({ href, children, ...rest }: Props) {
  const onPress = async () => {
    if (Platform.OS !== "web") {
      await openBrowserAsync(href, {
        presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
      });
    } else {
      await Linking.openURL(href);
    }
  };

  return (
    <Pressable {...rest} onPress={onPress}>
      {children}
    </Pressable>
  );
}
