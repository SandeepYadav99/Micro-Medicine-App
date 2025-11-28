import {
  Platform,
  StyleSheet,
  Text,
  TextStyle,
  View,
  TextProps,
} from "react-native";
import React, { FC, ReactNode } from "react";
import { RFValue } from "react-native-responsive-fontsize";
import { Colors } from "../../utils/Colors";

type Variant = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "h7" | "h8";
type PlatfromType = "android" | "ios";

interface CustomTextProps extends TextProps {
  variant?: Variant;
  fontFamily?: "Regular" | "Bold";

  fontSize?: number;
  color?: string;
  style?: TextStyle | TextStyle[];
  children?: ReactNode;
  numberOfLines?: number;
}

const fontSizeMap: Record<Variant, Record<PlatfromType, number>> = {
  h1: { android: 28, ios: 26 },
  h2: { android: 24, ios: 22 },
  h3: { android: 22, ios: 20 },
  h4: { android: 20, ios: 18 },
  h5: { android: 18, ios: 16 },
  h6: { android: 16, ios: 14 },
  h7: { android: 14, ios: 12 },
  h8: { android: 12, ios: 9 },
};

const Typography: FC<CustomTextProps> = ({
  variant,
  fontFamily = "Okra-Regular",
  fontSize,
  style,
  color,
  children,
  numberOfLines,
  ...props
}) => {
  const platform = Platform.OS as PlatfromType;
  const defaultSize =
    variant && fontSizeMap[variant] ? fontSizeMap[variant][platform] : 12;

  const computedFontSize = RFValue(fontSize || defaultSize);

  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        styles.text,
        { color: color || Colors.cardLight, fontSize: computedFontSize },
        { fontFamily },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

export default Typography;

const styles = StyleSheet.create({
  text: {
    textAlign: "left",
  },
});
