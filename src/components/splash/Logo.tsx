
import React from "react";
import CustomImage from "../CustomImage";
import {  screenHeight, screenWidth } from "../../utils/Scalling";
import { StyleSheet, View } from "react-native";

const LogoBox = () => {
  return (
   <View style={styles.logoBox}>

     <CustomImage
       uri="https://yourcdn.com/app-logo.png"
       fit="contain"
       width={screenWidth * 0.3}
       height={screenHeight * 0.3}
     />
   </View>
 
  );
};

export default LogoBox;
const styles = StyleSheet.create({
    logoBox: {
    width: screenWidth * 0.3,
    height: screenWidth * 0.3,
    backgroundColor: "#fff",
    borderRadius: 20,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
})


