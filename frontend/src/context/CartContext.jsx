import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext();

const getStoredCart = () => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem('wefund_cart');
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(getStoredCart);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('wefund_cart', JSON.stringify(items));
    }
  }, [items]);

  const addToCart = (campaign, amount, options = {}) => {
    setItems((current) => {
      const existing = current.find((item) => item.campaignId === campaign._id || item.campaignId === campaign.id);
      if (existing) {
        return current.map((item) =>
          item.campaignId === existing.campaignId
            ? { ...item, amount: Number(item.amount) + Number(amount || 0), ...options }
            : item
        );
      }
      return [
        ...current,
        {
          campaignId: campaign._id || campaign.id,
          title: campaign.title,
          imageUrl: campaign.imageUrl,
          amount: Number(amount) || 0,
          donationType: options.donationType || 'one_time',
          message: options.message || '',
          anonymous: options.anonymous || false
        }
      ];
    });
  };

  const updateAmount = (campaignId, amount) => {
    setItems((current) => current.map((item) => (item.campaignId === campaignId ? { ...item, amount: Number(amount) } : item)));
  };

  const updateItem = (campaignId, payload) => {
    setItems((current) => current.map((item) => (item.campaignId === campaignId ? { ...item, ...payload } : item)));
  };

  const removeItem = (campaignId) => {
    setItems((current) => current.filter((item) => item.campaignId !== campaignId));
  };

  const clearCart = () => setItems([]);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + Number(item.amount || 0), 0), [items]);
  const platformFee = useMemo(() => Number((subtotal * 0.03).toFixed(2)), [subtotal]);
  const total = subtotal + platformFee;

  const value = {
    items,
    addToCart,
    updateAmount,
    updateItem,
    removeItem,
    clearCart,
    subtotal,
    platformFee,
    total,
    count: items.length
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
