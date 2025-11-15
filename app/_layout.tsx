import { useColorScheme } from "@/hooks/use-color-scheme";
import AuthenticatedTabs from "@/navigation/AuthenticatedTabs";
import PublicRoutes from "@/navigation/PublicRoutes";
import { AuthProvider } from "@/providers/AuthProvider";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";

import "react-native-reanimated";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AuthProvider>
        <AuthenticatedTabs />
        <PublicRoutes />
      </AuthProvider>
    </ThemeProvider>
  );
}
