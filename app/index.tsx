import { COLORS } from "@/components/Themes";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Index() {
  const route = useRouter();
  const OpenLogin = () => {
    route.push('/login')
  }
  const OpenSign = () => {
    route.push('/sign')
  }

  return (
    <SafeAreaView className="flex-1">
      <LinearGradient
        colors={[COLORS.primaryBackground, COLORS.gradientEnd]}
        start={{ x: 0.2, y: 0.7 }}
        end={{ x: 0.3, y: 0.2 }}
        className="h-full">

        <View className="flex-col h-full justify-evenly px-8">
          <View>
            <Text className="text-4xl text-white text-center font-Averia">Zero fee payments on Cosmos</Text>
          </View>

          <View className="mt-6">
            <TouchableOpacity className="border border-white p-3 rounded-[40px] my-6" onPress={OpenLogin}>
              <Text className="text-white text-center text-2xl font-semibold">SIGN IN</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-white p-3 rounded-[40px]" onPress={OpenSign}>
              <Text className="text-center text-2xl font-semibold">SIGN UP</Text>
            </TouchableOpacity>
          </View>


        </View>

      </LinearGradient>
    </SafeAreaView>
  );
}
