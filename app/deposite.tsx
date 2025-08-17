import { COLORS } from "@/components/Themes";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Checkbox from "expo-checkbox";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";


const Deposite = () => {
  const [isChecked, setChecked] = useState(false);
  const route = useRouter();
  const OpenMarketCsreen = () => {
    route.push('/market')
  }
  return (
    <SafeAreaView className="flex-1">
      <LinearGradient
        colors={[COLORS.primaryBackground, COLORS.gradientEnd]}
        start={{ x: 0.2, y: 0.7 }}
        end={{ x: 0.3, y: 0.2 }}
        className="h-full">

        <View className="mt-20 clear-start px-8">

          <View className="w-[90%] border border-gray-400 mx-auto rounded-3xl">
            <View className="w-full flex-row items-center">
              <TouchableOpacity className="w-[50%]" onPress={OpenMarketCsreen}>
                <Text className="text-white text-center">Trade</Text>
              </TouchableOpacity>

              <TouchableOpacity className="w-[50%] bg-white p-3 rounded-3xl">
                <Text className="text-center font-bold text-xl">Deposite</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View className="w-full flex-row gap-4 mt-8">
            <View className="w-[40%]">
              <Text className="text-white font-semibold text-xl">Currency</Text>
              <View className="border border-gray-400 flex-row items-center justify-between mt-2 p-3 rounded-lg">
                <Text className="text-white">BTC</Text>
                <MaterialIcons name="keyboard-arrow-down" size={24} color="white" />
              </View>
            </View>
            <View className="w-[55%]">
              <Text className="text-white font-semibold text-xl">Ammount</Text>
              <View className="border border-gray-400 flex-row items-center justify-between mt-2 p-4 rounded-lg">
                <Text className="text-white">0.15</Text>
                <Text className="text-white">BTC</Text>
              </View>
            </View>
          </View>

          <View className="my-10">
            <View className="flex-row justify-between">
              <Text className="text-gray-300 text-xl">Ammount</Text>
              <Text className="text-white">0.15 BTC</Text>
            </View>
            <View className="flex-row justify-between my-3">
              <Text className="text-gray-300 text-xl">Rate</Text>
              <View>
                <Text className="text-white text-right">1 BTC = $21,726</Text>
                <Text className="text-gray-500">1 USD = $0.000217 BTC</Text>
              </View>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-gray-300 text-xl my-1">Deposit fee</Text>
              <Text className="text-white">0%</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-gray-300 text-xl">Total payment</Text>
              <Text className="text-white">$3,185.62</Text>
            </View>
          </View>

          <View className="w-full">
            <Text className="text-white font-semibold text-2xl mb-2">Payment method</Text>
            <View className="border border-gray-400 flex-row items-center justify-between mt-2 p-2 rounded-lg">
              <Image source={require('../assets/images/mastercard.png')} style={{ width: 45, height: 45 }} resizeMode="contain" />
              <TouchableOpacity className="border border-gray-500 w-[20px] h-[20px] rounded-full" />
            </View>
            <View className="border border-gray-400 flex-row items-center justify-between mt-2 p-2 rounded-lg">
              <Image source={require('../assets/images/paypal.png')} style={{ width: 45, height: 45 }} resizeMode="contain" />
              <TouchableOpacity className="border border-gray-500 w-[20px] h-[20px] rounded-full" />
            </View>
          </View>

          <View className="flex-row gap-2 mt-5 mb-4">
            <Checkbox
              value={isChecked}
              onValueChange={setChecked}
              color={isChecked ? "#4630EB" : undefined}
            />
            <Text className="text-white">
              I agree with Interchain <Text className="text-[#642CDC]">Terms & Agreement</Text> services.
            </Text>
          </View>

          <TouchableOpacity className="bg-[#642CDC] rounded-lg">
            <Text className="text-center text-white text-xl p-3">Buy</Text>
          </TouchableOpacity>
        </View>


      </LinearGradient>
    </SafeAreaView>
  )
}

export default Deposite

const styles = StyleSheet.create({})