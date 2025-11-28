import { enableScreens } from "react-native-screens";
enableScreens();

// Add type guards and set allowFontScaling to false globally
import { registerRootComponent } from "expo";
import { Text, TextInput } from "react-native";
import App from "./App";
if ((Text as any).defaultProps == null) {
  (Text as any).defaultProps = {};
}
(Text as any).defaultProps.allowFontScaling = false;

if ((TextInput as any).defaultProps == null) {
  (TextInput as any).defaultProps = {};
}
(TextInput as any).defaultProps.allowFontScaling = false;

// Register the main component
registerRootComponent(App);
