


import React from "react";
import { StyleSheet, Text, View } from "react-native";
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import { Colors } from "../../utils/Colors";

const CustomOtpInput: React.FC<any> = ({
  value,
  setValue,
  cellCount = 6,
}) => {
  const ref = useBlurOnFulfill({ value, cellCount });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  return (
    <View
      style={[styles.container]}
    >
      <CodeField
        ref={ref}
        {...props}
        value={value}
        onChangeText={setValue}
        cellCount={cellCount}
        rootStyle={styles.codeFieldRoot}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        renderCell={({ index, symbol, isFocused }) => (
          <View
            key={index}
            style={[
              styles.cell,
              { borderBottomColor: Colors.light_gray },
              isFocused && { borderBottomColor: Colors.light_gray },
            ]}
            onLayout={getCellOnLayoutHandler(index)}
          >
            <Text style={styles.cellText}>
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default CustomOtpInput;
const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    marginBottom: 20,
  },
  codeFieldRoot: {
    marginTop: 20,
    width: "100%",
    alignSelf: "center",
  },
  cell: {
    width: 52,
    height: 39,
    borderBottomWidth: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  cellText: {
    fontSize: 28,
    textAlign: "center",
    fontWeight: 600,
    color: "#fff",
  },
});
