import React from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';


// กิโลเมตรแรก: \(35\) บาท
// กม.ที่ 2 - 10: กิโลเมตรละ \(6.50\) บาท
// กม.ที่ 11 - 20: กิโลเมตรละ \(7.00\) บาท
// กม.ที่ 21 - 40: กิโลเมตรละ \(8.00\) บาท
// กม.ที่ 41 - 60: กิโลเมตรละ \(8.50\) บาท
// กม.ที่ 61 - 80: กิโลเมตรละ \(9.00\) บาท
// กม.ที่ 81 ขึ้นไป: กิโลเมตรละ \(10.50\) บาท
// รถติดคิดนาทีละ 3 บาท


export default function TaxiFare() {
  const [distance, setDistance] = React.useState("");
  const [trafficTime, setTrafficTime] = React.useState("");
  const [fare, setFare] = React.useState(0);

  const calculateFare = () => {
    const dist = parseFloat(distance);
    const traffic = parseFloat(trafficTime);
    let totalFare = 0;

    if (isNaN(dist) || isNaN(traffic)) {
      alert("กรุณากรอกข้อมูลให้ถูกต้อง");
      return;
    }

    if (dist > 0) {
      totalFare += 35; // กิโลเมตรแรก
      if (dist > 1) {
        const km2to10 = Math.min(dist - 1, 9);
        totalFare += km2to10 * 6.5;
      }
      if (dist > 10) {
        const km11to20 = Math.min(dist - 10, 10);
        totalFare += km11to20 * 7;
      }
      if (dist > 20) {
        const km21to40 = Math.min(dist - 20, 20);
        totalFare += km21to40 * 8;
      }
      if (dist > 40) {
        const km41to60 = Math.min(dist - 40, 20);
        totalFare += km41to60 * 8.5;
      }
      if (dist > 60) {
        const km61to80 = Math.min(dist - 60, 20);
        totalFare += km61to80 * 9;
      }
      if (dist > 80) {
        const km81plus = dist - 80;
        totalFare += km81plus * 10.5;
      }
    }

    if (traffic > 0) {
      totalFare += traffic * 3; // คิดค่ารถติด
    }

    setFare(totalFare);
  };

  const resetForm = () => {
    setDistance("");
    setTrafficTime("");
    setFare(0);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, padding: 20 }}
    >
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <Image source={require("@/assets/images/taxi.png")} style={{
          width: 150,
          height: 150,
          marginTop: 20,
          marginHorizontal: "auto",
        }} />
        <Text style={{
          fontSize: 24,
          marginTop: 20,
          fontFamily: "Kanit_600SemiBold",
          marginHorizontal: "auto",
        }}>คำนวนค่าโดยสารแท็กซี่</Text>
        <View style={{
          marginTop: 20,
        }}>
          <Text style={{
            fontSize: 16,
            fontFamily: "Kanit_400Regular",
          }}>ระยะทาง (กิโลเมตร) 🛣️</Text>
          <TextInput placeholder='กรุณากรอกระยะทาง' style={{
            width: "100%",
            height: 50,
            borderColor: "#ccc",
            borderWidth: 1,
            borderRadius: 5,
            paddingHorizontal: 10,
            marginTop: 10,
            fontFamily: "Kanit_400Regular",
          }}
            onChangeText={setDistance}
            value={distance}
          />
          <Text style={{
            fontSize: 16,
            fontFamily: "Kanit_400Regular",
            marginTop: 20,
          }}>เวลารถติด (นาที) ⏳</Text>
          <TextInput placeholder='กรุณากรอกเวลารถติด' style={{
            width: "100%",
            height: 50,
            borderColor: "#ccc",
            borderWidth: 1,
            borderRadius: 5,
            paddingHorizontal: 10,
            marginTop: 10,
            fontFamily: "Kanit_400Regular",
          }}
            onChangeText={setTrafficTime}
            value={trafficTime}
          />
          <TouchableOpacity style={{
            width: "100%",
            height: 50,
            backgroundColor: "#e6c42c",
            borderRadius: 5,
            justifyContent: "center",
            alignItems: "center",
            marginTop: 30,
          }}
            onPress={calculateFare}
          >
            <Text style={{
              fontSize: 18,
              color: "#fff",
              fontFamily: "Kanit_600SemiBold",
            }}>คำนวนค่าโดยสาร</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{
            width: "100%",
            height: 50,
            backgroundColor: "#bbb",
            borderRadius: 5,
            justifyContent: "center",
            alignItems: "center",
            marginTop: 10,
          }}
            onPress={resetForm}
          >
            <Text style={{
              fontSize: 18,
              color: "#fff",
              fontFamily: "Kanit_600SemiBold",
            }}>ยกเลิก</Text>
          </TouchableOpacity>
          <View style={{
            marginTop: 30,
            padding: 20,
            backgroundColor: "#fff28f",
            borderRadius: 5,
          }}>
            <Text style={{
              fontSize: 16,
              fontFamily: "Kanit_400Regular",
              color: "#333",
              marginHorizontal: "auto",
            }}>ค่าโดยสารแท็กซี่</Text>
            <Text style={{
              fontSize: 24,
              fontFamily: "Kanit_600SemiBold",
              color: "#d8890a",
              marginTop: 10,
              marginHorizontal: "auto",
            }}>{fare.toFixed(2)}</Text>
            <Text style={{
              fontSize: 16,
              fontFamily: "Kanit_400Regular",
              color: "#333",
              marginTop: 10,
              marginHorizontal: "auto",
            }}>บาท</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}