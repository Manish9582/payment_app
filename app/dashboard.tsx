import { COLORS } from "@/components/Themes";
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from "expo-linear-gradient";
import React from 'react';
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const DashBoard = () => {
    return (
        <SafeAreaView className="flex-1">
            <LinearGradient
                colors={[COLORS.primaryBackground, COLORS.gradientEnd]}
                start={{ x: 0.2, y: 0.7 }}
                end={{ x: 0.3, y: 0.2 }}
                className="flex-1"
            >
                <View className="flex-row items-center justify-between px-2 py-4 w-full">
                    <Image
                        source={{
                            uri: 'https://i.pinimg.com/236x/e1/1b/65/e11b651d9052ca1795888214ab1984a3.jpg'
                        }}
                        style={{ width: 40, height: 40, borderRadius: 20 }}
                        resizeMode="cover"
                    />
                    <View>
                        <Text className='text-2xl font-bold text-white font-Luxurious'>Cosmos</Text>
                    </View>

                    <View>
                        <Feather name="search" size={24} color="white" />
                    </View>
                </View>
                <ScrollView showsVerticalScrollIndicator={false}>

                    <View className="px-4 ">
                        <Image source={require('../assets/images/dashboard.png')} className="w-full h-[150px] bg-white rounded-lg" resizeMode="contain" />
                    </View>

                    <View className="px-4">

                        <View className="my-6 border border-white p-4 rounded-lg bg-[rgba(0,0,0,0.3)]">
                            <View className="flex-row items-center justify-between">
                                <View>
                                    <Text className="text-[18px] text-white font-semibold">Send money</Text>
                                    <Text className="text-gray-200">From Your Bank A/C or Wallet</Text>
                                </View>
                                <View className="flex-row items-center justify-between">
                                    <Text className="text-gray-200 text-[16px]">Recent</Text>
                                    <MaterialIcons name="arrow-forward-ios" size={16} color="gray" />
                                </View>
                            </View>

                            <View className="flex-row justify-between mt-6">
                                <View>
                                    <AntDesign name="scan1" size={24} color="white" className="text-center" />
                                    <Text className="text-white">Sacn & Pay</Text>
                                </View>
                                <View>
                                    <FontAwesome6 name="contact-book" size={24} color="white" className="text-center" />
                                    <Text className="text-white">To Contact</Text>
                                </View>
                                <View>
                                    <FontAwesome6 name="user-large" size={24} color="white" className="text-center" />
                                    <Text className="text-white">To Self</Text>
                                </View>
                                <View>
                                    <MaterialCommunityIcons name="bank" size={24} color="white" className="text-center" />
                                    <Text className="text-white">To Account</Text>
                                </View>
                            </View>
                        </View>

                        <View className="my-6 border border-white p-4 rounded-lg  bg-[rgba(0,0,0,0.3)]">
                            <View>
                                <Text className="text-[18px] text-white font-semibold">My Payment</Text>
                            </View>

                            <View className="flex-row justify-between mt-6">
                                <View>
                                    <MaterialCommunityIcons name="notebook" size={24} color="white" className="text-center" />
                                    <Text className="text-gray-300">Passbook</Text>
                                </View>
                                <View>
                                    <Entypo name="wallet" size={24} color="white" className="text-center" />
                                    <Text className="text-white">Wallet</Text>
                                </View>
                                <View>
                                    <MaterialCommunityIcons name="bank" size={24} color="white" className="text-center" />
                                    <Text className="text-white">Payment Bank</Text>
                                </View>
                                <View>
                                    <FontAwesome5 name="layer-group" size={24} color="white" className="text-center" />
                                    <Text className="text-white">All Services</Text>
                                </View>
                            </View>
                        </View>

                        <View className="my-6 border border-white p-4 rounded-lg">
                            <View className="flex-row items-center justify-between">
                                <View>
                                    <Text className="text-[18px] text-white font-semibold">Recharge & Bill Payments</Text>
                                </View>
                                <View className="flex-row items-center justify-between">
                                    <Text className="text-gray-200 text-[16px]">Recent</Text>
                                    <MaterialIcons name="arrow-forward-ios" size={16} color="gray" />
                                </View>
                            </View>

                            <View className="flex-row pt-4 flex-wrap gap-4 justify-between">
                                <View className="w-[20%]">
                                    <FontAwesome5 name="mobile-alt" size={24} color="white" className='text-center' />
                                    <Text className="text-white text-center">Mobile Recharge</Text>
                                </View>
                                <View className="w-[20%]">
                                    <FontAwesome name="credit-card-alt" size={24} color="white" className='text-center' />
                                    <Text className="text-white text-center">Cradit Card Bill</Text>
                                </View>
                                <View className="w-[23%]">
                                    <MaterialIcons name="electric-bolt" size={24} color="white" className='text-center' />
                                    <Text className="text-white text-center">Electricity Bill</Text>
                                </View>
                                <View className="w-[20%]">
                                    <MaterialCommunityIcons name="home-roof" size={24} color="white" className='text-center' />
                                    <Text className="text-white text-center">Rent on Cradit Card</Text>
                                </View>
                                <View className="w-[20%]">
                                    <FontAwesome name="tv" size={24} color="white" className='text-center' />
                                    <Text className="text-white text-center">DTH Recharge</Text>
                                </View>
                                <View className="w-[20%]">
                                    <MaterialCommunityIcons name="gas-cylinder" size={24} color="white" className='text-center' />
                                    <Text className="text-white text-center">Book Gas Cylinder</Text>
                                </View>
                                <View className="w-[20%]">
                                    <MaterialCommunityIcons name="movie-open-play" size={24} color="white" className="text-center" />
                                    <Text className="text-white text-center">Movie Tickets</Text>
                                </View>
                                <View className="w-[20%]">
                                    <Feather name="arrow-right" size={24} color="white" className='text-center' />
                                    <Text className="text-white text-center">View More</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </LinearGradient>
        </SafeAreaView >
    )
}

export default DashBoard;
