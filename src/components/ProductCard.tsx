import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
      </View>
      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
          onPress={() => onAdd(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
        >
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
  },
  image: {
    width: "100%",
    height: 120,
    backgroundColor: "#EEE",
  },
  info: {
    flex: 1,
    minHeight: 64, // room for two lines of name plus quantity
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1E3A5F",
    paddingHorizontal: 10,
    paddingTop: 8,
    minHeight: 40, // reserves space for two lines
  },
  quantity: {
    fontSize: 13,
    color: "#666",
    paddingHorizontal: 10,
    marginTop: 2,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1E3A5F",
  },
  addButton: {
    backgroundColor: "#1E3A5F",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  addText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.7,
  },
});
