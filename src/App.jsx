import EmojiDetector from "./components/EmojiDetector";
import Header from "./components/Header";
import Footer from "./components/Footer";

 

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
  {/* Header */}
  <Header />

  {/* Main Content */}
  <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
    <EmojiDetector />
  </main>

  {/* Footer */}
  <Footer />
</div>

  );
}
