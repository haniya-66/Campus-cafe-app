import { View, Text, FlatList, StyleSheet } from "react-native";
import MenuCard from "../components/MenuCard";

const CAFE_NAME = "Campus Brew Cafe";

const MENU_ITEMS = [
  {
    id: "1",
    name: "Chicken Sandwich",
    price: 250,
    details: "Grilled chicken, lettuce, mayo",
  },
  {
    id: "2",
    name: "Masala Fries",
    price: 120,
  },
  {
    id: "3",
    name: "Cold Coffee",
    price: 180,
    details: "Iced, with milk and chocolate",
  },
  {
    id: "4",
    name: "Veggie Wrap",
    price: 150,
  },
  {
    id: "5",
    name: "Chocolate Brownie",
    price: 110,
    details: "Served warm with cream",
  },
];

export default function HomeScreen() {
  const menuCount = MENU_ITEMS.length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{CAFE_NAME}</Text>

      <Text style={styles.count}>
        {menuCount === 0
          ? "No items found"
          : `${menuCount} items on the menu`}
      </Text>

      <FlatList
        style={styles.list}
        data={MENU_ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => {}}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 60,
    backgroundColor: "#1E1719",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#F3ECE8",
  },
  count: {
    fontSize: 14,
    color: "#B8ABA6",
    textAlign: "center",
    marginVertical: 8,
  },
  list: {
    flex: 1,
  },
});
