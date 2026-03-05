import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { UsersContainer } from './containers';
import { ToastProvider } from './context/ToastContext';
import { Users, Shield } from 'lucide-react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1
    }
  }
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
      <div className="min-h-screen bg-[var(--bg-main)]">
        <header className="bg-[var(--bg-card)] border-b border-[var(--border)] sticky top-0 z-50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 sm:h-20">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] shadow-lg">
                  <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-tight">
                    Portal Usuarios
                  </h1>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] hidden sm:block">
                    Sistema de Gestion
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-[var(--bg-main)] rounded-full">
                  <span className="w-2 h-2 bg-[var(--success)] rounded-full animate-pulse"></span>
                  <span className="text-xs font-medium text-[var(--text-secondary)]">Sistema activo</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[var(--primary-light)] to-[var(--primary)] flex items-center justify-center">
                    <Users className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="mb-6 sm:mb-8 animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Administracion de Usuarios
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-1">
              Gestiona los usuarios registrados en el sistema
            </p>
          </div>
          <UsersContainer />
        </main>
        
        <footer className="border-t border-[var(--border)] bg-[var(--bg-card)] mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <p className="text-xs text-[var(--text-muted)] text-center">
              Sistema de Gestion de Usuarios - Previred
            </p>
          </div>
        </footer>
      </div>
      <ReactQueryDevtools initialIsOpen={false} />
      </ToastProvider>
    </QueryClientProvider>
  );
}

export default App;
