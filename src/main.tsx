import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './ui/styles/index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
// import { DependencyProvider, dependencies } from './infrastructure/injection.tsx';


// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 3,
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        {/* <DependencyProvider dependencies={dependencies}> */}
          <App />
        {/* </DependencyProvider> */}
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
)
