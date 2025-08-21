import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, AppAction, Language, OrderType, Category, CartItem } from '../types';

// 초기 상태
const initialState: AppState = {
  language: 'ko',
  cart: [],
  orderType: null,
  currentCategory: null
};

// 리듀서
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_LANGUAGE':
      return {
        ...state,
        language: action.payload
      };
    
    case 'ADD_TO_CART':
      const existingItemIndex = state.cart.findIndex(
        item => item.id === action.payload.id && 
        JSON.stringify(item.selectedOptions) === JSON.stringify(action.payload.selectedOptions)
      );
      
      if (existingItemIndex >= 0) {
        const updatedCart = [...state.cart];
        updatedCart[existingItemIndex].quantity += action.payload.quantity;
        return {
          ...state,
          cart: updatedCart
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, action.payload]
        };
      }
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter((_, index) => index !== action.payload)
      };
    
    case 'UPDATE_CART_ITEM':
      const updatedCart = [...state.cart];
      updatedCart[action.payload.index] = action.payload.item;
      return {
        ...state,
        cart: updatedCart
      };
    
    case 'CLEAR_CART':
      return {
        ...state,
        cart: []
      };
    
    case 'SET_ORDER_TYPE':
      return {
        ...state,
        orderType: action.payload
      };
    
    case 'SET_CURRENT_CATEGORY':
      return {
        ...state,
        currentCategory: action.payload
      };
    
    default:
      return state;
  }
};

// Context 생성
const AppContext = createContext<{
  state: AppState;
  actions: {
    setLanguage: (language: Language) => void;
    addToCart: (item: CartItem) => void;
    removeFromCart: (index: number) => void;
    updateCartItem: (index: number, item: CartItem) => void;
    clearCart: () => void;
    setOrderType: (orderType: OrderType | null) => void;
    setCurrentCategory: (category: Category | null) => void;
  };
} | undefined>(undefined);

// Provider 컴포넌트
interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const actions = {
    setLanguage: (language: Language) => {
      dispatch({ type: 'SET_LANGUAGE', payload: language });
    },
    
    addToCart: (item: CartItem) => {
      dispatch({ type: 'ADD_TO_CART', payload: item });
    },
    
    removeFromCart: (index: number) => {
      dispatch({ type: 'REMOVE_FROM_CART', payload: index });
    },
    
    updateCartItem: (index: number, item: CartItem) => {
      dispatch({ type: 'UPDATE_CART_ITEM', payload: { index, item } });
    },
    
    clearCart: () => {
      dispatch({ type: 'CLEAR_CART' });
    },
    
    setOrderType: (orderType: OrderType | null) => {
      dispatch({ type: 'SET_ORDER_TYPE', payload: orderType });
    },
    
    setCurrentCategory: (category: Category | null) => {
      dispatch({ type: 'SET_CURRENT_CATEGORY', payload: category });
    }
  };

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  );
};

// Hook
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
