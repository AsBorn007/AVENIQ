import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { QueryClient,QueryClientProvider } from '@tanstack/react-query'
import { WishListProvider } from './Context/WishlistContext.jsx'

const queryClient  =  new QueryClient()
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <WishListProvider>
        <App />
    </WishListProvider>
    </QueryClientProvider>
  </StrictMode>,
)
