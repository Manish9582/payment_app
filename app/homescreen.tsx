import TextGradient from "@/components/TextGradient";
import { COLORS, FontStyle } from "@/components/Themes";
import AntDesign from '@expo/vector-icons/AntDesign';
import { useFonts } from 'expo-font';
import { LinearGradient } from "expo-linear-gradient";
import { Link, useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Homescreen() {
  const [fontFam] = useFonts(FontStyle)
  if (!fontFam) return null

  const route = useRouter();
  const pushMarket = () => {
    route.push('/market')
  }
  return (
    <SafeAreaView className="flex-1">
      <LinearGradient
        colors={[COLORS.primaryBackground, COLORS.gradientEnd]}
        start={{ x: 0.2, y: 0.7 }}
        end={{ x: 0.3, y: 0.2 }}
        className="h-full">

        <View className="px-6">

          <View className="mt-5">
            <Text className="font-Averia text-white text-3xl ">Interchain</Text>
            <Text className="font-Space text-gray-200 text-md ">by Tendermain</Text>
          </View>

          <View className="mt-12 ">
            <Text className="text-white text-[35px] font-bold">Zero fee payments</Text>
            <View className="flex-row items-end">
              <Text className="text-white text-[35px] font-bold">On {''}</Text>
              <TextGradient
                text="Cosmos"
                colors={["#032a85", "#730264"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className='text-[35px] font-bold'
              />
            </View>
          </View>

          <Text className="text-gray-300 text-[17px] mt-8 w-[85%]">No platform fees, no commissions, no hassle. </Text>
          <View className="relative w-full my-28">
            <View className="bg-purple-600 w-full h-[150px] absolute rounded-2xl rotate-6">

            </View>
            <LinearGradient className="w-full h-[150px] rounded-2xl border-2 border-white overflow-hidden"
              colors={[COLORS.cardGradientStart, COLORS.cardGradientEnd, COLORS.buttonPurpleDark]}
              start={{ x: 0.1, y: 0.4 }}
              end={{ x: 0.6, y: .3 }}
              style={{ borderRadius: 16 }}
            >
              <View className="h-full rounded-2xl">
                <View className="flex-row items-center px-8 py-4">
                  <AntDesign name="scan1" size={26} color="white" />
                  <View className="ml-3">
                    <Text className="text-white font-semibold">Secured by</Text>
                    <Text className="text-white font-semibold text-lg">Interchain Security 2.0</Text>
                  </View>
                </View>
                <View className="mb-2 flex-row items-center justify-between px-8 pr-24">
                  <Text className="text-white font-semibold text-2xl">****</Text>
                  <Text className="text-white font-semibold text-2xl">2023</Text>
                </View>
                <View className="bg-black w-full py-[10px] px-8">
                  <Text className="font-semibold text-white">Cosmos Hub</Text>
                </View>
              </View>
            </LinearGradient>
          </View>


          <View>
            <TouchableOpacity style={{ backgroundColor: COLORS.buttonPurple }} className="p-4 rounded-lg" onPress={pushMarket}>
              <Text className="text-white font-semibold text-center text-lg">Create a wallet</Text>
            </TouchableOpacity>
          </View>
          <Text className="text-white font-semibold text-center mt-6"><Link href={'/sign'}>Import account</Link></Text>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}
