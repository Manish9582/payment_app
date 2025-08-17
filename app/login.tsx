import { COLORS } from "@/components/Themes";
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from "expo-router";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';


const Login = () => {
  return (
    <SafeAreaView className="flex-1">
      <LinearGradient
        colors={[COLORS.primaryBackground, COLORS.gradientEnd]}
        start={{ x: 0.2, y: 0.7 }}
        end={{ x: 0.3, y: 0.2 }}
        className="h-full"
      >

        <View>

          <View className="px-8 mb-20 mt-10">
            <Text className="text-white font-Space  text-5xl">Hello</Text>
               <Text className="text-white font-Space  text-5xl">Sign in!</Text>
          </View>
          <View className="h-full bg-white rounded-[40px] p-10">

            <View className="w-full mt-6 h-fit">
              <Text className="text-lg font-medium text-[#642CDC] ml-1">Email</Text>
              <TextInput className="border-b border-gray-500 text-lg" keyboardType="email-address" placeholder="Enter the email-id" />
            </View>

            <View className="w-full h-fit mt-2">
              <Text className="text-lg font-medium text-[#642CDC] ml-1">Password</Text>
              <TextInput className="border-b border-gray-500 text-lg" placeholder="Enter the password" />
            </View>

            <View className="my-6">
              <Text className="text-right text-lg font-semibold text-gray-500">Forget Password</Text>
            </View>

            <LinearGradient
              colors={[COLORS.primaryBackground, COLORS.gradientEnd]}
              start={{ x: 0.2, y: 0.7 }}
              end={{ x: 0.3, y: 0.2 }}
              className="p-4 my-14"
              style={{ borderRadius: 10 }}
            >
              <TouchableOpacity>
                <Text className="text-white text-center text-lg font-medium">Sign In</Text>
              </TouchableOpacity>
            </LinearGradient>

            <View className="my-16">
              <Text className="text-right text-lg font-semibold text-gray-400">Create new Account</Text>
              <Link className="text-right text-lg font-semibold" href={'/sign'}>Sign Up</Link>
            </View>

          </View>
        </View>

      </LinearGradient>
    </SafeAreaView>
  )
}

export default Login

