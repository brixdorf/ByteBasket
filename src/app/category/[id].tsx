import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ProductCard from "../../components/ProductCard";
import { supabase } from "../../../utils/supabase";
import type { Category } from "../../types/category";
import type { Product } from "../../types/product";

type Status = "loading" | "error" | "notFound" | "ready";

// null in the list means "layout spacer", not a product
type ListItem = Product | null;

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true; // false when the route changes or the screen closes

    setStatus("loading");
    setCategory(null);
    setProducts([]);
    setErrorMessage(null);

    async function load() {
      if (!supabase) {
        setErrorMessage("Missing Supabase settings. Check your .env file.");
        setStatus("error");
        return;
      }

      const numericId = Number(id);
      if (!Number.isInteger(numericId) || numericId <= 0) {
        setStatus("notFound");
        return;
      }

      // Run both queries at the same time
      const [categoryResult, productResult] = await Promise.all([
        supabase.from("category").select("id, name, image").eq("id", numericId).maybeSingle(),
        supabase
          .from("products")
          .select("id, name, image, quantity, price, category_id")
          .eq("category_id", numericId)
          .order("id"),
      ]);

      if (!active) return; // ignore responses for a previous route

      if (categoryResult.error || productResult.error) {
        setErrorMessage(
          categoryResult.error?.message ?? productResult.error?.message ?? "Unknown error",
        );
        setStatus("error");
        return;
      }

      if (!categoryResult.data) {
        setStatus("notFound");
        return;
      }

      setCategory({
        id: String(categoryResult.data.id),
        name: categoryResult.data.name,
        image: categoryResult.data.image,
      });
      setProducts(
        (productResult.data ?? []).map((row) => ({
          id: String(row.id),
          name: row.name,
          image: row.image,
          quantity: row.quantity,
          price: Number(row.price),
          category_id: String(row.category_id),
        })),
      );
      setStatus("ready");
    }

    load();

    return () => {
      active = false;
    };
  }, [id]);

  function handleAdd(product: Product) {
    Alert.alert("Coming soon", `${product.name} will be added to your cart in a future update.`);
  }

  if (status === "loading") {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Stack.Screen options={{ title: "Loading..." }} />
        <ActivityIndicator style={styles.status} color="#1E3A5F" />
      </SafeAreaView>
    );
  }

  if (status === "error") {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Stack.Screen options={{ title: "Category" }} />
        <View style={styles.centered}>
          <Text style={styles.title}>Could not load products</Text>
          <Text style={styles.text}>{errorMessage}</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (status === "notFound" || !category) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Stack.Screen options={{ title: "Category" }} />
        <View style={styles.centered}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.text}>Go back and choose a category from Home.</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Odd counts get an empty spacer so the last card keeps the same width
  const listData: ListItem[] = products.length % 2 === 1 ? [...products, null] : products;

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={listData}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.content}
        keyExtractor={(item) => (item ? item.id : "layout-spacer")}
        renderItem={({ item }) =>
          item ? <ProductCard product={item} onAdd={handleAdd} /> : <View style={styles.spacer} />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>{products.length} items</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text style={styles.title}>No products yet</Text>
            <Text style={styles.text}>This category is empty for now.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFF8E7" },
  content: { padding: 20, flexGrow: 1 },
  header: { marginBottom: 16 },
  row: { justifyContent: "space-between" },
  spacer: { width: "48%" },
  status: { marginTop: 24 },
  title: { fontSize: 26, fontWeight: "700", color: "#1E3A5F" },
  count: { fontSize: 15, color: "#444", marginTop: 4 },
  text: { fontSize: 16, color: "#444", marginTop: 8, textAlign: "center" },
  centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
});
