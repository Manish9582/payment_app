import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { ColorValue, StyleSheet, Text } from "react-native";

type Structurs = {
  text: string;
  className?: any;
  colors: [ColorValue, ColorValue, ...ColorValue[]];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
};

const TextGradient = ({ text, className, colors, end, start }: Structurs) => {
  return (
    <MaskedView
      maskElement={
        <Text className={`${className} bg-transparent`}>
          {text}
        </Text>
      }
    >
      <LinearGradient
        colors={colors}
        start={start}
        end={end}
      >
        <Text className={`${className} opacity-0`}>{text}</Text>
      </LinearGradient>
    </MaskedView>
  );
};

export default TextGradient;

const styles = StyleSheet.create({
  text: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
