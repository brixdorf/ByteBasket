import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.appName}>ByteBasket</Text>
          <Text style={styles.tagline}>Ready for your next class</Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationLabel}>Campus:</Text>
            <Text style={styles.locationValue}>Main Library Block</Text>
          </View>
        </View>

        <TextInput
          style={styles.searchInput}
          placeholder="Search notebooks, snacks, pens..."
          placeholderTextColor="#777"
        />

        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionText}>
          Browse stationery, snacks, study gear, bottles, and room essentials for campus life.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF8E7",
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  appName: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1E3A5F",
  },
  tagline: {
    fontSize: 16,
    color: "#444",
    marginTop: 4,
  },
  locationRow: {
    flexDirection: "row",
    marginTop: 12,
  },
  locationLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E3A5F",
    marginRight: 6,
  },
  locationValue: {
    fontSize: 14,
    color: "#444",
  },
  searchInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D0C7B0",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1E3A5F",
  },
  sectionText: {
    fontSize: 15,
    color: "#444",
    marginTop: 6,
    lineHeight: 22,
  },
});
