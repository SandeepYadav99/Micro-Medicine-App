import { StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native";
import React, { FC } from "react";

import {
  Feather,
  FontAwesome6,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
  Octicons,
} from "@expo/vector-icons";
interface IconProps {
  color?: string;
  size: number;
  name: string | any;
  iconFamily: "Ionicons" | "MaterialIcons" | "MaterialCommunityIcons" | "FontAwesome6" | "Feather" | "Octicons";
  style?:StyleProp<TextStyle> ;
}
const CustomIcon: FC<IconProps> = ({ color, size, name, iconFamily, style }) => {
  return (
    <>
      {iconFamily === "Ionicons" && (
        <Ionicons name={name} size={size} color={color} style={style}/>
      )}
      {iconFamily === "MaterialIcons" && (
        <MaterialIcons name={name} size={size} color={color} style={style}/>
      )}
      {iconFamily === "MaterialCommunityIcons" && (
        <MaterialCommunityIcons name={name} size={size} color={color} style={style}/>
      )}
       {iconFamily === "FontAwesome6" && (
        <FontAwesome6 name={name} size={size} color={color} style={style}/>
      )}
         {iconFamily === "Feather" && (
        <Feather name={name} size={size} color={color} style={style}/>
      )}
          {iconFamily === "Octicons" && (
        <Octicons name={name} size={size} color={color} style={style}/>
      )}
    </>
  );
};

export default CustomIcon;

const styles = StyleSheet.create({});
