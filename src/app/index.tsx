import { useState } from "react";
import { View, Text, FlatList, Button, Modal, Pressable, StyleSheet } from "react-native";
import MenuCard from "../components/MenuCard";
const CAFE_NAME = "Campus Brew Cafe";
const MENU_ITEMS = [
  { id: "1", name: "Chicken Sandwich", price: 250, details: "Grilled chicken, lettuce, mayo" },
  { id: "2", name: "Masala Fries", price: 120 },
  { id: "3", name: "Cold Coffee", price: 180, details: "Iced, with milk and chocolate" },
  { id: "4", name: "Veggie Wrap", price: 150 },
  { id: "5", name: "Chocolate Brownie", price: 110, details: "Served warm with cream" },
];
export default function HomeScreen() {
  
  const [cart, setCart] = useState([]);
  const [itemCount, setItemCount] = useState(0);
  const [total, setTotal] = useState(0);
  const [cartVisible, setCartVisible] = useState(false);
  
  function updateCart(newCart) {
    setCart(newCart);
    setItemCount(newCart.reduce((sum, i) => sum + i.quantity, 0));
    setTotal(newCart.reduce((sum, i) => sum + i.price * i.quantity, 0));
  }
  
  function handleAddItem(item) {
    const exists = cart.find((i) => i.id === item.id);
    if (exists) {
      updateCart(cart.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)));
    } else {
      updateCart([...cart, { ...item, quantity: 1 }]);
    }
  }
  
  function handleIncrease(id) {
    updateCart(cart.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i)));
  }
 
  function handleDecrease(id) {
    const item = cart.find((i) => i.id === id);
    if (item && item.quantity === 1) {
      handleRemove(id);
    } else {
      updateCart(cart.map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i)));
    }
  }
 
  function handleRemove(id) {
    updateCart(cart.filter((i) => i.id !== id));
  }
  
  function handleClear() {
    updateCart([]);
  }
  function handleOpenCart() {
    setCartVisible(true);
  }
  function handleCloseCart() {
    setCartVisible(false);
  }
  const menuCount = MENU_ITEMS.length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{CAFE_NAME}</Text>
      <Text style={styles.count}>
        {menuCount === 0 ? "No items found" : `${menuCount} items on the menu`}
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
            onPress={() => handleAddItem(item)}
          />
        )}
      />

      {/* Bottom bar: cart text, summary aur Clear button */}
      <View style={styles.bottomBar}>
        <Pressable style={styles.cartButton} onPress={handleOpenCart}>
          <Text style={styles.cartText}>Cart</Text>
          {itemCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{itemCount}</Text>
            </View>
          )}
        </Pressable>

        <View style={styles.summaryBox}>
          <Text style={styles.summaryText}>Items: {itemCount}</Text>
          <Text style={styles.summaryText}>Total: Rs. {total}</Text>
        </View>

        {}
        {itemCount > 0 && <Button title="Clear Order" onPress={handleClear} />}
      </View>

      {/* Cart popup */}
      <Modal
        visible={cartVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={handleCloseCart}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Your Cart</Text>

            {cart.length === 0 ? (
              <Text style={styles.emptyText}>Cart is empty</Text>
            ) : (
              <>
                <FlatList
                  data={cart}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => (
                    <View style={styles.cartRow}>
                      <View style={styles.cartInfo}>
                        <Text style={styles.cartName}>{item.name}</Text>
                        <Text style={styles.cartPrice}>
                          Rs. {item.price} x {item.quantity} = Rs. {item.price * item.quantity}
                        </Text>
                      </View>

                      <View style={styles.controls}>
                        <Pressable style={styles.qtyButton} onPress={() => handleDecrease(item.id)}>
                          <Text style={styles.qtyButtonText}>-</Text>
                        </Pressable>
                        <Text style={styles.qtyText}>{item.quantity}</Text>
                        <Pressable style={styles.qtyButton} onPress={() => handleIncrease(item.id)}>
                          <Text style={styles.qtyButtonText}>+</Text>
                        </Pressable>
                        <Pressable style={styles.removeButton} onPress={() => handleRemove(item.id)}>
                          <Text style={styles.removeText}>Remove</Text>
                        </Pressable>
                      </View>
                    </View>
                  )}
                />
                <Text style={styles.modalTotal}>Total: Rs. {total}</Text>
              </>
            )}

            <Button title="Close" onPress={handleCloseCart} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 60, backgroundColor: "#1E1719" },
  title: { fontSize: 26, fontWeight: "bold", textAlign: "center", color: "#F3ECE8" },
  count: { fontSize: 14, color: "#B8ABA6", textAlign: "center", marginVertical: 8 },
  list: { flex: 1 },

  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderColor: "#5A4A4F",
    paddingTop: 12,
    gap: 8,
  },
  cartButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#7A1F2E",
    borderRadius: 6,
  },
  cartText: { fontSize: 16, fontWeight: "bold", color: "#F3ECE8" },
  badge: {
    position: "absolute",
    right: -6,
    top: -6,
    backgroundColor: "#2B2226",
    borderWidth: 1,
    borderColor: "#B8ABA6",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: { color: "#F3ECE8", fontSize: 12, fontWeight: "bold" },
  summaryBox: { flex: 1 },
  summaryText: { fontSize: 16, color: "#F3ECE8" },

  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    padding: 20,
  },
  modalBox: {
    backgroundColor: "#2B2226",
    borderRadius: 12,
    padding: 20,
    maxHeight: "70%",
    borderTopWidth: 4,
    borderColor: "#7A1F2E",
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
    color: "#F3ECE8",
  },
  emptyText: { fontSize: 16, color: "#B8ABA6", textAlign: "center", marginVertical: 20 },

  cartRow: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#5A4A4F",
  },
  cartInfo: { marginBottom: 8 },
  cartName: { fontSize: 16, fontWeight: "600", color: "#F3ECE8" },
  cartPrice: { fontSize: 14, color: "#B8ABA6", marginTop: 2 },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  qtyButton: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: "#B8ABA6",
    borderRadius: 6,
    alignItems: "center",
    
    justifyContent: "center",
  },
  qtyButtonText: { fontSize: 18, fontWeight: "bold", color: "#F3ECE8" },
  qtyText: { fontSize: 16, minWidth: 24, textAlign: "center", color: "#F3ECE8" },
  removeButton: {
    marginLeft: "auto",
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "#7A1F2E",
    borderRadius: 6,
  },
  removeText: { color: "#F3ECE8", fontWeight: "bold" },

  modalTotal: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 12,
    marginBottom: 12,
    color: "#F3ECE8",
  },
});