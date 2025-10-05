import {
  View,
  Text,
  ImageSourcePropType,
  Image,
  TouchableOpacity,
  TextInput,
  Button,
} from "react-native";
import React, { useState } from "react";
import { useNavigation } from "expo-router";
import { StackNavigationProp } from "@react-navigation/stack";
import { Feather, Ionicons } from "@expo/vector-icons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
type RootStackParamsList = {
  singin: undefined;
};

export default function SignUp() {
  const bg: ImageSourcePropType = require("../assets/auth/signin.png");
  const navigation = useNavigation<StackNavigationProp<RootStackParamsList>>();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  return (
    <View className="flex-1">
      <Image source={bg} className="w-full absolute" resizeMode="cover" />
      <View className="px-7 mt-60">
        <View className="flex-row items-baseline">
          <View className=" border-b-4  border-[#ff8383] pb-2 ">
            <Text className="text-4xl font-bold pt-10">Sign</Text>
          </View>
          <Text className="text-4xl font-bold pt-10"> up</Text>
        </View>

        <View className="mt-2">
          <Text className="mt-2 text-lg color-slate-500 font-bold">Email</Text>
          <View className="flex-row items-center border-b-2 border-[#ff8383]  py-1">
            <Feather name="mail" size={20} color="#555" className="mr-2" />
            <TextInput
              placeholder="demo@email.com"
              placeholderTextColor="#666"
              keyboardType="email-address"
              className="flex-1"
            />
          </View>
        </View>
        <View className="mt-2">
          <Text className="mt-2 text-lg color-slate-500 font-bold">
            Phone no
          </Text>
          <View className="flex-row items-center border-b-2 border-[#ff8383]  py-1">
            <Feather name="phone" size={20} color="#555" className="mr-2" />
            <TextInput
              placeholder="+91- 98568 72365"
              placeholderTextColor="#666"
              keyboardType="phone-pad"
              className="flex-1"
            />
          </View>
        </View>
        <View className="mt-2">
          <Text className="mt-2 text-lg color-slate-500 font-bold">
            Password
          </Text>
          <View className="flex-row items-center border-b-2 border-gray-300  py-1">
            <Feather name="lock" size={20} color="#777" className="mr-2" />
            <TextInput
              placeholder="enter you password"
              placeholderTextColor="#777"
              secureTextEntry={!passwordVisible}
              className="flex-1"
            />
            <TouchableOpacity
              onPress={() => setPasswordVisible(!passwordVisible)}
            >
              <Ionicons
                name={passwordVisible ? "eye-off" : "eye"}
                size={20}
                color="#777"
              />
            </TouchableOpacity>
          </View>
        </View>
        <View className="mt-2">
          <Text className="mt-2 text-lg color-slate-500 font-bold">
            Confirm Password
          </Text>
          <View className="flex-row items-center border-b-2 border-gray-300   py-1">
            <Feather name="lock" size={20} color="#777" className="mr-2" />
            <TextInput
              placeholder="confirm you password"
              placeholderTextColor="#777"
              secureTextEntry={!confirmVisible}
              className="flex-1"
            />
            <TouchableOpacity
              onPress={() => setPasswordVisible(!confirmVisible)}
            >
              <Ionicons
                name={passwordVisible ? "eye-off" : "eye"}
                size={20}
                color="#777"
              />
            </TouchableOpacity>
          </View>
        </View>
      
      </View>
       <TouchableOpacity className="bg-[#ff8383] rounded-xl py-4 mx-7 mt-5 items-center">
      <Text className="text-white font-semibold text-lg">Create Account</Text>
    </TouchableOpacity>
    <Text className="mx-auto my-5 text-sm text-gray-500">Already have an account? &nbsp; <Text className="color-[#ff8383] font-bold" onPress={()=>navigation.navigate("singin")}>Login</Text></Text>
    </View>
  );
}
