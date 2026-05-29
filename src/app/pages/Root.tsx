import { Outlet } from 'react-router';
import { Header } from '../components/Header';
import { Toaster } from '../components/ui/sonner';

export function Root() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-gray-900 text-white py-8 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-4">About Lost & Found</h3>
              <p className="text-gray-400 text-sm">
                A community platform helping people reunite with their lost belongings.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Browse Lost Items</li>
                <li>Browse Found Items</li>
                <li>Report Item</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <p className="text-gray-400 text-sm">
                support@lostandfound.com
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} Lost & Found Portal. All rights reserved.
          </div>
        </div>
      </footer>
      <Toaster />
    </div>
  );
}
