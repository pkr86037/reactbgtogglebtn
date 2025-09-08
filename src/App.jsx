import './App.css'
import { ThemeProvider,DataContext } from './ThemeContet'

function App() {


  return (
    <>
   <ThemeProvider>
   <DataContext />
   </ThemeProvider>
    </>
  )
}

export default App
