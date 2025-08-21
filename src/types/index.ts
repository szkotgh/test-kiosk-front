// 카테고리 타입
export interface Category {
  id: number;
  name: string;
  nameEn: string;
  image: string;
}

// 음식 옵션 선택 타입
export interface FoodOptionChoice {
  id: number;
  name: string;
  nameEn: string;
  price: number;
}

// 음식 옵션 타입
export interface FoodOption {
  id: number;
  name: string;
  nameEn: string;
  required: boolean;
  choices: FoodOptionChoice[];
}

// 음식 타입
export interface Food {
  id: number;
  categoryId: number;
  name: string;
  nameEn: string;
  price: number;
  image: string;
  description: string;
  descriptionEn: string;
  options: FoodOption[];
}

// 결제 수단 타입
export interface PaymentMethod {
  id: number;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  icon: string;
}

// 장바구니 아이템의 선택된 옵션 타입
export interface SelectedOption {
  optionId: number;
  optionName: string;
  choiceId: number;
  choiceName: string;
  price: number;
}

// 장바구니 아이템 타입
export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  selectedOptions: SelectedOption[];
  quantity: number;
  totalPrice: number;
}

// 주문 타입
export type OrderType = 'takeout' | 'dineIn';

// 언어 타입
export type Language = 'ko' | 'en';

// 앱 상태 타입
export interface AppState {
  language: Language;
  cart: CartItem[];
  orderType: OrderType | null;
  currentCategory: Category | null;
}

// 액션 타입
export type AppAction =
  | { type: 'SET_LANGUAGE'; payload: Language }
  | { type: 'ADD_TO_CART'; payload: CartItem }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'UPDATE_CART_ITEM'; payload: { index: number; item: CartItem } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_ORDER_TYPE'; payload: OrderType | null }
  | { type: 'SET_CURRENT_CATEGORY'; payload: Category | null };

// 언어 객체 타입
export interface LanguageStrings {
  // 첫 화면
  welcome: string;
  takeout: string;
  dineIn: string;
  selectLanguage: string;
  korean: string;
  english: string;
  
  // 메뉴 화면
  selectCategory: string;
  addToCart: string;
  cancel: string;
  cart: string;
  totalPrice: string;
  checkout: string;
  quantity: string;
  remove: string;
  options: string;
  
  // 결제 화면
  payment: string;
  selectPaymentMethod: string;
  cardPayment: string;
  naverPay: string;
  kakaoPay: string;
  processPayment: string;
  paymentSuccess: string;
  paymentFailed: string;
  receipt: string;
  printReceipt: string;
  noReceipt: string;
  waitingNumber: string;
  backToHome: string;
  
  // 옵션 모달
  selectOptions: string;
  
  // 장바구니
  cartEmpty: string;
  modifyOptions: string;
  
  // 공통
  loading: string;
  error: string;
  confirm: string;
  back: string;
}

// 언어 객체 타입
export interface Languages {
  ko: LanguageStrings;
  en: LanguageStrings;
}

// 결제 결과 타입
export interface PaymentResult {
  success: boolean;
  message: string;
  transactionId?: string;
}

// 컴포넌트 Props 타입들
export interface WelcomeScreenProps {}

export interface MenuScreenProps {}

export interface OptionModalProps {
  food: Food;
  onAddToCart: (food: Food, selectedOptions: SelectedOption[], quantity: number) => void;
  onClose: () => void;
}

export interface CartProps {
  isVisible: boolean;
  onToggle: () => void;
  onCheckout: () => void;
}

export interface PaymentScreenProps {}
