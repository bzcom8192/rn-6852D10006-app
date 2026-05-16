import { router } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, Text, View } from "react-native";

const carlogo = require("@/assets/images/taxi.png");

export default function Index() {
  //หน่วงหน้าจอตอนโหลด
  useEffect(() => {
    setTimeout(() => {
      router.replace("/taxi_fare");
    }, 3000);
  }, []);

  return (
    <View style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#eee",
    }}>
      <Image source={carlogo} style={{
        width: 150,
        height: 150,
      }} />
      <Text style={{
        fontSize: 24,
        color: "#8acaff",
        marginTop: 20,
        fontFamily: "Kanit_700Bold",
      }}>Taxi Fare Calculator</Text>
      <Text style={{
        fontSize: 16,
        color: "#8acaff",
        marginTop: 10,
        fontFamily: "Kanit_400Regular",
      }}>คำนวนค่าโดยสารแท็กซี่</Text>
      <ActivityIndicator
        size="large"
        color="#e6c42c"
        style={{ marginTop: 20 }}
      />
      <View style={{
        position: "absolute",
        bottom: 35,
        alignItems: "center",
      }}>
        <Image source={require("@/assets/images/profile.jpeg")}
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            marginTop: 20,
          }}
        />
        <Text style={{
          fontSize: 14,
          color: "#999",
          marginTop: 10,
          fontFamily: "Kanit_400Regular",
        }}>พัฒนาโดย</Text>
        <Text style={{
          fontSize: 14,
          color: "#999",
          fontFamily: "Kanit_400Regular",
        }}>6852D10006 ศุภณัฐ จันทราภาสน์</Text>
      </View>
    </View>
  );
}