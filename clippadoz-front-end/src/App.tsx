import Auth from './pages/Auth'
import Header from './components/Header'

function App() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-bg">
      <Header />
      <main className="flex flex-1 items-center justify-center p-4">
        <Auth />
      </main>
    </div>
  );
} 

export default App;