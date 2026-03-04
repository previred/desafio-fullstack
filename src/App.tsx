import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { HomeScreen } from "./screens/HomeScreen"
import ThemeProvider from "./theme/ThemeProvider"
function App() {

  const queryClient = new QueryClient()
  return (
    <>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <HomeScreen />
        </QueryClientProvider>
      </ThemeProvider>
    </>
  )
}

export default App
