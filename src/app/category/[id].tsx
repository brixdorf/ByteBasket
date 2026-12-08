import { Stack, useLocalSearchParams } from "expo-router";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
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

  // Invalid category ID: a different view from an empty category
  if (!category) {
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

  // Valid category: a two-column product list
  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={categoryProducts}
        renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>{categoryProducts.length} items</Text>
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
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF8E7",
  },
  content: {
    padding: 20,
    flexGrow: 1,
  },
  header: {
    marginBottom: 16,
  },
  row: {
    justifyContent: "space-between",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1E3A5F",
  },
  count: {
    fontSize: 15,
    color: "#444",
    marginTop: 4,
  },
  text: {
    fontSize: 16,
    color: "#444",
    marginTop: 8,
    textAlign: "center",
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
});
