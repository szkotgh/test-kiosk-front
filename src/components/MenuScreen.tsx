import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { languages } from '../data/languages';
import { categories, foods } from '../data/mockData';
import OptionModal from './OptionModal';
import Cart from './Cart';
import { MenuScreenProps, Category, Food, SelectedOption } from '../types';

const MenuContainer = styled.div`
  width: 100vw;
  height: 100vh;
  background: #f8f9fa;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-width: 1080px;
  max-height: 1920px;
  margin: 0 auto;
`;

const Header = styled.div`
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  color: #333;
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(255, 215, 0, 0.3);
  min-height: 80px;
`;

const HeaderTitle = styled.h1`
  margin: 0;
  font-size: 2rem;
  font-weight: 600;
  
  @media (max-width: 768px) {
    font-size: 1.6rem;
  }
`;

const BackButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  border: 3px solid rgba(255, 255, 255, 0.5);
  color: #333;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1.1rem;
  font-weight: 600;
  min-height: 50px;
  min-width: 100px;
  
  &:hover {
    background: rgba(255, 255, 255, 0.3);
    border-color: rgba(255, 255, 255, 0.7);
    transform: scale(1.05);
  }
  
  @media (max-width: 768px) {
    padding: 0.8rem 1.2rem;
    font-size: 1rem;
    min-height: 45px;
    min-width: 90px;
  }
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
`;

const CategorySection = styled.div`
  background: white;
  border-bottom: 2px solid #e9ecef;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 1.5rem;
  min-height: 200px;
  display: flex;
  gap: 1.5rem;
  align-items: center;
`;

const CategoryCard = styled.div<{ selected: boolean }>`
  background: white;
  border: 3px solid ${props => props.selected ? '#ffd700' : '#e9ecef'};
  border-radius: 16px;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 200px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  
  &:hover {
    border-color: #ffd700;
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(255, 215, 0, 0.2);
  }
  
  &.selected {
    border-color: #ffd700;
    background: #fff9c4;
    box-shadow: 0 6px 20px rgba(255, 215, 0, 0.3);
  }
`;

const CategoryImage = styled.img`
  width: 100%;
  height: 120px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 1rem;
`;

const CategoryName = styled.h3`
  margin: 0;
  text-align: center;
  color: #2c3e50;
  font-size: 1.2rem;
  font-weight: 600;
`;

const FoodSection = styled.div`
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
  background: #f8f9fa;
`;

const FoodGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 100%;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const FoodCard = styled.div`
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  }
`;

const FoodImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const FoodInfo = styled.div`
  padding: 2rem;
`;

const FoodName = styled.h3`
  margin: 0 0 1rem 0;
  color: #2c3e50;
  font-size: 1.5rem;
  font-weight: 600;
`;

const FoodDescription = styled.p`
  margin: 0 0 1.5rem 0;
  color: #6c757d;
  font-size: 1rem;
  line-height: 1.5;
`;

const FoodPrice = styled.div`
  font-size: 1.4rem;
  font-weight: bold;
  color: #e74c3c;
`;

const CartToggleButton = styled.button`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background: #ffd700;
  color: #333;
  border: none;
  border-radius: 50%;
  width: 80px;
  height: 80px;
  font-size: 1.5rem;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(255, 215, 0, 0.4);
  transition: all 0.3s ease;
  z-index: 100;
  
  &:hover {
    transform: scale(1.1);
    box-shadow: 0 8px 25px rgba(255, 215, 0, 0.5);
    background: #ffed4e;
  }
  
  @media (max-width: 768px) {
    width: 70px;
    height: 70px;
    font-size: 1.3rem;
    bottom: 1.5rem;
    right: 1.5rem;
  }
`;

const MenuScreen: React.FC<MenuScreenProps> = () => {
  const navigate = useNavigate();
  const { state, actions } = useApp();
  const t = languages[state.language];
  
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [showOptionModal, setShowOptionModal] = useState<boolean>(false);
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [showCart, setShowCart] = useState<boolean>(false);

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
    actions.setCurrentCategory(category);
  };

  const handleFoodSelect = (food: Food) => {
    setSelectedFood(food);
    setShowOptionModal(true);
  };

  const handleAddToCart = (food: Food, selectedOptions: SelectedOption[], quantity: number) => {
    const cartItem = {
      id: food.id,
      name: state.language === 'ko' ? food.name : food.nameEn,
      price: food.price,
      image: food.image,
      selectedOptions,
      quantity,
      totalPrice: (food.price + selectedOptions.reduce((sum, opt) => sum + opt.price, 0)) * quantity
    };
    
    actions.addToCart(cartItem);
    setShowOptionModal(false);
  };

  const handleBackToHome = () => {
    actions.clearCart();
    actions.setOrderType(null);
    navigate('/');
  };

  const filteredFoods = selectedCategory 
    ? foods.filter(food => food.categoryId === selectedCategory.id)
    : [];

  return (
    <MenuContainer>
      <Header>
        <HeaderTitle>
          {state.orderType === 'takeout' ? t.takeout : t.dineIn}
        </HeaderTitle>
        <BackButton onClick={handleBackToHome}>
          {t.back}
        </BackButton>
      </Header>

      <MainContent>
        <CategorySection>
          {categories.map(category => (
            <CategoryCard
              key={category.id}
              selected={selectedCategory?.id === category.id}
              onClick={() => handleCategorySelect(category)}
            >
              <CategoryImage 
                src={category.image} 
                alt={state.language === 'ko' ? category.name : category.nameEn} 
              />
              <CategoryName>
                {state.language === 'ko' ? category.name : category.nameEn}
              </CategoryName>
            </CategoryCard>
          ))}
        </CategorySection>

        <FoodSection>
          {selectedCategory && (
            <>
              <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#2c3e50' }}>
                {state.language === 'ko' ? selectedCategory.name : selectedCategory.nameEn}
              </h2>
              <FoodGrid>
                {filteredFoods.map(food => (
                  <FoodCard key={food.id} onClick={() => handleFoodSelect(food)}>
                    <FoodImage src={food.image} alt={state.language === 'ko' ? food.name : food.nameEn} />
                    <FoodInfo>
                      <FoodName>
                        {state.language === 'ko' ? food.name : food.nameEn}
                      </FoodName>
                      <FoodDescription>
                        {state.language === 'ko' ? food.description : food.descriptionEn}
                      </FoodDescription>
                      <FoodPrice>
                        {food.price.toLocaleString()}원
                      </FoodPrice>
                    </FoodInfo>
                  </FoodCard>
                ))}
              </FoodGrid>
            </>
          )}
        </FoodSection>
      </MainContent>

      {showOptionModal && selectedFood && (
        <OptionModal
          food={selectedFood}
          onAddToCart={handleAddToCart}
          onClose={() => setShowOptionModal(false)}
        />
      )}

      <CartToggleButton onClick={() => setShowCart(!showCart)}>
        🛒
      </CartToggleButton>

      <Cart 
        isVisible={showCart}
        onToggle={() => setShowCart(!showCart)}
        onCheckout={() => navigate('/payment')}
      />
    </MenuContainer>
  );
};

export default MenuScreen;
