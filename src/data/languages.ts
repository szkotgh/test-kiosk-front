import { Languages } from '../types';

export const languages: Languages = {
  ko: {
    // 첫 화면
    welcome: '키오스크에 오신 것을 환영합니다',
    takeout: '포장주문',
    dineIn: '매장식사',
    selectLanguage: '언어 선택',
    korean: '한국어',
    english: 'English',
    
    // 메뉴 화면
    selectCategory: '카테고리를 선택하세요',
    addToCart: '장바구니 담기',
    cancel: '취소',
    cart: '장바구니',
    totalPrice: '총 금액',
    checkout: '결제하기',
    quantity: '수량',
    remove: '삭제',
    options: '옵션',
    
    // 결제 화면
    payment: '결제',
    selectPaymentMethod: '결제 수단을 선택하세요',
    cardPayment: '카드결제',
    naverPay: '네이버페이',
    kakaoPay: '카카오페이',
    processPayment: '결제 진행',
    paymentSuccess: '결제 완료',
    paymentFailed: '결제 실패',
    receipt: '영수증',
    printReceipt: '영수증 출력',
    noReceipt: '영수증 미출력',
    waitingNumber: '대기번호',
    backToHome: '홈으로 돌아가기',
    
    // 옵션 모달
    selectOptions: '옵션을 선택하세요',
    
    // 장바구니
    cartEmpty: '장바구니가 비어있습니다',
    modifyOptions: '옵션 변경',
    
    // 공통
    loading: '로딩 중...',
    error: '오류가 발생했습니다',
    confirm: '확인',
    back: '뒤로'
  },
  en: {
    // First screen
    welcome: 'Welcome to Kiosk',
    takeout: 'Takeout',
    dineIn: 'Dine In',
    selectLanguage: 'Select Language',
    korean: '한국어',
    english: 'English',
    
    // Menu screen
    selectCategory: 'Please select a category',
    addToCart: 'Add to Cart',
    cancel: 'Cancel',
    cart: 'Cart',
    totalPrice: 'Total Price',
    checkout: 'Checkout',
    quantity: 'Quantity',
    remove: 'Remove',
    options: 'Options',
    
    // Payment screen
    payment: 'Payment',
    selectPaymentMethod: 'Please select a payment method',
    cardPayment: 'Card Payment',
    naverPay: 'Naver Pay',
    kakaoPay: 'Kakao Pay',
    processPayment: 'Process Payment',
    paymentSuccess: 'Payment Complete',
    paymentFailed: 'Payment Failed',
    receipt: 'Receipt',
    printReceipt: 'Print Receipt',
    noReceipt: 'No Receipt',
    waitingNumber: 'Waiting Number',
    backToHome: 'Back to Home',
    
    // Option modal
    selectOptions: 'Please select options',
    
    // Cart
    cartEmpty: 'Cart is empty',
    modifyOptions: 'Modify Options',
    
    // Common
    loading: 'Loading...',
    error: 'An error occurred',
    confirm: 'Confirm',
    back: 'Back'
  }
};
