import { Pressable, Text, StyleSheet } from "react-native";

type MenuCardProps = {
  name: string;
  price: number;
  details?: string;
  onPress: () => void;
};

export default function MenuCard({
  name,
  price,
  details,
  onPress,
}: MenuCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>
        {details ? details : "No details yet"}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#2B2226",
    borderWidth: 1,
    borderColor: "#5A4A4F",
    borderLeftWidth: 4,
    borderLeftColor: "#7A1F2E",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  name: { fontSize: 18, fontWeight: "bold", color: "#F3ECE8" },
  price: { fontSize: 16, marginTop: 4, color: "#D98C99", fontWeight: "600" },
  details: { fontSize: 14, color: "#B8ABA6", marginTop: 4 },
});