import {
  MD3LightTheme,
  configureFonts,
} from "react-native-paper";

import { colors } from "./colors";

export const appTheme = {
  ...MD3LightTheme,

  colors: {
    ...MD3LightTheme.colors,

    primary: colors.primary,
    secondary: colors.secondary,

    background: colors.background,
    surface: colors.surface,

    error: colors.error,
  },

  fonts: configureFonts({
    config: {},
  }),
};