import { Text, View } from "react-native";
import { Provider } from "react-redux";
import Navigation from "../src/navigation/Navigation";
import { store } from "../src/store/store";
export default function Index() {
  return (
    <Provider store={store}>
      <Navigation />
    </Provider>
    
  );
}
