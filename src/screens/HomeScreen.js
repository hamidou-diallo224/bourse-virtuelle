import { useContext, useReducer, useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { UserContext } from "../context/UserContext";
import { initialState, reducer } from "../hooks/portfolioReducer";
import { addStock, removeStock } from "../redux/portfolioSlice";
import { mockStocks } from "../utils/mockStocks";
import useHistoryStore from "../zustand/useHistoryStore";

export default function HomeScreen() {
  const { balance } = useContext(UserContext);

  // Section 7.A : état local
  const [search, setSearch] = useState("");
  const [amount, setAmount] = useState("");

  // Section 7.B : état des transactions
  const [state, dispatch] = useReducer(reducer, initialState);

  const apple = mockStocks[0];
  // Section 7.D : portefeuille global (Redux)
  const reduxDispatch = useDispatch();
  const stocks = useSelector((state) => state.portfolio.stocks);

  // Section 7.E : historique (Zustand)
  const transactions = useHistoryStore((state) => state.transactions);
  const addTransaction = useHistoryStore((state) => state.addTransaction);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Marché Boursier</Text>
      <Text style={styles.result}>Solde : {balance} GNF</Text>

      <TextInput
        placeholder="Rechercher une action"
        placeholderTextColor="#64748B"
        style={styles.input}
        value={search}
        onChangeText={setSearch}
      />

      <TextInput
        placeholder="Montant d'achat"
        placeholderTextColor="#64748B"
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />

      <TouchableOpacity
        style={styles.buy}
        onPress={() => {
          dispatch({ type: "BUY_STOCK", payload: apple });
          addTransaction({
            id: Date.now().toString(),
            type: "ACHAT",
            symbol: apple.symbol,
            price: apple.price,
          });
        }}
      >
        <Text style={styles.btnText}>Acheter {apple.symbol}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.sell}
        onPress={() => {
          dispatch({ type: "SELL_STOCK", payload: apple.id });
          addTransaction({
            id: Date.now().toString(),
            type: "VENTE",
            symbol: apple.symbol,
            price: apple.price,
          });
        }}
      >
        <Text style={styles.btnText}>Vendre {apple.symbol}</Text>
      </TouchableOpacity>
      <Text style={styles.result}>
        Actions dans le portefeuille : {state.portfolio.length}
      </Text>
      <TouchableOpacity
        style={styles.buy}
        onPress={() => reduxDispatch(addStock(apple))}
      >
        <Text style={styles.btnText}>Ajouter {apple.symbol} (Redux)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.sell}
        onPress={() => reduxDispatch(removeStock(apple.id))}
      >
        <Text style={styles.btnText}>Retirer {apple.symbol} (Redux)</Text>
      </TouchableOpacity>

      <Text style={styles.result}>Portefeuille Redux : {stocks.length}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 15,
    paddingTop: 60,
  },
  title: { color: "white", fontSize: 30, fontWeight: "bold", marginBottom: 20 },
  input: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  buy: {
    backgroundColor: "#22C55E",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  sell: {
    backgroundColor: "#EF4444",
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
  },
  btnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  result: { color: "#22C55E", fontSize: 18 },
});
