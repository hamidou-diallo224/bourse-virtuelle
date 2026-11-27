import { Provider } from "react-redux";
import { UserProvider } from "./src/context/UserContext";
import { store } from "./src/redux/store";
import HomeScreen from "./src/screens/HomeScreen";

export default function App() {
  return (
    <Provider store={store}>
      <UserProvider>
        <HomeScreen />
      </UserProvider>
    </Provider>
  );
}