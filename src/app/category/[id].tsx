import { Stack, useLocalSearchParams } from "expo-router";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ProductCard from "../../components/ProductCard";
import { categories } from "../../data/categories";
import { products, type Product } from "../../data/products";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  function handleAdd(product: Product) {
    Alert.alert("Coming soon", `${product.name} will be added to your cart in a future update.`);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: category?.name ?? "Category" }} />
      {category ? (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.count}>{categoryProducts.length} items</Text>
          <View style={styles.grid}>
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={handleAdd} />
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.content}>
          <Text style={styles.count}>Category not found.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFF8E7" },
  content: { padding: 20 },
  title: { fontSize: 26, fontWeight: "700", color: "#1E3A5F" },
  count: { fontSize: 15, color: "#444", marginTop: 4, marginBottom: 16 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
