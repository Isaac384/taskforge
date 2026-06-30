import { useEffect } from "react";
import { PaperProvider } from "react-native-paper";

import AppNavigator from "./src/navigation/AppNavigator";
import { initializeDatabase } from "./src/database/database";

import { appTheme } from "./src/core/theme/theme";

export default function App() {
  useEffect(() => {
    initializeDatabase();
  }, []);

  return (
    <PaperProvider theme={appTheme}>
      <AppNavigator />
    </PaperProvider>
  );
}