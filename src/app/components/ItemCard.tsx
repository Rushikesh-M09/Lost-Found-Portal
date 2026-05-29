import { Link } from 'react-router';
import { Item } from '../types/item';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ItemCardProps {
  item: Item;
}

export function ItemCard({ item }: ItemCardProps) {
  return (
    <Link to={`/item/${item.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="aspect-video overflow-hidden bg-gray-100">
          <ImageWithFallback 
            src={item.imageUrl} 
            alt={item.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-lg line-clamp-1">{item.title}</h3>
            <Badge variant={item.status === 'lost' ? 'destructive' : 'default'}>
              {item.status === 'lost' ? 'Lost' : 'Found'}
            </Badge>
          </div>
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">{item.description}</p>
          <div className="space-y-1">
            <div className="flex items-center text-sm text-gray-500">
              <MapPin className="h-4 w-4 mr-1" />
              <span className="line-clamp-1">{item.location}</span>
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <Calendar className="h-4 w-4 mr-1" />
              <span>{new Date(item.date).toLocaleDateString()}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="px-4 py-3 bg-gray-50 border-t">
          <span className="text-xs text-gray-500">Category: {item.category}</span>
        </CardFooter>
      </Card>
    </Link>
  );
}
