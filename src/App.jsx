import './App.css'
import './mint-ui/mint.css'
import './mint-ui/mint-compat.css'
import Password from './components/Password'
import { MintThemeProvider } from './mint-ui'

function App() {
  return (
    <MintThemeProvider defaultTheme="dark">
      <Password />
    </MintThemeProvider>
  )
}

export default App
