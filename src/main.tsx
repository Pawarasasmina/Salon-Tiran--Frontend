import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import App from './App';
import './styles.css';
import {LoyaltyProvider} from './lib/loyalty';
import { BusinessProvider } from './lib/business';

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 30_000 } } });
ReactDOM.createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}><BusinessProvider><BrowserRouter><LoyaltyProvider><App /></LoyaltyProvider><Toaster position="bottom-right" richColors /></BrowserRouter></BusinessProvider></QueryClientProvider>
);
