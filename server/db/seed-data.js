'use strict';

// Placeholder seed data for local development and demos.
// Mirrors the categories that ship with the app (src/data/categories.ts).

const categories = [
  { id: 'carpenter', label: 'نجار', minPrice: 100 },
  { id: 'plumbing', label: 'سباكة', minPrice: 100 },
  { id: 'store', label: 'محلات', minPrice: 0 },
  { id: 'ac', label: 'تكييفات', minPrice: 150 },
  { id: 'electrician', label: 'كهربائي', minPrice: 100 },
  { id: 'painter', label: 'دهان', minPrice: 120 },
  { id: 'ceramic', label: 'سيراميك', minPrice: 120 },
  { id: 'blacksmith', label: 'حداد', minPrice: 100 },
];

// One demo account so the app screens have something to show after seeding.
// Clearly fake credentials; change or delete before any real deployment.
const demoUser = {
  name: 'مستخدم تجريبي',
  phone: '+201000000000',
  password: 'password123',
};

const demoRequests = [
  {
    categoryId: 'plumbing',
    details: 'تسريب في خلاط الحمام يحتاج إصلاح أو تغيير.',
    price: 250,
    orderStatus: 'current',
  },
  {
    categoryId: 'electrician',
    details: 'تركيب ٣ كشافات سقف في الصالة.',
    price: 300,
    orderStatus: 'completed',
  },
];

module.exports = { categories, demoUser, demoRequests };
