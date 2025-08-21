import { Category, Food, PaymentMethod } from '../types';

export const categories: Category[] = [
  {
    id: 1,
    name: '햄버거',
    nameEn: 'Burgers',
    image: 'https://placehold.co/300x200/FF6B6B/FFFFFF?text=햄버거'
  },
  {
    id: 2,
    name: '음료',
    nameEn: 'Beverages',
    image: 'https://placehold.co/300x200/4ECDC4/FFFFFF?text=음료'
  },
  {
    id: 3,
    name: '사이드',
    nameEn: 'Sides',
    image: 'https://placehold.co/300x200/45B7D1/FFFFFF?text=사이드'
  },
  {
    id: 4,
    name: '디저트',
    nameEn: 'Desserts',
    image: 'https://placehold.co/300x200/96CEB4/FFFFFF?text=디저트'
  }
];

export const foods: Food[] = [
  {
    id: 1,
    categoryId: 1,
    name: '치즈버거',
    nameEn: 'Cheeseburger',
    price: 8000,
    image: 'https://placehold.co/400x300/FF6B6B/FFFFFF?text=치즈버거',
    description: '신선한 소고기 패티와 치즈가 조화로운 클래식 버거',
    descriptionEn: 'Classic burger with fresh beef patty and cheese',
    options: [
      {
        id: 1,
        name: '번 변경',
        nameEn: 'Bun Change',
        required: false,
        choices: [
          { id: 1, name: '일반 번', nameEn: 'Regular Bun', price: 0 },
          { id: 2, name: '버터번', nameEn: 'Butter Bun', price: 500 }
        ]
      },
      {
        id: 2,
        name: '패티 추가',
        nameEn: 'Add Patty',
        required: false,
        choices: [
          { id: 3, name: '계란후라이', nameEn: 'Fried Egg', price: 1000 },
          { id: 4, name: '양파 추가', nameEn: 'Add Onion', price: 500 }
        ]
      }
    ]
  },
  {
    id: 2,
    categoryId: 1,
    name: '불고기버거',
    nameEn: 'Bulgogi Burger',
    price: 9000,
    image: 'https://placehold.co/400x300/FF8E53/FFFFFF?text=불고기버거',
    description: '한국 전통 불고기 맛을 담은 특제 소스 버거',
    descriptionEn: 'Korean traditional bulgogi flavored burger with special sauce',
    options: [
      {
        id: 1,
        name: '번 변경',
        nameEn: 'Bun Change',
        required: false,
        choices: [
          { id: 1, name: '일반 번', nameEn: 'Regular Bun', price: 0 },
          { id: 2, name: '버터번', nameEn: 'Butter Bun', price: 500 }
        ]
      }
    ]
  },
  {
    id: 3,
    categoryId: 2,
    name: '콜라',
    nameEn: 'Cola',
    price: 2000,
    image: 'https://placehold.co/400x300/4ECDC4/FFFFFF?text=콜라',
    description: '시원한 콜라',
    descriptionEn: 'Refreshing cola',
    options: []
  },
  {
    id: 4,
    categoryId: 2,
    name: '아메리카노',
    nameEn: 'Americano',
    price: 3500,
    image: 'https://placehold.co/400x300/45B7D1/FFFFFF?text=아메리카노',
    description: '깊은 맛의 아메리카노',
    descriptionEn: 'Rich flavored americano',
    options: [
      {
        id: 3,
        name: '샷 추가',
        nameEn: 'Extra Shot',
        required: false,
        choices: [
          { id: 5, name: '샷 1개', nameEn: '1 Shot', price: 500 },
          { id: 6, name: '샷 2개', nameEn: '2 Shots', price: 1000 }
        ]
      }
    ]
  },
  {
    id: 5,
    categoryId: 3,
    name: '감자튀김',
    nameEn: 'French Fries',
    price: 3000,
    image: 'https://placehold.co/400x300/96CEB4/FFFFFF?text=감자튀김',
    description: '바삭한 감자튀김',
    descriptionEn: 'Crispy french fries',
    options: [
      {
        id: 4,
        name: '소스 선택',
        nameEn: 'Sauce Selection',
        required: false,
        choices: [
          { id: 7, name: '케찹', nameEn: 'Ketchup', price: 0 },
          { id: 8, name: '머스타드', nameEn: 'Mustard', price: 0 },
          { id: 9, name: '칠리소스', nameEn: 'Chili Sauce', price: 200 }
        ]
      }
    ]
  },
  {
    id: 6,
    categoryId: 4,
    name: '아이스크림',
    nameEn: 'Ice Cream',
    price: 2500,
    image: 'https://placehold.co/400x300/FFE66D/FFFFFF?text=아이스크림',
    description: '부드러운 바닐라 아이스크림',
    descriptionEn: 'Smooth vanilla ice cream',
    options: [
      {
        id: 5,
        name: '토핑 추가',
        nameEn: 'Add Topping',
        required: false,
        choices: [
          { id: 10, name: '초코칩', nameEn: 'Chocolate Chips', price: 300 },
          { id: 11, name: '딸기', nameEn: 'Strawberry', price: 500 }
        ]
      }
    ]
  }
];

export const paymentMethods: PaymentMethod[] = [
  {
    id: 1,
    name: '카드결제',
    nameEn: 'Card Payment',
    description: '삼성페이, 신용카드 등',
    descriptionEn: 'Samsung Pay, Credit Card, etc.',
    icon: '💳'
  },
  {
    id: 2,
    name: '네이버페이',
    nameEn: 'Naver Pay',
    description: '네이버페이로 간편결제',
    descriptionEn: 'Simple payment with Naver Pay',
    icon: '🟢'
  },
  {
    id: 3,
    name: '카카오페이',
    nameEn: 'Kakao Pay',
    description: '카카오페이로 간편결제',
    descriptionEn: 'Simple payment with Kakao Pay',
    icon: '🟡'
  }
];
