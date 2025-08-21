import React from 'react';
import styled from 'styled-components';
import { useApp } from '../context/AppContext';
import { languages } from '../data/languages';
import { CartProps } from '../types';

const CartContainer = styled.div<{ isVisible: boolean }>`
  position: fixed;
  bottom: ${props => props.isVisible ? '0' : '-100vh'};
  left: 0;
  width: 100vw;
  height: 60vh;
  background: white;
  box-shadow: 0 -8px 25px rgba(0, 0, 0, 0.15);
  transition: bottom 0.3s ease;
  z-index: 999;
  display: flex;
  flex-direction: column;
  border-radius: 20px 20px 0 0;
  
  @media (max-width: 768px) {
    height: 70vh;
  }
`;

const CartHeader = styled.div`
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  color: #333;
  padding: 2rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 80px;
  border-radius: 20px 20px 0 0;
`;

const CartTitle = styled.h2`
  margin: 0;
  font-size: 1.8rem;
  font-weight: 600;
  
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const CloseButton = styled.button`
  background: rgba(255, 255, 255, 0.3);
  border: 3px solid rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  width: 50px;
  height: 50px;
  color: #333;
  font-size: 1.8rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  font-weight: bold;
  
  &:hover {
    background: rgba(255, 255, 255, 0.5);
    border-color: rgba(255, 255, 255, 0.7);
    transform: scale(1.1);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  }
  
  @media (max-width: 768px) {
    width: 45px;
    height: 45px;
    font-size: 1.5rem;
  }
`;

const CartToggle = styled.button<{ isVisible: boolean }>`
  position: fixed;
  right: 2rem;
  bottom: 2rem;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #ffd700;
  color: #333;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  box-shadow: 0 8px 25px rgba(255, 215, 0, 0.4);
  transition: all 0.3s ease;
  z-index: 998;
  
  &:hover {
    transform: scale(1.1);
    box-shadow: 0 10px 30px rgba(255, 215, 0, 0.5);
    background: #ffed4e;
  }
  
  ${props => props.isVisible && `
    bottom: 60vh;
    
    @media (max-width: 768px) {
      bottom: 70vh;
    }
  `}
  
  @media (max-width: 768px) {
    width: 70px;
    height: 70px;
    font-size: 1.8rem;
    right: 1.5rem;
    bottom: 1.5rem;
  }
`;

const CartBadge = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  background: #f39c12;
  color: white;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  border: 2px solid white;
  
  @media (max-width: 768px) {
    width: 24px;
    height: 24px;
    font-size: 0.9rem;
  }
`;

const CartContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 2rem;
  background: #f8f9fa;
`;

const CartEmpty = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #6c757d;
  
  h3 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }
  
  @media (max-width: 768px) {
    padding: 3rem 1.5rem;
    
    h3 {
      font-size: 1.3rem;
    }
  }
`;

const CartItem = styled.div`
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  border: 2px solid #e9ecef;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
  }
  
  @media (max-width: 768px) {
    padding: 1.2rem;
    margin-bottom: 1.2rem;
  }
`;

const ItemHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
`;

const ItemImage = styled.img`
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 12px;
  margin-right: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    width: 60px;
    height: 60px;
    margin-right: 1.2rem;
  }
`;

const ItemInfo = styled.div`
  flex: 1;
`;

const ItemName = styled.h4`
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
  font-size: 1.2rem;
  font-weight: 600;
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const ItemPrice = styled.div`
  color: #e74c3c;
  font-weight: 600;
  font-size: 1.1rem;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const ItemOptions = styled.div`
  margin: 1rem 0;
  font-size: 0.95rem;
  color: #6c757d;
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 8px;
  border-left: 3px solid #3498db;
  
  @media (max-width: 768px) {
    font-size: 0.9rem;
    padding: 0.8rem;
  }
`;

const ItemQuantity = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 1rem;
`;

const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const QuantityButton = styled.button`
  width: 45px;
  height: 45px;
  border: 2px solid #e9ecef;
  background: white;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: bold;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #3498db;
    color: #3498db;
    transform: scale(1.1);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
  
  @media (max-width: 768px) {
    width: 40px;
    height: 40px;
    font-size: 1.1rem;
  }
`;

const QuantityDisplay = styled.span`
  font-weight: bold;
  color: #2c3e50;
  min-width: 45px;
  text-align: center;
  font-size: 1.2rem;
  
  @media (max-width: 768px) {
    min-width: 40px;
    font-size: 1.1rem;
  }
`;

const RemoveButton = styled.button`
  background: #dc3545;
  color: white;
  border: none;
  padding: 0.8rem 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    background: #c82333;
    transform: scale(1.05);
  }
  
  @media (max-width: 768px) {
    padding: 0.6rem 1rem;
    font-size: 0.9rem;
  }
`;

const CartFooter = styled.div`
  background: white;
  padding: 2rem;
  border-top: 2px solid #e9ecef;
  box-shadow: 0 -4px 15px rgba(0, 0, 0, 0.08);
`;

const TotalPrice = styled.div`
  font-size: 1.8rem;
  font-weight: bold;
  color: #e74c3c;
  text-align: center;
  margin-bottom: 1.5rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 12px;
  border: 2px solid #e74c3c;
  
  @media (max-width: 768px) {
    font-size: 1.5rem;
    padding: 1.2rem;
  }
`;

const CheckoutButton = styled.button`
  width: 100%;
  padding: 1.5rem;
  background: #ffd700;
  color: #333;
  border: none;
  border-radius: 12px;
  font-size: 1.4rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 60px;
  
  &:hover {
    background: #ffed4e;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(255, 215, 0, 0.4);
  }
  
  &:disabled {
    background: #6c757d;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  @media (max-width: 768px) {
    padding: 1.2rem;
    font-size: 1.2rem;
    min-height: 50px;
  }
`;

const Cart: React.FC<CartProps> = ({ isVisible, onToggle, onCheckout }) => {
  const { state, actions } = useApp();
  const t = languages[state.language];

  const handleQuantityChange = (index: number, change: number) => {
    const item = state.cart[index];
    const newQuantity = item.quantity + change;
    
    if (newQuantity >= 1 && newQuantity <= 10) {
      const updatedItem = {
        ...item,
        quantity: newQuantity,
        totalPrice: (item.price + item.selectedOptions.reduce((sum, opt) => sum + opt.price, 0)) * newQuantity
      };
      actions.updateCartItem(index, updatedItem);
    }
  };

  const handleRemoveItem = (index: number) => {
    actions.removeFromCart(index);
  };

  const calculateTotalPrice = (): number => {
    return state.cart.reduce((total, item) => total + item.totalPrice, 0);
  };

  const itemCount = state.cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <CartToggle isVisible={isVisible} onClick={onToggle}>
        🛒
        {itemCount > 0 && <CartBadge>{itemCount}</CartBadge>}
      </CartToggle>

      <CartContainer isVisible={isVisible}>
        <CartHeader>
          <CartTitle>{t.cart}</CartTitle>
          <CloseButton onClick={onToggle}>&times;</CloseButton>
        </CartHeader>

        <CartContent>
          {state.cart.length === 0 ? (
            <CartEmpty>
              <h3>{t.cartEmpty}</h3>
            </CartEmpty>
          ) : (
            state.cart.map((item, index) => (
              <CartItem key={`${item.id}-${index}`}>
                <ItemHeader>
                  <ItemImage src={item.image} alt={item.name} />
                  <ItemInfo>
                    <ItemName>{item.name}</ItemName>
                    <ItemPrice>
                      {item.totalPrice.toLocaleString()}원
                    </ItemPrice>
                  </ItemInfo>
                </ItemHeader>

                {item.selectedOptions.length > 0 && (
                  <ItemOptions>
                    {item.selectedOptions.map((option, optIndex) => (
                      <div key={optIndex}>
                        {option.optionName}: {option.choiceName}
                        {option.price > 0 && ` (+${option.price.toLocaleString()}원)`}
                      </div>
                    ))}
                  </ItemOptions>
                )}

                <ItemQuantity>
                  <QuantityControl>
                    <QuantityButton
                      onClick={() => handleQuantityChange(index, -1)}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </QuantityButton>
                    <QuantityDisplay>{item.quantity}</QuantityDisplay>
                    <QuantityButton
                      onClick={() => handleQuantityChange(index, 1)}
                      disabled={item.quantity >= 10}
                    >
                      +
                    </QuantityButton>
                  </QuantityControl>
                  <RemoveButton onClick={() => handleRemoveItem(index)}>
                    {t.remove}
                  </RemoveButton>
                </ItemQuantity>
              </CartItem>
            ))
          )}
        </CartContent>

        {state.cart.length > 0 && (
          <CartFooter>
            <TotalPrice>
              {t.totalPrice}: {calculateTotalPrice().toLocaleString()}원
            </TotalPrice>
            <CheckoutButton onClick={onCheckout}>
              {t.checkout}
            </CheckoutButton>
          </CartFooter>
        )}
      </CartContainer>
    </>
  );
};

export default Cart;
