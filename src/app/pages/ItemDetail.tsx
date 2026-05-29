import { useParams, Link, useNavigate } from 'react-router';
import { useItems } from '../context/ItemsContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { MapPin, Calendar, User, Mail, Phone, ArrowLeft, Tag } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items } = useItems();
  const item = items.find((i) => i.id === id);

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl mb-4">Item Not Found</h1>
          <p className="text-gray-600 mb-6">The item you're looking for doesn't exist.</p>
          <Link to="/">
            <Button>Go Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <Button 
          variant="ghost" 
          className="mb-6"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="bg-white rounded-lg overflow-hidden border">
            <ImageWithFallback 
              src={item.imageUrl} 
              alt={item.title}
              className="w-full aspect-square object-cover"
            />
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-4xl">{item.title}</h1>
                <Badge 
                  variant={item.status === 'lost' ? 'destructive' : 'default'}
                  className="text-lg px-4 py-1"
                >
                  {item.status === 'lost' ? 'Lost' : 'Found'}
                </Badge>
              </div>
              <p className="text-gray-600 text-lg">{item.description}</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Item Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center">
                  <Tag className="h-5 w-5 mr-3 text-gray-500" />
                  <div>
                    <div className="text-sm text-gray-500">Category</div>
                    <div>{item.category}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-gray-500" />
                  <div>
                    <div className="text-sm text-gray-500">Location</div>
                    <div>{item.location}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-3 text-gray-500" />
                  <div>
                    <div className="text-sm text-gray-500">Date</div>
                    <div>{new Date(item.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center">
                  <User className="h-5 w-5 mr-3 text-gray-500" />
                  <div>
                    <div className="text-sm text-gray-500">Name</div>
                    <div>{item.contactName}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 mr-3 text-gray-500" />
                  <div>
                    <div className="text-sm text-gray-500">Email</div>
                    <a 
                      href={`mailto:${item.contactEmail}`}
                      className="text-blue-600 hover:underline"
                    >
                      {item.contactEmail}
                    </a>
                  </div>
                </div>
                {item.contactPhone && (
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 mr-3 text-gray-500" />
                    <div>
                      <div className="text-sm text-gray-500">Phone</div>
                      <a 
                        href={`tel:${item.contactPhone}`}
                        className="text-blue-600 hover:underline"
                      >
                        {item.contactPhone}
                      </a>
                    </div>
                  </div>
                )}
                <div className="pt-4">
                  <a href={`mailto:${item.contactEmail}`}>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      <Mail className="mr-2 h-4 w-4" />
                      Contact {item.status === 'lost' ? 'Owner' : 'Finder'}
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>

            <div className="text-sm text-gray-500">
              Posted on {new Date(item.createdAt).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}