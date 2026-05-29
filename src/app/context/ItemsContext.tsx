import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Item } from '../types/item';
import { mockItems } from '../data/mockItems';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';

interface ItemsContextType {
  items: Item[];
  addItem: (item: Omit<Item, 'id' | 'createdAt'>) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
  loading: boolean;
}

const ItemsContext = createContext<ItemsContextType | undefined>(undefined);

const API_URL = `https://${projectId}.supabase.co/functions/v1/make-server-a7c89b68`;

export function ItemsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch items from server on mount
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await fetch(`${API_URL}/items`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch items: ${response.statusText}`);
      }

      const data = await response.json();

      // If no items exist, initialize with mock items
      if (!data.items || data.items.length === 0) {
        await initializeMockItems();
      } else {
        setItems(data.items);
      }
    } catch (error) {
      console.error('Error fetching items:', error);
      // Fallback to mock items on error
      setItems(mockItems);
    } finally {
      setLoading(false);
    }
  };

  const initializeMockItems = async () => {
    try {
      // Add all mock items to the database
      for (const item of mockItems) {
        await fetch(`${API_URL}/items`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(item),
        });
      }
      setItems(mockItems);
    } catch (error) {
      console.error('Error initializing mock items:', error);
      setItems(mockItems);
    }
  };

  const addItem = async (itemData: Omit<Item, 'id' | 'createdAt'>) => {
    const newItem: Item = {
      ...itemData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    try {
      const response = await fetch(`${API_URL}/items`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify(newItem),
      });

      if (!response.ok) {
        throw new Error(`Failed to add item: ${response.statusText}`);
      }

      const data = await response.json();
      setItems(prev => [data.item, ...prev]);
    } catch (error) {
      console.error('Error adding item:', error);
      throw error;
    }
  };

  const deleteItem = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/items/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to delete item: ${response.statusText}`);
      }

      setItems(prev => prev.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error deleting item:', error);
      throw error;
    }
  };

  return (
    <ItemsContext.Provider value={{ items, addItem, deleteItem, loading }}>
      {children}
    </ItemsContext.Provider>
  );
}

export function useItems() {
  const context = useContext(ItemsContext);
  if (!context) {
    throw new Error('useItems must be used within ItemsProvider');
  }
  return context;
}