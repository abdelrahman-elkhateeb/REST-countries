import Layout from "./components/Layout"
import { useTheme } from "./context/ThemeContext";
import AppRoutes from "./routes/AppRoutes"

function App() {
  const { isDark, toggleTheme } = useTheme();
  return <Layout isDark={isDark} onToggleTheme={toggleTheme}>
    <AppRoutes />
  </Layout>
}


export default App;
