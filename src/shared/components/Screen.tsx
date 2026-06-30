import { SafeAreaView } from "react-native-safe-area-context";
import { ReactNode } from "react";

import { styles } from "./Screen.styles";

interface Props {
  children: ReactNode;
}

export default function Screen({
  children,
}: Props) {
  return (
    <SafeAreaView style={styles.container}>
      {children}
    </SafeAreaView>
  );
}