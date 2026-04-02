const foodItems = [

/* ---------------- BURGER (1-10) ---------------- */
{ id: 1, foodName: "Veg Burger", foodImage: "https://images.unsplash.com/photo-1550547660-d9450f859349", foodCategory: "burger", foodType: "veg", price: 120 },
{ id: 2, foodName: "Chicken Burger", foodImage: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd", foodCategory: "burger", foodType: "nonveg", price: 150 },
{ id: 3, foodName: "Veg Burger", foodImage: "https://images.unsplash.com/photo-1550547660-d9450f859349", foodCategory: "burger", foodType: "veg", price: 130 },
{ id: 4, foodName: "Chicken Burger", foodImage: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd", foodCategory: "burger", foodType: "nonveg", price: 160 },
{ id: 5, foodName: "Veg Burger", foodImage: "https://images.unsplash.com/photo-1550547660-d9450f859349", foodCategory: "burger", foodType: "veg", price: 140 },
{ id: 6, foodName: "Chicken Burger", foodImage: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd", foodCategory: "burger", foodType: "nonveg", price: 170 },
{ id: 7, foodName: "Veg Burger", foodImage: "https://images.unsplash.com/photo-1550547660-d9450f859349", foodCategory: "burger", foodType: "veg", price: 150 },
{ id: 8, foodName: "Chicken Burger", foodImage: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd", foodCategory: "burger", foodType: "nonveg", price: 180 },
{ id: 9, foodName: "Veg Burger", foodImage: "https://images.unsplash.com/photo-1550547660-d9450f859349", foodCategory: "burger", foodType: "veg", price: 160 },
{ id: 10, foodName: "Chicken Burger", foodImage: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd", foodCategory: "burger", foodType: "nonveg", price: 190 },

/* ---------------- PIZZA (11-20) ---------------- */
{ id: 11, foodName: "Veg Pizza", foodImage: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3", foodCategory: "pizza", foodType: "veg", price: 220 },
{ id: 12, foodName: "Chicken Pizza", foodImage: "https://images.unsplash.com/photo-1594007654729-407eedc4be65", foodCategory: "pizza", foodType: "nonveg", price: 260 },
{ id: 13, foodName: "Veg Pizza", foodImage: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3", foodCategory: "pizza", foodType: "veg", price: 230 },
{ id: 14, foodName: "Chicken Pizza", foodImage: "https://images.unsplash.com/photo-1594007654729-407eedc4be65", foodCategory: "pizza", foodType: "nonveg", price: 270 },
{ id: 15, foodName: "Veg Pizza", foodImage: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3", foodCategory: "pizza", foodType: "veg", price: 240 },
{ id: 16, foodName: "Chicken Pizza", foodImage: "https://images.unsplash.com/photo-1594007654729-407eedc4be65", foodCategory: "pizza", foodType: "nonveg", price: 280 },
{ id: 17, foodName: "Veg Pizza", foodImage: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3", foodCategory: "pizza", foodType: "veg", price: 250 },
{ id: 18, foodName: "Chicken Pizza", foodImage: "https://images.unsplash.com/photo-1594007654729-407eedc4be65", foodCategory: "pizza", foodType: "nonveg", price: 290 },
{ id: 19, foodName: "Veg Pizza", foodImage: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3", foodCategory: "pizza", foodType: "veg", price: 260 },
{ id: 20, foodName: "Chicken Pizza", foodImage: "https://images.unsplash.com/photo-1594007654729-407eedc4be65", foodCategory: "pizza", foodType: "nonveg", price: 300 },

/* ---------------- PASTA (21-30) ---------------- */
{ id: 21, foodName: "Veg Pasta", foodImage: "https://images.unsplash.com/photo-1525755662778-989d0524087e", foodCategory: "pasta", foodType: "veg", price: 150 },
{ id: 22, foodName: "Chicken Pasta", foodImage: "https://images.unsplash.com/photo-1608759268462-6b8b5d1f4c3b", foodCategory: "pasta", foodType: "nonveg", price: 190 },
{ id: 23, foodName: "Veg Pasta", foodImage: "https://images.unsplash.com/photo-1525755662778-989d0524087e", foodCategory: "pasta", foodType: "veg", price: 160 },
{ id: 24, foodName: "Chicken Pasta", foodImage: "https://images.unsplash.com/photo-1608759268462-6b8b5d1f4c3b", foodCategory: "pasta", foodType: "nonveg", price: 200 },
{ id: 25, foodName: "Veg Pasta", foodImage: "https://images.unsplash.com/photo-1525755662778-989d0524087e", foodCategory: "pasta", foodType: "veg", price: 170 },
{ id: 26, foodName: "Chicken Pasta", foodImage: "https://images.unsplash.com/photo-1608759268462-6b8b5d1f4c3b", foodCategory: "pasta", foodType: "nonveg", price: 210 },
{ id: 27, foodName: "Veg Pasta", foodImage: "https://images.unsplash.com/photo-1525755662778-989d0524087e", foodCategory: "pasta", foodType: "veg", price: 180 },
{ id: 28, foodName: "Chicken Pasta", foodImage: "https://images.unsplash.com/photo-1608759268462-6b8b5d1f4c3b", foodCategory: "pasta", foodType: "nonveg", price: 220 },
{ id: 29, foodName: "Veg Pasta", foodImage: "https://images.unsplash.com/photo-1525755662778-989d0524087e", foodCategory: "pasta", foodType: "veg", price: 190 },
{ id: 30, foodName: "Chicken Pasta", foodImage: "https://images.unsplash.com/photo-1608759268462-6b8b5d1f4c3b", foodCategory: "pasta", foodType: "nonveg", price: 230 },

/* ---------------- NOODLES (31-40) ---------------- */
{ id: 31, foodName: "Veg Noodles", foodImage: "https://images.unsplash.com/photo-1585032226651-759b368d7246", foodCategory: "noodles", foodType: "veg", price: 140 },
{ id: 32, foodName: "Chicken Noodles", foodImage: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841", foodCategory: "noodles", foodType: "nonveg", price: 170 },
{ id: 33, foodName: "Veg Noodles", foodImage: "https://images.unsplash.com/photo-1585032226651-759b368d7246", foodCategory: "noodles", foodType: "veg", price: 150 },
{ id: 34, foodName: "Chicken Noodles", foodImage: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841", foodCategory: "noodles", foodType: "nonveg", price: 180 },
{ id: 35, foodName: "Veg Noodles", foodImage: "https://images.unsplash.com/photo-1585032226651-759b368d7246", foodCategory: "noodles", foodType: "veg", price: 160 },
{ id: 36, foodName: "Chicken Noodles", foodImage: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841", foodCategory: "noodles", foodType: "nonveg", price: 190 },
{ id: 37, foodName: "Veg Noodles", foodImage: "https://images.unsplash.com/photo-1585032226651-759b368d7246", foodCategory: "noodles", foodType: "veg", price: 170 },
{ id: 38, foodName: "Chicken Noodles", foodImage: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841", foodCategory: "noodles", foodType: "nonveg", price: 200 },
{ id: 39, foodName: "Veg Noodles", foodImage: "https://images.unsplash.com/photo-1585032226651-759b368d7246", foodCategory: "noodles", foodType: "veg", price: 180 },
{ id: 40, foodName: "Chicken Noodles", foodImage: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841", foodCategory: "noodles", foodType: "nonveg", price: 210 },

/* ---------------- BIRYANI (41-50) ---------------- */
{ id: 41, foodName: "Veg Biryani", foodImage: "https://images.unsplash.com/photo-1589302168068-964664d93dc0", foodCategory: "biryani", foodType: "veg", price: 180 },
{ id: 42, foodName: "Chicken Biryani", foodImage: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a", foodCategory: "biryani", foodType: "nonveg", price: 230 },
{ id: 43, foodName: "Veg Biryani", foodImage: "https://images.unsplash.com/photo-1589302168068-964664d93dc0", foodCategory: "biryani", foodType: "veg", price: 190 },
{ id: 44, foodName: "Chicken Biryani", foodImage: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a", foodCategory: "biryani", foodType: "nonveg", price: 240 },
{ id: 45, foodName: "Veg Biryani", foodImage: "https://images.unsplash.com/photo-1589302168068-964664d93dc0", foodCategory: "biryani", foodType: "veg", price: 200 },
{ id: 46, foodName: "Chicken Biryani", foodImage: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a", foodCategory: "biryani", foodType: "nonveg", price: 250 },
{ id: 47, foodName: "Veg Biryani", foodImage: "https://images.unsplash.com/photo-1589302168068-964664d93dc0", foodCategory: "biryani", foodType: "veg", price: 210 },
{ id: 48, foodName: "Chicken Biryani", foodImage: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a", foodCategory: "biryani", foodType: "nonveg", price: 260 },
{ id: 49, foodName: "Veg Biryani", foodImage: "https://images.unsplash.com/photo-1589302168068-964664d93dc0", foodCategory: "biryani", foodType: "veg", price: 220 },
{ id: 50, foodName: "Chicken Biryani", foodImage: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a", foodCategory: "biryani", foodType: "nonveg", price: 270 },

/* ---------------- SANDWICH (51-60) ---------------- */
{ id: 52, foodName: "Chicken Sandwich", foodImage: "https://images.unsplash.com/photo-1553909489-cd47e0907980", foodCategory: "sandwich", foodType: "nonveg", price: 140 },
{ id: 54, foodName: "Chicken Sandwich", foodImage: "https://images.unsplash.com/photo-1553909489-cd47e0907980", foodCategory: "sandwich", foodType: "nonveg", price: 150 },
{ id: 56, foodName: "Chicken Sandwich", foodImage: "https://images.unsplash.com/photo-1553909489-cd47e0907980", foodCategory: "sandwich", foodType: "nonveg", price: 160 },
{ id: 58, foodName: "Chicken Sandwich", foodImage: "https://images.unsplash.com/photo-1553909489-cd47e0907980", foodCategory: "sandwich", foodType: "nonveg", price: 170 },
{ id: 60, foodName: "Chicken Sandwich", foodImage: "https://images.unsplash.com/photo-1553909489-cd47e0907980", foodCategory: "sandwich", foodType: "nonveg", price: 180 },

/* ---------------- MOMOS (61-70) ---------------- */
{ id: 62, foodName: "Chicken Momos", foodImage: "https://images.unsplash.com/photo-1608039755401-742074f0548d", foodCategory: "momos", foodType: "nonveg", price: 130 },
{ id: 64, foodName: "Chicken Momos 4", foodImage: "https://images.unsplash.com/photo-1608039755401-742074f0548d", foodCategory: "momos", foodType: "nonveg", price: 140 },
{ id: 66, foodName: "Chicken Momos 6", foodImage: "https://images.unsplash.com/photo-1608039755401-742074f0548d", foodCategory: "momos", foodType: "nonveg", price: 150 },
{ id: 68, foodName: "Chicken Momos 8", foodImage: "https://images.unsplash.com/photo-1608039755401-742074f0548d", foodCategory: "momos", foodType: "nonveg", price: 160 },
{ id: 70, foodName: "Chicken Momos 10", foodImage: "https://images.unsplash.com/photo-1608039755401-742074f0548d", foodCategory: "momos", foodType: "nonveg", price: 170 },
 
/* ---------------- RICE (71-80) ---------------- */
{ id: 71, foodName: "Veg Fried Rice 1", foodImage: "https://images.unsplash.com/photo-1604908176997-431b18a22f28", foodCategory: "rice", foodType: "veg", price: 130 },
{ id: 72, foodName: "Egg Fried Rice 2", foodImage: "https://images.unsplash.com/photo-1603133872878-684f208fb84b", foodCategory: "rice", foodType: "nonveg", price: 160 },
{ id: 73, foodName: "Veg Fried Rice 3", foodImage: "https://images.unsplash.com/photo-1604908176997-431b18a22f28", foodCategory: "rice", foodType: "veg", price: 140 },
{ id: 74, foodName: "Egg Fried Rice 4", foodImage: "https://images.unsplash.com/photo-1603133872878-684f208fb84b", foodCategory: "rice", foodType: "nonveg", price: 170 },
{ id: 75, foodName: "Veg Fried Rice 5", foodImage: "https://images.unsplash.com/photo-1604908176997-431b18a22f28", foodCategory: "rice", foodType: "veg", price: 150 },
{ id: 76, foodName: "Egg Fried Rice 6", foodImage: "https://images.unsplash.com/photo-1603133872878-684f208fb84b", foodCategory: "rice", foodType: "nonveg", price: 180 },
{ id: 77, foodName: "Veg Fried Rice 7", foodImage: "https://images.unsplash.com/photo-1604908176997-431b18a22f28", foodCategory: "rice", foodType: "veg", price: 160 },
{ id: 78, foodName: "Egg Fried Rice 8", foodImage: "https://images.unsplash.com/photo-1603133872878-684f208fb84b", foodCategory: "rice", foodType: "nonveg", price: 190 },
{ id: 79, foodName: "Veg Fried Rice 9", foodImage: "https://images.unsplash.com/photo-1604908176997-431b18a22f28", foodCategory: "rice", foodType: "veg", price: 170 },
{ id: 80, foodName: "Egg Fried Rice 10", foodImage: "https://images.unsplash.com/photo-1603133872878-684f208fb84b", foodCategory: "rice", foodType: "nonveg", price: 200 },

/* ---------------- CURRY (81-90) ---------------- */
{ id: 81, foodName: "Paneer Curry 1", foodImage: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398", foodCategory: "curry", foodType: "veg", price: 190 },
{ id: 82, foodName: "Chicken Curry 2", foodImage: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398", foodCategory: "curry", foodType: "nonveg", price: 240 },
{ id: 83, foodName: "Paneer Curry 3", foodImage: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398", foodCategory: "curry", foodType: "veg", price: 200 },
{ id: 84, foodName: "Chicken Curry 4", foodImage: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398", foodCategory: "curry", foodType: "nonveg", price: 250 },
{ id: 85, foodName: "Paneer Curry 5", foodImage: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398", foodCategory: "curry", foodType: "veg", price: 210 },
{ id: 86, foodName: "Chicken Curry 6", foodImage: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398", foodCategory: "curry", foodType: "nonveg", price: 260 },
{ id: 87, foodName: "Paneer Curry 7", foodImage: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398", foodCategory: "curry", foodType: "veg", price: 220 },
{ id: 88, foodName: "Chicken Curry 8", foodImage: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398", foodCategory: "curry", foodType: "nonveg", price: 270 },
{ id: 89, foodName: "Paneer Curry 9", foodImage: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398", foodCategory: "curry", foodType: "veg", price: 230 },
{ id: 90, foodName: "Chicken Curry 10", foodImage: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398", foodCategory: "curry", foodType: "nonveg", price: 280 },

/* ---------------- FRIES (91-100) ---------------- */
{ id: 91, foodName: "Plain Fries 1", foodImage: "https://images.unsplash.com/photo-1576107232684-1279f390859f", foodCategory: "fries", foodType: "veg", price: 90 },
{ id: 92, foodName: "Cheese Fries 2", foodImage: "https://images.unsplash.com/photo-1585238342024-78d387f4a707", foodCategory: "fries", foodType: "veg", price: 110 },
{ id: 93, foodName: "Peri Peri Fries 3", foodImage: "https://images.unsplash.com/photo-1576107232684-1279f390859f", foodCategory: "fries", foodType: "veg", price: 120 },
{ id: 94, foodName: "Loaded Fries 4", foodImage: "https://images.unsplash.com/photo-1585238342024-78d387f4a707", foodCategory: "fries", foodType: "veg", price: 130 },
{ id: 95, foodName: "Masala Fries 5", foodImage: "https://images.unsplash.com/photo-1576107232684-1279f390859f", foodCategory: "fries", foodType: "veg", price: 100 },
{ id: 96, foodName: "Crispy Fries 6", foodImage: "https://images.unsplash.com/photo-1585238342024-78d387f4a707", foodCategory: "fries", foodType: "veg", price: 115 },
{ id: 97, foodName: "Salted Fries 7", foodImage: "https://images.unsplash.com/photo-1576107232684-1279f390859f", foodCategory: "fries", foodType: "veg", price: 95 },
{ id: 98, foodName: "Garlic Fries 8", foodImage: "https://images.unsplash.com/photo-1585238342024-78d387f4a707", foodCategory: "fries", foodType: "veg", price: 125 },
{ id: 99, foodName: "Spicy Fries 9", foodImage: "https://images.unsplash.com/photo-1576107232684-1279f390859f", foodCategory: "fries", foodType: "veg", price: 105 },
{ id: 100, foodName: "Cheesy Fries 10", foodImage: "https://images.unsplash.com/photo-1585238342024-78d387f4a707", foodCategory: "fries", foodType: "veg", price: 135 }

];

export default foodItems