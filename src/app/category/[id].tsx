import { Stack, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { categories } from "../../data/categories";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: category?.name ?? "Category" }} />
      <View style={styles.content}>
        {category ? (
          <>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.text}>Products coming next.</Text>
          </>
        ) : (
          <Text style={styles.text}>Category not found.</Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFF8E7" },
  content: { padding: 20 },
  title: { fontSize: 26, fontWeight: "700", color: "#1E3A5F" },
  text: { fontSize: 16, color: "#444", marginTop: 8 },
});
