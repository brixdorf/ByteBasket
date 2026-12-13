import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CategoryCard from "../../components/CategoryCard";
import { supabase } from "../../../utils/supabase";
import type { Category } from "../../types/category";

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const trimmedQuery = searchQuery.trim();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true; // becomes false when the screen goes away

    async function loadCategories() {
      if (!supabase) {
        setErrorMessage(
          "Missing Supabase settings. Check EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY in .env.",
        );
        setLoading(false);
        return;
      }

      const { data, error } = await supabase.from("category").select("id, name, image").order("id");

      if (!active) return; // ignore late responses

      if (error) {
        setErrorMessage(`Could not load categories: ${error.message}`);
      } else {
        // Database IDs are numbers; the app uses strings
        setCategories(
          (data ?? []).map((row: { id: number; name: string; image: string }) => ({
            id: String(row.id),
            name: row.name,
            image: row.image,
          })),
        );
      }
      setLoading(false);
    }

    loadCategories();

    return () => {
      active = false;
    };
  }, []);

  function handleCategoryPress(category: Category) {
    router.push({ pathname: "/category/[id]", params: { id: category.id } });
  }

  function renderCategories() {
    if (loading) {
      return <ActivityIndicator style={styles.status} color="#1E3A5F" />;
    }
    if (errorMessage) {
      return <Text style={styles.errorText}>{errorMessage}</Text>;
    }
    if (categories.length === 0) {
      return <Text style={styles.sectionText}>No categories yet. Check back soon.</Text>;
    }
    return (
      <View style={styles.grid}>
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
        ))}
      </View>
    );
  }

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

        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, pens..."
            placeholderTextColor="#777"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery("")}
              style={styles.clearButton}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {trimmedQuery.length > 0 && (
          <Text style={styles.previewText}>Searching for: {trimmedQuery}</Text>
        )}

        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionText}>
          Browse stationery, snacks, study gear, bottles, and room essentials for campus life.
        </Text>

        {renderCategories()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFF8E7" },
  content: { padding: 20 },
  header: { marginBottom: 20 },
  appName: { fontSize: 32, fontWeight: "700", color: "#1E3A5F" },
  tagline: { fontSize: 16, color: "#444", marginTop: 4 },
  locationRow: { flexDirection: "row", marginTop: 12 },
  locationLabel: { fontSize: 14, fontWeight: "600", color: "#1E3A5F", marginRight: 6 },
  locationValue: { fontSize: 14, color: "#444" },
  searchRow: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  searchInput: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D0C7B0",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  clearButton: { marginLeft: 10, paddingVertical: 12, paddingHorizontal: 8 },
  clearText: { fontSize: 15, fontWeight: "600", color: "#1E3A5F" },
  previewText: { fontSize: 14, color: "#444", marginBottom: 16 },
  sectionTitle: { fontSize: 22, fontWeight: "700", color: "#1E3A5F", marginTop: 8 },
  sectionText: { fontSize: 15, color: "#444", marginTop: 6, marginBottom: 16, lineHeight: 22 },
  status: { marginTop: 24 },
  errorText: { fontSize: 15, color: "#A02020", marginTop: 12, lineHeight: 22 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
});
