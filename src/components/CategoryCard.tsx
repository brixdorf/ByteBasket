import { Image, Pressable, StyleSheet, Text } from "react-native";
import type { Category } from "../data/categories";

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name} category`}
    >
      <Image source={{ uri: category.image }} style={styles.image} />
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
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
  pressed: {
    opacity: 0.7,
  },
  image: {
    width: "100%",
    height: 110,
    backgroundColor: "#EEE",
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1E3A5F",
    padding: 10,
  },
});
