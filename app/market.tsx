import { COLORS } from "@/components/Themes";
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Checkbox from "expo-checkbox";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
const Market = () => {
    const [isChecked, setChecked] = useState(false);
    const route = useRouter();
    const depositePage = () => {
        route.push('/deposite')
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
                            <TouchableOpacity className="w-[50%] bg-white p-3 rounded-3xl">
                                <Text className="text-center font-bold text-xl">Trade</Text>
                            </TouchableOpacity>
                            <TouchableOpacity className="w-[50%]" onPress={depositePage}>
                                <Text className="text-white text-center">Deposite</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View className="mt-5 mb-3 flex-row justify-between">
                        <View></View>
                        <View className="flex-row gap-2">
                            <Text className="text-white font-Space">Balance</Text>
                            <Text className="text-[#642CDC] font-Space">82.07</Text>
                        </View>
                    </View>


                    {/* swap card start*/}
                    <View className="relative">

                        <View className="w-full border border-[#642CDC] bg-black p-4 rounded-xl">
                            <View className="flex-row justify-between items-center">
                                <Text className="text-white font-semibold text-lg">From</Text>
                                <View className="flex-row gap-3 items-center">
                                    <TouchableOpacity>
                                        <Text className="text-white p-2 bg-gray-500 rounded-md">Max</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity >
                                        <Text className="text-white bg-gray-500 p-2 rounded-md">Full</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                            <View className="flex-row items-center justify-between mt-3">
                                <View className="flex-row items-center gap-2">
                                    <View>
                                        <Image source={require('../assets/images/atom.png')} style={{ width: 45, height: 45 }} resizeMode="cover" />
                                    </View>
                                    <View>
                                        <View className="flex-row items-center">
                                            <Text className="text-white text-xl">ATOM </Text>
                                            <MaterialIcons name="keyboard-arrow-down" size={24} color="white" />
                                        </View>
                                        <Text className="text-gray-400">Cosmos Hub</Text>
                                    </View>
                                </View>
                                <View>
                                    <Text className="text-white text-xl  text-right">15 </Text>
                                    <Text className="text-gray-400 ">≈ $150.6</Text>
                                </View>
                            </View>
                        </View>

                        <View className="mt-8 w-full border border-[#642CDC] bg-black p-4 rounded-xl">
                            <Text className="text-white font-semibold text-lg">To</Text>
                            <View className="flex-row items-center justify-between mt-3">
                                <View className="flex-row items-center gap-2">
                                    <View>
                                        <Image source={require('../assets/images/usd.png')} style={{ width: 45, height: 45 }} resizeMode="cover" />
                                    </View>
                                    <View>
                                        <View className="flex-row items-center">
                                            <Text className="text-white text-xl">USDC </Text>
                                            <MaterialIcons name="keyboard-arrow-down" size={24} color="white" />
                                        </View>
                                        <Text className="text-gray-400">Axelar</Text>
                                    </View>
                                </View>
                                <Text className="text-white text-xl  text-right">≈ 150.6521</Text>
                            </View>
                        </View>

                        <View className="bg-[#642CDC] rotate-90 absolute p-3 rounded-full transform translate-x-[-50%] translate-y-[-50%] top-[50%] left-[50%]">
                            <AntDesign name="swap" size={24} color="white" />
                        </View>
                    </View>
                    {/* swap card end*/}

                    <View className="border border-gray-400 my-6 p-5 rounded-lg">
                        <View className="flex-row justify-between">
                            <Text className="text-gray-300 text-xl">Rate</Text>
                            <View>
                                <Text className="text-white">1 ATOM = 10.1 USDC</Text>
                                <Text className="text-gray-500 text-right">1 USDC = 0.1 ATOM</Text>
                            </View>
                        </View>
                        <View className="flex-row justify-between my-3">
                            <Text className="text-gray-300 text-xl">Swap fee</Text>
                            <View>
                                <Text className="text-white text-right">0%</Text>
                                <Text className="text-gray-500">~$0</Text>
                            </View>
                        </View>
                        <View className="flex-row justify-between">
                            <Text className="text-gray-300 text-xl">Slippage</Text>
                            <Text className="text-white">0.001%</Text>
                        </View>
                    </View>

                    <View className="flex-row gap-2 mb-3">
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

export default Market

const styles = StyleSheet.create({})