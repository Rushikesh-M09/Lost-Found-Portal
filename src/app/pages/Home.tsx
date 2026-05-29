import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Search, Package, Shield, Clock, Handshake } from 'lucide-react';
import { useItems } from '../context/ItemsContext';
import { ItemCard } from '../components/ItemCard';

export function Home() {
  const { items, loading } = useItems();
  const recentItems = items.slice(0, 4);
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl mb-6">Lost Something? Found Something?</h1>
            <p className="text-xl mb-8 text-blue-100">
              Connect lost items with their owners. Our community-driven platform makes it easy to report and find lost belongings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/lost">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white">
                  <Search className="mr-2 h-5 w-5" />
                  Browse Lost Items
                </Button>
              </Link>
              <Link to="/found">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white">
                  <Package className="mr-2 h-5 w-5" />
                  Browse Found Items
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl mb-2">Report Item</h3>
                <p className="text-gray-600">
                  Create a detailed listing of your lost or found item with photos and description.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl mb-2">Search & Match</h3>
                <p className="text-gray-600">
                  Browse through listings to find your lost item or match found items with their owners.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl mb-2">Connect Safely</h3>
                <p className="text-gray-600">
                  Contact item owners securely through our platform to arrange returns.
                </p>
              </CardContent>
            </Card>
             <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Handshake className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl mb-2">Colaborate</h3>
                <p className="text-gray-600">
                  "Spend less time searching, and more time serving.", A successful recovery builds incredible brand loyalty.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Recent Items */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl">Recent Items</h2>
            <Link to="/lost">
              <Button variant="outline">View All</Button>
            </Link>
          </div>
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Loading items...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <Clock className="h-16 w-16 mx-auto mb-4" />
          <h2 className="text-3xl mb-4">Every Second Counts</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            The sooner you report, the better the chances of reuniting items with their owners.
          </p>
          <Link to="/report">
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white">
              Report an Item Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}