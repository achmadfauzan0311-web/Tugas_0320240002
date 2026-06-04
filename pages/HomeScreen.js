import React, { useState, useEffect, useMemo, useRef, useContext } from "react";
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { AuthContext } from "../context/AuthContext";
<<<<<<< HEAD
import { CameraView, useCameraPermissions } from "expo-camera";
import { useNavigation } from "@react-navigation/native";
import { Button } from "react-native-web";

const HomeScreen = () => {
  const navigation = useNavigation();

  const [permission, requestPermisiion] = useCameraPermissions();

  const [scannedData, setScannedData] = useState(null);
  const [isScanning, setIsScanning] = useState(true);
  const { userData, logout } = useContext(AuthContext);

  const [isCheckedIn, setIsCheckedIn] = useState(false);

  const handleBarCodeScanned = ({ type, data }) => {
    console.log("QR RAW DATA =", data);

    if (!isScanning) return;
    setIsCheckedIn(false);

    try {
      const qrData = JSON.parse(data);
      setScannedData(qrData);

      Alert.alert(
        "QR Code Terdeteksi",
        `Mata Kuliah : ${qrData.kodeMk}
Pertemuan : ${qrData.pertemuanKe}
Ruangan : ${qrData.ruangan}

Lanjutkan Presensi (Check In)?`,
        [
          {
            text: "Batal",
            style: "cancel",
          },
          {
            text: "Ya, Check In",
            onPress: () => handleSumbitPresensi(qrData),
          },
        ],
      );
    } catch (error) {
      Alert.alert(
        "QR tidak valid",
        "Pastikan Anda memindai QR Code Presensi Dosen ",
      );
      setIsScanning(true);
    }
  };

  const handleSumbitPresensi = async (qrData) => {
    const payload = {
      kodeMk: qrData.kodeMk,
      nimMhs: "0320240002",
      pertemuanKe: qrData.pertemuanKe,
      date: new Date().toISOString().split("T")[0],
      jamPresensi: new Date().toLocaleDateString("en-GB"),
      status: "Present",
      ruangan: qrData.ruangan,
    };

    try {
      const response = await fetch(BASE_URL, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (response.ok) {
        setIsCheckedIn(true);
        Alert.alert("Behasil!", "Presensi sukses dicatat ke Database", [
          {
            text: "Lihat Riwayat",
            onPress: () => navigation.navigate("History"),
          },
        ]);
      } else {
        Alert.alert("Gagal", result.message || "terjadi kesalahan di server");
      }
    } catch (error) {
      console.log("ERROR DETAIL =", error);
      Alert.alert(
        "Eror jaringan ",
        "pastikan IP laptop benar dan api berjalan",
      );
      console.error(error);
    } finally {
      setIsScanning(true);
      setScannedData(null);
    }
  };

=======

const HomeScreen = ({ navigation }) => {
  const { userData, logout } = useContext(AuthContext);

  const [isCheckedIn, setIsCheckedIn] = useState(false);
>>>>>>> 3edb57bad2e80e4c9255ac07145f1cb8ac5b52f2
  const [currentTime, setCurrentTime] = useState("Memuat jam...");
  const [note, setNote] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const noteInputRef = useRef(null);

  // Ganti dengan IP laptop Anda, jangan pakai localhost
  const BASE_URL = "http://10.1.13.81:8080/api/presensi";

  const attendanceStats = useMemo(() => {
    return { totalPresent: 12, totalAbsent: 2 };
  }, []);

  // Update waktu setiap detik
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("id-ID", { hour12: false });
      setCurrentTime(formatted);
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

<<<<<<< HEAD
  if (!permission) {
    return (
      <View Style={styles.container}>
        <Text> Memuar Perizinan Kamera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.infoText}>
          Aplikasi butuh akses kamera untuk memindai QR Code Presensi Dosen !
        </Text>
        <TouchableOpacity
          style={styles.buttonReuest}
          onPress={requestPermisiion}
        >
          <Text style={styles.buttonText}>Aktifkan Kamera</Text>
        </TouchableOpacity>
      </View>
    );
  }

=======
>>>>>>> 3edb57bad2e80e4c9255ac07145f1cb8ac5b52f2
  const handleCheckIn = async () => {
    if (isCheckedIn) {
      return Alert.alert("Perhatian", "Anda sudah Check In.");
    }
    if (!note.trim()) {
      Alert.alert("Peringatan", "Catatan kehadiran wajib diisi!");
      noteInputRef.current?.focus();
      return;
    }

    setIsPosting(true);
    const now = new Date();

    // Payload sesuai DTO Java Spring
    const payload = {
      kodeMk: "TRPL205",
      course: "Mobile Programming",
      status: "Present",
      nimMhs: userData.mhsNim,
      pertemuanKe: 5,
      date: now.toISOString().split("T")[0],
      jamPresensi: now.toLocaleTimeString("id-ID", { hour12: false }),
      kode_qr: "AUTH-TRPL205-WS-XYZ987",
      ruangan: "Lab Komputer 3",
      dosenPengampu: "Tim Dosen TRPL",
      catatan: note,
    };

    try {
      const response = await fetch(BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok) {
        setIsCheckedIn(true);
        Alert.alert("Berhasil!", "Presensi masuk ke Database Java Spring.", [
          { text: "OK" },
          {
            text: "Lihat Riwayat",
<<<<<<< HEAD
            onPress: () => navigation.navigate("History"),
=======
            onPress: () => navigation.navigate("HistoryTab"),
>>>>>>> 3edb57bad2e80e4c9255ac07145f1cb8ac5b52f2
          },
        ]);
      } else {
        Alert.alert("Gagal", result.message || "Terjadi kesalahan di server.");
      }
    } catch (error) {
      Alert.alert(
        "Error Jaringan",
        "Pastikan IP Laptop benar dan Spring Boot berjalan.",
      );
      console.error(error);
    } finally {
      setTimeout(() => {
        setIsPosting(false);
      }, 1000);
    }
  };

  return (
<<<<<<< HEAD
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        onBarcodeScanned={isScanning ? handleBarCodeScanned : undefined}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
      >
        <View style={styles.overlay}>
          <View style={styles.focusedContainer}>
            <View style={styles.borderCornerTopLeft} />
            <View style={styles.borderCornerTopRight} />
            <View style={styles.borderCornerBottomLeft} />
            <View style={styles.borderCornerBottomRight} />
          </View>
        </View>

        <View style={styles.unfocusedContainer}>
          <Text style={styles.scanText}>Arahkan Kamera ke QR Code Dosen</Text>

          {!isScanning && (
            <Button title="Scan Lagi" onPress={() => setIsScanning(true)} />
          )}
        </View>
      </CameraView>
    </View>
=======
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header dengan jam */}
        <View style={styles.headerRow}>
          <Text style={styles.title}>Attendance App</Text>
          <Text style={styles.clockText}>{currentTime}</Text>
          <TouchableOpacity onPress={logout} style={styles.logoutButton}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Kartu Mahasiswa */}
        <View style={styles.card}>
          <View style={styles.icon}>
            <MaterialIcons name="person" size={40} color="#555" />
          </View>
          <Text style={styles.name}>{userData?.mhsName || "Nama"}</Text>
          <Text>NIM : {userData?.mhsNim || "-"}</Text>
          <Text>Class : Informatika-2A</Text>
        </View>

        {/* Kartu Kelas Hari Ini */}
        <View style={styles.classCard}>
          <Text style={styles.subtitle}>Today's Class</Text>
          <Text>Mobile Programming (TRPL205)</Text>
          <Text>08:00 - 10:00</Text>
          <Text>Lab 3</Text>

          {!isCheckedIn && (
            <TextInput
              ref={noteInputRef}
              style={styles.inputCatatan}
              placeholder="Tulis catatan (cth: Hadir lab)"
              value={note}
              onChangeText={setNote}
              multiline
            />
          )}

          {isPosting ? (
            <ActivityIndicator
              size="large"
              color="#007AFF"
              style={{ marginTop: 15 }}
            />
          ) : (
            <TouchableOpacity
              style={[
                styles.button,
                isCheckedIn ? styles.buttonDisabled : styles.buttonActive,
              ]}
              onPress={handleCheckIn}
              disabled={isCheckedIn}
            >
              <Text style={styles.buttonText}>
                {isCheckedIn ? "CHECKED IN" : "CHECK IN SEKARANG"}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Statistik Kehadiran */}
        <View style={styles.statsCard}>
          <View style={styles.statsBox}>
            <Text style={styles.statNumber}>
              {attendanceStats.totalPresent}
            </Text>
            <Text style={styles.statLabel}>Total Present</Text>
          </View>
          <View style={styles.statsBox}>
            <Text style={[styles.statNumber, { color: "red" }]}>
              {attendanceStats.totalAbsent}
            </Text>
            <Text style={styles.statLabel}>Total Absent</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
>>>>>>> 3edb57bad2e80e4c9255ac07145f1cb8ac5b52f2
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
<<<<<<< HEAD
    backgroundColor: "black",
  },

  infoText: {
    color: "white",
    textAlign: "center",
    margin: 30,
    fontSize: 16,
  },

  buttonRequest: {
    backgroundColor: "#0056b3",
    padding: 15,
    borderRadius: 10,
    alignSelf: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  unfocusedContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },

  focusedContainer: {
    width: 250,
    height: 250,
    position: "relative",
  },

  scanText: {
    color: "white",
    fontSize: 16,
    marginTop: 20,
    fontWeight: "bold",
    backgroundColor: "rgba(0,0,0,0.7)",
    padding: 10,
    borderRadius: 5,
  },

  borderCornerTopLeft: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 40,
    height: 40,
    borderTopWidth: 5,
    borderLeftWidth: 5,
    borderColor: "#007bff",
  },

  borderCornerTopRight: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 40,
    height: 40,
    borderTopWidth: 5,
    borderRightWidth: 5,
    borderColor: "#007bff",
  },

  borderCornerBottomLeft: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: 40,
    height: 40,
    borderBottomWidth: 5,
    borderLeftWidth: 5,
    borderColor: "#007bff",
  },

  borderCornerBottomRight: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 40,
    height: 40,
    borderBottomWidth: 5,
    borderRightWidth: 5,
    borderColor: "#007bff",
=======
    backgroundColor: "#f5f5f5",
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  clockText: {
    fontSize: 16,
    color: "#007AFF",
    fontWeight: "500",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  icon: {
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
  },
  classCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  inputCatatan: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginTop: 15,
    fontSize: 14,
    backgroundColor: "#fafafa",
  },
  button: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 15,
  },
  buttonActive: {
    backgroundColor: "#007AFF",
  },
  buttonDisabled: {
    backgroundColor: "#aaa",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  statsCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    justifyContent: "space-around",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsBox: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#007AFF",
  },
  statLabel: {
    fontSize: 14,
    color: "#666",
    marginTop: 5,
  },
  logoutButton: {
    marginLeft: 12,
    backgroundColor: "#d9534f",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 5,
  },

  logoutText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12,
>>>>>>> 3edb57bad2e80e4c9255ac07145f1cb8ac5b52f2
  },
});

export default HomeScreen;
