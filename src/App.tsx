import Layout from "./components/Layout"
import AppRoutes from "./routes/AppRoutes"

function App() {
  const isDark = false;
  const toggleTheme = () => { };
  return <Layout isDark={isDark} onToggleTheme={toggleTheme}>
    <AppRoutes />
  </Layout>
}


export default App
