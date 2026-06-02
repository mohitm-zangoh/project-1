import { useState } from 'react'
import reactLogo from '.././assets/react.svg'
import viteLogo from '.././assets/vite.svg'
import heroImg from '.././assets/hero.png'
import './App.css'
import TodoPage from '.././components/todo'

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

const queryClient = new QueryClient()

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <div className="text-green-500">sample text</div> */}
      <QueryClientProvider client={queryClient}>
        <TodoPage />
      </QueryClientProvider>
    </>
  )
}

export default App
