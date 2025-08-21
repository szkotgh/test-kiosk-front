import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { languages } from '../data/languages';
import { paymentMethods } from '../data/mockData';
import { PaymentScreenProps, PaymentMethod, PaymentResult } from '../types';

const PaymentContainer = styled.div`
  width: 100vw;
  height: 100vh;
  background: #f8f9fa;
  display: flex;
  flex-direction: column;
  max-width: 1080px;
  max-height: 1920px;
  margin: 0 auto;
  overflow: hidden;
`;

const Header = styled.div`
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  color: #333;
  padding: 2rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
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
  background: rgba(255, 255, 255, 0.3);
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
    background: rgba(255, 255, 255, 0.5);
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
  flex: 1;
  padding: 2rem;
  max-width: 100%;
  overflow-y: auto;
`;

const OrderSummary = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
`;

const SummaryTitle = styled.h2`
  margin: 0 0 2rem 0;
  color: #2c3e50;
  border-bottom: 3px solid #e9ecef;
  padding-bottom: 1.5rem;
  font-size: 1.8rem;
  font-weight: 600;
  
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const OrderItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 0;
  border-bottom: 2px solid #f1f3f4;
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: 768px) {
    padding: 1.2rem 0;
  }
`;

const ItemInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    width: 60px;
    height: 60px;
  }
`;

const ItemDetails = styled.div`
  flex: 1;
`;

const ItemName = styled.h4`
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
  font-size: 1.3rem;
  font-weight: 600;
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const ItemOptions = styled.div`
  font-size: 1rem;
  color: #6c757d;
  background: #f8f9fa;
  padding: 0.8rem;
  border-radius: 8px;
  border-left: 3px solid #3498db;
  
  @media (max-width: 768px) {
    font-size: 0.9rem;
    padding: 0.6rem;
  }
`;

const ItemPrice = styled.div`
  font-weight: bold;
  color: #e74c3c;
  font-size: 1.2rem;
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const TotalSection = styled.div`
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 16px;
  padding: 2rem;
  margin-top: 1.5rem;
  text-align: center;
  border: 3px solid #e74c3c;
  
  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`;

const TotalAmount = styled.div`
  font-size: 1.8rem;
  font-weight: bold;
  color: #e74c3c;
  
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const PaymentMethodsSection = styled.div`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
`;

const PaymentTitle = styled.h2`
  margin: 0 0 2rem 0;
  color: #2c3e50;
  font-size: 1.8rem;
  font-weight: 600;
  
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const PaymentMethodGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const PaymentMethodCard = styled.div<{ selected: boolean }>`
  border: 3px solid ${props => props.selected ? '#ffd700' : '#e9ecef'};
  border-radius: 16px;
  padding: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${props => props.selected ? '#fff9c4' : 'white'};
  text-align: center;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  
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
  
  @media (max-width: 768px) {
    padding: 1.5rem;
    min-height: 150px;
  }
`;

const PaymentIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1.5rem;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }
`;

const PaymentName = styled.h3`
  margin: 0 0 1rem 0;
  color: #2c3e50;
  text-align: center;
  font-size: 1.4rem;
  font-weight: 600;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const PaymentDescription = styled.p`
  margin: 0;
  color: #6c757d;
  font-size: 1rem;
  text-align: center;
  line-height: 1.5;
  
  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`;

const ProcessPaymentButton = styled.button`
  width: 100%;
  padding: 2rem;
  background: #ffd700;
  color: #333;
  border: none;
  border-radius: 16px;
  font-size: 1.6rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 80px;
  box-shadow: 0 6px 20px rgba(255, 215, 0, 0.4);
  
  &:hover {
    background: #ffed4e;
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(255, 215, 0, 0.5);
  }
  
  &:disabled {
    background: #6c757d;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
  
  @media (max-width: 768px) {
    padding: 1.5rem;
    font-size: 1.4rem;
    min-height: 60px;
  }
`;

const LoadingOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  z-index: 1000;
`;

const LoadingSpinner = styled.div`
  width: 80px;
  height: 80px;
  border: 5px solid #f3f3f3;
  border-top: 5px solid #3498db;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 2rem;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  @media (max-width: 768px) {
    width: 60px;
    height: 60px;
    border-width: 4px;
    margin-bottom: 1.5rem;
  }
`;

const PaymentScreen: React.FC<PaymentScreenProps> = () => {
  const navigate = useNavigate();
  const { state, actions } = useApp();
  const t = languages[state.language];
  
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [paymentResult, setPaymentResult] = useState<PaymentResult | null>(null);

  const handleBackToMenu = () => {
    navigate('/menu');
  };

  const handlePaymentMethodSelect = (method: PaymentMethod) => {
    setSelectedPaymentMethod(method);
  };

  const handleProcessPayment = async () => {
    if (!selectedPaymentMethod) return;
    
    setIsProcessing(true);
    
    // 가짜 결제 처리 (실제로는 VAN사와 통신)
    try {
      await new Promise(resolve => setTimeout(resolve, 3000)); // 3초 대기
      
      // 90% 확률로 성공
      const isSuccess = Math.random() > 0.1;
      
      if (isSuccess) {
        setPaymentResult({
          success: true,
          message: '결제가 성공적으로 완료되었습니다.',
          transactionId: 'TXN' + Date.now()
        });
      } else {
        setPaymentResult({
          success: false,
          message: '결제에 실패했습니다. 다시 시도해주세요.'
        });
      }
    } catch (error) {
      setPaymentResult({
        success: false,
        message: '결제 처리 중 오류가 발생했습니다.'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBackToHome = () => {
    actions.clearCart();
    actions.setOrderType(null);
    navigate('/');
  };

  const calculateTotalPrice = (): number => {
    return state.cart.reduce((total, item) => total + item.totalPrice, 0);
  };

  if (paymentResult) {
    return (
      <PaymentContainer>
        <Header>
          <HeaderTitle>
            {paymentResult.success ? t.paymentSuccess : t.paymentFailed}
          </HeaderTitle>
        </Header>
        
        <MainContent>
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <div style={{ fontSize: '5rem', marginBottom: '3rem' }}>
              {paymentResult.success ? '✅' : '❌'}
            </div>
            <h2 style={{ 
              color: paymentResult.success ? '#28a745' : '#dc3545',
              fontSize: '2rem',
              marginBottom: '2rem',
              fontWeight: '600'
            }}>
              {paymentResult.message}
            </h2>
            
            {paymentResult.success && (
              <div style={{ 
                margin: '3rem 0', 
                padding: '2rem', 
                background: '#f8f9fa', 
                borderRadius: '16px',
                border: '3px solid #28a745',
                fontSize: '1.2rem'
              }}>
                <p style={{ marginBottom: '1rem' }}><strong>거래번호:</strong> {paymentResult.transactionId}</p>
                <p style={{ marginBottom: '1rem' }}><strong>주문 유형:</strong> {state.orderType === 'takeout' ? t.takeout : t.dineIn}</p>
                <p><strong>총 금액:</strong> {calculateTotalPrice().toLocaleString()}원</p>
              </div>
            )}
            
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column',
              gap: '1rem', 
              justifyContent: 'center', 
              marginTop: '3rem',
              maxWidth: '400px',
              margin: '3rem auto 0'
            }}>
              {paymentResult.success && (
                <>
                  <button style={{
                    padding: '1.5rem 2rem',
                    background: '#3498db',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontSize: '1.2rem',
                    fontWeight: '600',
                    minHeight: '60px'
                  }}>
                    {t.printReceipt}
                  </button>
                  <button style={{
                    padding: '1.5rem 2rem',
                    background: '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontSize: '1.2rem',
                    fontWeight: '600',
                    minHeight: '60px'
                  }}>
                    {t.noReceipt}
                  </button>
                </>
              )}
              
              <button style={{
                padding: '1.5rem 2rem',
                background: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '1.2rem',
                fontWeight: '600',
                minHeight: '60px'
              }} onClick={handleBackToHome}>
                {t.backToHome}
              </button>
            </div>
          </div>
        </MainContent>
      </PaymentContainer>
    );
  }

  return (
    <PaymentContainer>
      <Header>
        <HeaderTitle>{t.payment}</HeaderTitle>
        <BackButton onClick={handleBackToMenu}>
          {t.back}
        </BackButton>
      </Header>

      <MainContent>
        <OrderSummary>
          <SummaryTitle>주문 내역</SummaryTitle>
          {state.cart.map((item, index) => (
            <OrderItem key={`${item.id}-${index}`}>
              <ItemInfo>
                <ItemImage src={item.image} alt={item.name} />
                <ItemDetails>
                  <ItemName>{item.name}</ItemName>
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
                </ItemDetails>
              </ItemInfo>
              <ItemPrice>
                {item.totalPrice.toLocaleString()}원
              </ItemPrice>
            </OrderItem>
          ))}
          
          <TotalSection>
            <TotalAmount>
              총 결제 금액: {calculateTotalPrice().toLocaleString()}원
            </TotalAmount>
          </TotalSection>
        </OrderSummary>

        <PaymentMethodsSection>
          <PaymentTitle>{t.selectPaymentMethod}</PaymentTitle>
          <PaymentMethodGrid>
            {paymentMethods.map(method => (
              <PaymentMethodCard
                key={method.id}
                selected={selectedPaymentMethod?.id === method.id}
                onClick={() => handlePaymentMethodSelect(method)}
              >
                <PaymentIcon>{method.icon}</PaymentIcon>
                <PaymentName>
                  {state.language === 'ko' ? method.name : method.nameEn}
                </PaymentName>
                <PaymentDescription>
                  {state.language === 'ko' ? method.description : method.descriptionEn}
                </PaymentDescription>
              </PaymentMethodCard>
            ))}
          </PaymentMethodGrid>
        </PaymentMethodsSection>

        <ProcessPaymentButton
          disabled={!selectedPaymentMethod || isProcessing}
          onClick={handleProcessPayment}
        >
          {isProcessing ? t.loading : t.processPayment}
        </ProcessPaymentButton>
      </MainContent>

      {isProcessing && (
        <LoadingOverlay>
          <LoadingSpinner />
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>결제 처리 중...</h2>
          <p style={{ fontSize: '1.2rem' }}>잠시만 기다려주세요.</p>
        </LoadingOverlay>
      )}
    </PaymentContainer>
  );
};

export default PaymentScreen;
