import React, { useState } from 'react';
import styled from 'styled-components';
import { useApp } from '../context/AppContext';
import { languages } from '../data/languages';
import { OptionModalProps, Food, SelectedOption } from '../types';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 1rem;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 20px;
  max-width: 90vw;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
  position: relative;
`;

const ModalHeader = styled.div`
  padding: 2rem;
  border-bottom: 2px solid #e9ecef;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  color: #333;
  border-radius: 20px 20px 0 0;
`;

const ModalTitle = styled.h2`
  margin: 0;
  color: white;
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
  font-size: 1.8rem;
  cursor: pointer;
  color: #333;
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

const ModalBody = styled.div`
  padding: 2rem;
`;

const FoodImage = styled.img`
  width: 100%;
  height: 250px;
  object-fit: cover;
  border-radius: 16px;
  margin-bottom: 1.5rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
`;

const FoodName = styled.h3`
  margin: 0 0 1rem 0;
  color: #2c3e50;
  font-size: 1.6rem;
  font-weight: 600;
  
  @media (max-width: 768px) {
    font-size: 1.4rem;
  }
`;

const FoodDescription = styled.p`
  margin: 0 0 1.5rem 0;
  color: #6c757d;
  line-height: 1.5;
  font-size: 1.1rem;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const BasePrice = styled.div`
  font-size: 1.4rem;
  font-weight: bold;
  color: #e74c3c;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 12px;
  text-align: center;
  border: 2px solid #e9ecef;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
    padding: 1.2rem;
  }
`;

const OptionSection = styled.div`
  margin-bottom: 2rem;
`;

const OptionTitle = styled.h4`
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
  font-size: 1.3rem;
  font-weight: 600;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const OptionChoices = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const OptionChoice = styled.label`
  display: flex;
  align-items: center;
  padding: 1.2rem;
  border: 3px solid #e9ecef;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 60px;
  
  &:hover {
    border-color: #ffd700;
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(255, 215, 0, 0.2);
  }
  
  &.selected {
    border-color: #ffd700;
    background: #fff9c4;
    box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
  }
  
  @media (max-width: 768px) {
    padding: 1rem;
    min-height: 50px;
  }
`;

const RadioInput = styled.input`
  margin-right: 1rem;
  transform: scale(1.3);
  
  @media (max-width: 768px) {
    transform: scale(1.2);
  }
`;

const ChoiceInfo = styled.div`
  flex: 1;
`;

const ChoiceName = styled.span`
  font-weight: 600;
  color: #2c3e50;
  font-size: 1.1rem;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const ChoicePrice = styled.span`
  margin-left: 1rem;
  color: #e74c3c;
  font-weight: 600;
  font-size: 1rem;
  
  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`;

const QuantitySection = styled.div`
  margin-bottom: 2rem;
`;

const QuantityTitle = styled.h4`
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
  font-size: 1.3rem;
  font-weight: 600;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
`;

const QuantityButton = styled.button`
  width: 60px;
  height: 60px;
  border: 3px solid #e9ecef;
  background: white;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.8rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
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
    width: 50px;
    height: 50px;
    font-size: 1.5rem;
  }
`;

const QuantityDisplay = styled.span`
  font-size: 1.6rem;
  font-weight: bold;
  color: #2c3e50;
  min-width: 60px;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 1.4rem;
    min-width: 50px;
  }
`;

const TotalPrice = styled.div`
  font-size: 1.6rem;
  font-weight: bold;
  color: #e74c3c;
  text-align: center;
  margin-bottom: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 16px;
  border: 3px solid #e74c3c;
  
  @media (max-width: 768px) {
    font-size: 1.4rem;
    padding: 1.5rem;
  }
`;

const ModalFooter = styled.div`
  padding: 2rem;
  border-top: 2px solid #e9ecef;
  display: flex;
  gap: 1.5rem;
  background: #f8f9fa;
  border-radius: 0 0 20px 20px;
`;

const ActionButton = styled.button`
  flex: 1;
  padding: 1.5rem;
  border: none;
  border-radius: 12px;
  font-size: 1.3rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 60px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  }
  
  &.cancel {
    background: #6c757d;
    color: white;
    
    &:hover {
      background: #5a6268;
    }
  }
  
  &.add {
    background: #ffd700;
    color: #333;
    
    &:hover {
      background: #ffed4e;
      box-shadow: 0 6px 20px rgba(255, 215, 0, 0.4);
    }
  }
  
  @media (max-width: 768px) {
    padding: 1.2rem;
    font-size: 1.1rem;
    min-height: 50px;
  }
`;

const OptionModal: React.FC<OptionModalProps> = ({ food, onAddToCart, onClose }) => {
  const { state } = useApp();
  const t = languages[state.language];
  
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});
  const [quantity, setQuantity] = useState<number>(1);

  const handleOptionChange = (optionId: number, choiceId: number) => {
    setSelectedOptions(prev => ({
      ...prev,
      [optionId]: choiceId
    }));
  };

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const calculateTotalPrice = (): number => {
    let total = food.price;
    
    // 선택된 옵션들의 가격 추가
    Object.values(selectedOptions).forEach(choiceId => {
      food.options.forEach(option => {
        const choice = option.choices.find(c => c.id === choiceId);
        if (choice) {
          total += choice.price;
        }
      });
    });
    
    return total * quantity;
  };

  const handleAddToCart = () => {
    const selectedOptionsArray: SelectedOption[] = Object.entries(selectedOptions).map(([optionId, choiceId]) => {
      const option = food.options.find(opt => opt.id === parseInt(optionId));
      const choice = option?.choices.find(c => c.id === choiceId);
      if (!option || !choice) {
        throw new Error('Invalid option or choice');
      }
      return {
        optionId: parseInt(optionId),
        optionName: state.language === 'ko' ? option.name : option.nameEn,
        choiceId,
        choiceName: state.language === 'ko' ? choice.name : choice.nameEn,
        price: choice.price
      };
    });

    onAddToCart(food, selectedOptionsArray, quantity);
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={e => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>{t.selectOptions}</ModalTitle>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </ModalHeader>

        <ModalBody>
          <FoodImage src={food.image} alt={state.language === 'ko' ? food.name : food.nameEn} />
          <FoodName>
            {state.language === 'ko' ? food.name : food.nameEn}
          </FoodName>
          <FoodDescription>
            {state.language === 'ko' ? food.description : food.descriptionEn}
          </FoodDescription>
          <BasePrice>
            기본 가격: {food.price.toLocaleString()}원
          </BasePrice>

          {food.options.map(option => (
            <OptionSection key={option.id}>
              <OptionTitle>
                {state.language === 'ko' ? option.name : option.nameEn}
              </OptionTitle>
              <OptionChoices>
                {option.choices.map(choice => (
                  <OptionChoice
                    key={choice.id}
                    className={selectedOptions[option.id] === choice.id ? 'selected' : ''}
                  >
                    <RadioInput
                      type="radio"
                      name={`option-${option.id}`}
                      value={choice.id}
                      checked={selectedOptions[option.id] === choice.id}
                      onChange={() => handleOptionChange(option.id, choice.id)}
                    />
                    <ChoiceInfo>
                      <ChoiceName>
                        {state.language === 'ko' ? choice.name : choice.nameEn}
                      </ChoiceName>
                      {choice.price > 0 && (
                        <ChoicePrice>
                          (+{choice.price.toLocaleString()}원)
                        </ChoicePrice>
                      )}
                    </ChoiceInfo>
                  </OptionChoice>
                ))}
              </OptionChoices>
            </OptionSection>
          ))}

          <QuantitySection>
            <QuantityTitle>{t.quantity}</QuantityTitle>
            <QuantityControl>
              <QuantityButton
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
              >
                -
              </QuantityButton>
              <QuantityDisplay>{quantity}</QuantityDisplay>
              <QuantityButton
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= 10}
              >
                +
              </QuantityButton>
            </QuantityControl>
          </QuantitySection>

          <TotalPrice>
            총 금액: {calculateTotalPrice().toLocaleString()}원
          </TotalPrice>
        </ModalBody>

        <ModalFooter>
          <ActionButton className="cancel" onClick={onClose}>
            {t.cancel}
          </ActionButton>
          <ActionButton className="add" onClick={handleAddToCart}>
            {t.addToCart}
          </ActionButton>
        </ModalFooter>
      </ModalContent>
    </ModalOverlay>
  );
};

export default OptionModal;
