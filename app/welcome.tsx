import { useNavigation } from "expo-router";
import { FC } from "react";
import { Image, ImageSourcePropType, Text, TouchableOpacity, View } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";

type RootStackParamsList={
  "signup":undefined
}

export default function Welcome() {
  const bg:ImageSourcePropType=require("../assets/auth/bg.png")
  const btn:ImageSourcePropType=require("../assets/auth/btn.png")

  const navigation = useNavigation<StackNavigationProp<RootStackParamsList>>();
  return (
    <View className="">
      <Image source={bg} className="w-full h-90" resizeMode="cover"/>
      <View className="px-7 pb-7">
         <Text className="text-3xl font-bold pb-4">Welcome</Text>
         <Text className="color-slate-500">Lorem ipsum dolor sit amet consectetur.</Text>
         <Text className="color-slate-500">Learn more about us</Text>
         <TouchableOpacity className="flex-row items-center justify-end mb-12 gap-4" onPress={()=>navigation.navigate("signup")}>
          <Text className="font-semibold text-lg color-slate-400">Continue</Text>
          <Image source={btn} />
         </TouchableOpacity>
      </View>
    </View>
  );
}
