// 金星食谱管理系统 - 静态数据文件
// 用于GitHub Pages部署

// 园区数据
const campuses = [
  { id: 1, name: '金星幼儿园总园', code: 'JX001', address: '北京市朝阳区金星路1号', capacity: 200 },
  { id: 2, name: '金星幼儿园分园A', code: 'JX002', address: '北京市朝阳区金星路2号', capacity: 150 },
  { id: 3, name: '金星幼儿园分园B', code: 'JX003', address: '北京市朝阳区金星路3号', capacity: 180 },
  { id: 4, name: '金星幼儿园分园C', code: 'JX004', address: '北京市朝阳区金星路4号', capacity: 120 }
];

// 菜品分类
const dishCategories = [
  { id: 1, name: '早餐主食', type: '早餐' },
  { id: 2, name: '早餐配菜', type: '早餐' },
  { id: 3, name: '上午加餐水果', type: '上午加餐' },
  { id: 4, name: '午餐主食', type: '午餐' },
  { id: 5, name: '午餐荤菜', type: '午餐' },
  { id: 6, name: '午餐素菜', type: '午餐' },
  { id: 7, name: '午餐汤品', type: '午餐' },
  { id: 8, name: '下午加餐点心', type: '下午加餐' },
  { id: 9, name: '下午加餐饮品', type: '下午加餐' },
  { id: 10, name: '午点主食', type: '午点' },
  { id: 11, name: '午点心品', type: '午点' },
  { id: 12, name: '午点饮品', type: '午点' },
  { id: 13, name: '午点水果', type: '午点' }
];

// 食材数据
const ingredients = [
  // 杂粮类
  { id: 1, name: '大米', category: 'grains', unit: 'g', calories_per_100g: 130 },
  { id: 2, name: '小米', category: 'grains', unit: 'g', calories_per_100g: 140 },
  { id: 3, name: '玉米', category: 'grains', unit: 'g', calories_per_100g: 86 },
  { id: 4, name: '燕麦', category: 'grains', unit: 'g', calories_per_100g: 389 },
  { id: 5, name: '红豆', category: 'grains', unit: 'g', calories_per_100g: 324 },
  { id: 6, name: '绿豆', category: 'grains', unit: 'g', calories_per_100g: 316 },
  { id: 7, name: '黑米', category: 'grains', unit: 'g', calories_per_100g: 343 },
  { id: 8, name: '糯米', category: 'grains', unit: 'g', calories_per_100g: 344 },
  { id: 9, name: '面粉', category: 'grains', unit: 'g', calories_per_100g: 364 },
  { id: 10, name: '红薯', category: 'grains', unit: 'g', calories_per_100g: 86 },
  { id: 11, name: '黄豆', category: 'grains', unit: 'g', calories_per_100g: 446 },

  // 蔬菜类
  { id: 12, name: '白菜', category: 'vegetables', unit: 'g', calories_per_100g: 17 },
  { id: 13, name: '萝卜', category: 'vegetables', unit: 'g', calories_per_100g: 16 },
  { id: 14, name: '胡萝卜', category: 'vegetables', unit: 'g', calories_per_100g: 41 },
  { id: 15, name: '黄瓜', category: 'vegetables', unit: 'g', calories_per_100g: 16 },
  { id: 16, name: '西红柿', category: 'vegetables', unit: 'g', calories_per_100g: 18 },
  { id: 17, name: '菠菜', category: 'vegetables', unit: 'g', calories_per_100g: 23 },
  { id: 18, name: '土豆', category: 'vegetables', unit: 'g', calories_per_100g: 77 },
  { id: 19, name: '冬瓜', category: 'vegetables', unit: 'g', calories_per_100g: 11 },
  { id: 20, name: '青椒', category: 'vegetables', unit: 'g', calories_per_100g: 22 },
  { id: 21, name: '紫菜', category: 'vegetables', unit: 'g', calories_per_100g: 207 },
  { id: 22, name: '葱', category: 'vegetables', unit: 'g', calories_per_100g: 18 },
  { id: 23, name: '蒜', category: 'vegetables', unit: 'g', calories_per_100g: 133 },
  { id: 24, name: '生姜', category: 'vegetables', unit: 'g', calories_per_100g: 0 },

  // 水果类
  { id: 25, name: '苹果', category: 'fruits', unit: 'g', calories_per_100g: 52 },
  { id: 26, name: '香蕉', category: 'fruits', unit: 'g', calories_per_100g: 89 },
  { id: 27, name: '橙子', category: 'fruits', unit: 'g', calories_per_100g: 47 },
  { id: 28, name: '梨', category: 'fruits', unit: 'g', calories_per_100g: 57 },
  { id: 29, name: '葡萄', category: 'fruits', unit: 'g', calories_per_100g: 69 },
  { id: 30, name: '西瓜', category: 'fruits', unit: 'g', calories_per_100g: 30 },
  { id: 31, name: '草莓', category: 'fruits', unit: 'g', calories_per_100g: 32 },
  { id: 32, name: '桃子', category: 'fruits', unit: 'g', calories_per_100g: 39 },

  // 肉类
  { id: 33, name: '猪肉', category: 'meat', unit: 'g', calories_per_100g: 242 },
  { id: 34, name: '牛肉', category: 'meat', unit: 'g', calories_per_100g: 250 },
  { id: 35, name: '鸡肉', category: 'meat', unit: 'g', calories_per_100g: 165 },
  { id: 36, name: '鸭肉', category: 'meat', unit: 'g', calories_per_100g: 240 },
  { id: 37, name: '排骨', category: 'meat', unit: 'g', calories_per_100g: 143 },

  // 海鲜类
  { id: 38, name: '鱼', category: 'seafood', unit: 'g', calories_per_100g: 127 },
  { id: 39, name: '虾', category: 'seafood', unit: 'g', calories_per_100g: 99 },
  { id: 40, name: '螃蟹', category: 'seafood', unit: 'g', calories_per_100g: 95 },
  { id: 41, name: '虾皮', category: 'seafood', unit: 'g', calories_per_100g: 195 },

  // 乳制品类
  { id: 42, name: '牛奶', category: 'dairy', unit: 'ml', calories_per_100g: 42 },
  { id: 43, name: '酸奶', category: 'dairy', unit: 'g', calories_per_100g: 59 },
  { id: 44, name: '鸡蛋', category: 'dairy', unit: 'g', calories_per_100g: 155 },

  // 调料类
  { id: 45, name: '生抽', category: 'seasonings', unit: 'ml', calories_per_100g: 60 },
  { id: 46, name: '老抽', category: 'seasonings', unit: 'ml', calories_per_100g: 70 },
  { id: 47, name: '冰糖', category: 'seasonings', unit: 'g', calories_per_100g: 397 },
  { id: 48, name: '干辣椒', category: 'seasonings', unit: 'g', calories_per_100g: 318 },
  { id: 49, name: '花生', category: 'seasonings', unit: 'g', calories_per_100g: 567 },

  // 其他
  { id: 50, name: '水', category: 'other', unit: 'ml', calories_per_100g: 0 },
  { id: 51, name: '植物油', category: 'other', unit: 'ml', calories_per_100g: 900 }
];

// 菜品数据
const dishes = [
  // 早餐类
  { id: 1, name: '小米粥', category_id: 1, description: '营养丰富的小米粥', ingredients: [{ name: '小米', quantity: '50g' }, { name: '水', quantity: '300ml' }], nutrition_info: { calories: 50, protein: 1.2, carbs: 11, fat: 0.3 }, meal_type_category: '早餐' },
  { id: 2, name: '豆浆', category_id: 2, description: '香浓豆浆', ingredients: [{ name: '黄豆', quantity: '50g' }, { name: '水', quantity: '200ml' }], nutrition_info: { calories: 35, protein: 3.0, carbs: 2, fat: 1.8 }, meal_type_category: '早餐' },
  { id: 3, name: '煮鸡蛋', category_id: 2, description: '水煮鸡蛋', ingredients: [{ name: '鸡蛋', quantity: '50g' }], nutrition_info: { calories: 155, protein: 13, carbs: 1.1, fat: 11 }, meal_type_category: '早餐' },
  { id: 4, name: '蒸包子', category_id: 1, description: '肉包子', ingredients: [{ name: '面粉', quantity: '100g' }, { name: '猪肉', quantity: '30g' }, { name: '白菜', quantity: '20g' }], nutrition_info: { calories: 120, protein: 6, carbs: 18, fat: 3 }, meal_type_category: '早餐' },
  { id: 5, name: '燕麦牛奶', category_id: 2, description: '营养燕麦牛奶', ingredients: [{ name: '燕麦', quantity: '50g' }, { name: '牛奶', quantity: '150ml' }], nutrition_info: { calories: 120, protein: 5, carbs: 15, fat: 3 }, meal_type_category: '早餐' },

  // 上午加餐类
  { id: 6, name: '苹果', category_id: 3, description: '新鲜苹果', ingredients: [{ name: '苹果', quantity: '150g' }], nutrition_info: { calories: 78, protein: 0.5, carbs: 21, fat: 0.3 }, meal_type_category: '上午加餐' },
  { id: 7, name: '香蕉', category_id: 3, description: '新鲜香蕉', ingredients: [{ name: '香蕉', quantity: '100g' }], nutrition_info: { calories: 89, protein: 1.1, carbs: 23, fat: 0.3 }, meal_type_category: '上午加餐' },
  { id: 8, name: '橙子', category_id: 3, description: '新鲜橙子', ingredients: [{ name: '橙子', quantity: '150g' }], nutrition_info: { calories: 71, protein: 1.4, carbs: 18, fat: 0.2 }, meal_type_category: '上午加餐' },

  // 午餐类
  { id: 9, name: '白米饭', category_id: 4, description: '蒸白米饭', ingredients: [{ name: '大米', quantity: '100g' }], nutrition_info: { calories: 130, protein: 2.7, carbs: 28, fat: 0.3 }, meal_type_category: '午餐' },
  { id: 10, name: '红烧肉', category_id: 5, description: '红烧五花肉', ingredients: [{ name: '猪肉', quantity: '80g' }, { name: '冰糖', quantity: '10g' }, { name: '生抽', quantity: '15ml' }], nutrition_info: { calories: 250, protein: 25, carbs: 5, fat: 15 }, meal_type_category: '午餐' },
  { id: 11, name: '炒青菜', category_id: 6, description: '清炒时令蔬菜', ingredients: [{ name: '白菜', quantity: '150g' }, { name: '蒜', quantity: '5g' }], nutrition_info: { calories: 60, protein: 2, carbs: 6, fat: 4 }, meal_type_category: '午餐' },
  { id: 12, name: '番茄鸡蛋汤', category_id: 7, description: '番茄鸡蛋汤', ingredients: [{ name: '西红柿', quantity: '120g' }, { name: '鸡蛋', quantity: '60g' }, { name: '葱', quantity: '5g' }], nutrition_info: { calories: 80, protein: 6, carbs: 8, fat: 3 }, meal_type_category: '午餐' },
  { id: 13, name: '宫保鸡丁', category_id: 5, description: '宫保鸡丁', ingredients: [{ name: '鸡肉', quantity: '70g' }, { name: '花生', quantity: '20g' }, { name: '干辣椒', quantity: '5g' }], nutrition_info: { calories: 180, protein: 20, carbs: 8, fat: 12 }, meal_type_category: '午餐' },
  { id: 14, name: '清蒸鱼', category_id: 5, description: '清蒸鱼', ingredients: [{ name: '鱼', quantity: '100g' }, { name: '生姜', quantity: '5g' }, { name: '葱', quantity: '5g' }], nutrition_info: { calories: 127, protein: 20, carbs: 0, fat: 5 }, meal_type_category: '午餐' },
  { id: 15, name: '排骨冬瓜汤', category_id: 7, description: '排骨冬瓜汤', ingredients: [{ name: '排骨', quantity: '60g' }, { name: '冬瓜', quantity: '100g' }, { name: '生姜', quantity: '3g' }], nutrition_info: { calories: 90, protein: 8, carbs: 6, fat: 4 }, meal_type_category: '午餐' },

  // 下午加餐类
  { id: 16, name: '小饼干', category_id: 8, description: '奶香小饼干', ingredients: [{ name: '面粉', quantity: '50g' }, { name: '牛奶', quantity: '30ml' }], nutrition_info: { calories: 100, protein: 2, carbs: 15, fat: 4 }, meal_type_category: '下午加餐' },
  { id: 17, name: '酸奶', category_id: 9, description: '原味酸奶', ingredients: [{ name: '酸奶', quantity: '150g' }], nutrition_info: { calories: 89, protein: 6, carbs: 18, fat: 3 }, meal_type_category: '下午加餐' },
  { id: 18, name: '果汁', category_id: 9, description: '混合果汁', ingredients: [{ name: '苹果', quantity: '100g' }, { name: '橙子', quantity: '50g' }], nutrition_info: { calories: 50, protein: 0.5, carbs: 12, fat: 0 }, meal_type_category: '下午加餐' },

  // 午点类
  { id: 19, name: '小馒头', category_id: 10, description: '蒸小馒头', ingredients: [{ name: '面粉', quantity: '60g' }], nutrition_info: { calories: 90, protein: 3, carbs: 18, fat: 1 }, meal_type_category: '午点' },
  { id: 20, name: '蒸蛋糕', category_id: 11, description: '鸡蛋蒸蛋糕', ingredients: [{ name: '鸡蛋', quantity: '60g' }, { name: '面粉', quantity: '40g' }, { name: '牛奶', quantity: '30ml' }], nutrition_info: { calories: 120, protein: 4, carbs: 20, fat: 3 }, meal_type_category: '午点' },
  { id: 21, name: '水果拼盘', category_id: 13, description: '时令水果拼盘', ingredients: [{ name: '苹果', quantity: '50g' }, { name: '香蕉', quantity: '30g' }, { name: '橙子', quantity: '40g' }], nutrition_info: { calories: 70, protein: 1, carbs: 17, fat: 0.2 }, meal_type_category: '午点' },
  { id: 22, name: '牛奶', category_id: 12, description: '鲜牛奶', ingredients: [{ name: '牛奶', quantity: '200ml' }], nutrition_info: { calories: 84, protein: 6.8, carbs: 10, fat: 2 }, meal_type_category: '午点' },
  { id: 23, name: '紫菜蛋花汤', category_id: 7, description: '紫菜蛋花汤', ingredients: [{ name: '紫菜', quantity: '10g' }, { name: '鸡蛋', quantity: '30g' }, { name: '虾皮', quantity: '5g' }], nutrition_info: { calories: 65, protein: 5, carbs: 3, fat: 3 }, meal_type_category: '午点' }
];

// 生成示例食谱数据
function generateSampleRecipes() {
  const recipes = [];
  const mealTypes = ['早餐', '上午加餐', '午餐', '下午加餐', '午点'];
  const startDate = new Date('2025-01-06');

  // 为每个园区生成一周的食谱
  for (let campusIndex = 0; campusIndex < campuses.length; campusIndex++) {
    const campus = campuses[campusIndex];

    // 生成5天的工作日食谱
    for (let dayIndex = 0; dayIndex < 5; dayIndex++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + dayIndex);
      const dateStr = currentDate.toISOString().split('T')[0];

      // 为每个餐期生成食谱
      for (const mealType of mealTypes) {
        const category = dishCategories.find(cat => cat.type === mealType);
        const availableDishes = dishes.filter(dish =>
          dishCategories.find(cat => cat.id === dish.category_id)?.type === mealType
        );

        if (availableDishes.length > 0) {
          // 根据餐期确定菜品数量
          let dishCount;
          switch (mealType) {
            case '早餐': dishCount = 3; break;
            case '上午加餐': dishCount = 1; break;
            case '午餐': dishCount = Math.floor(Math.random() * 3) + 3; break; // 3-5道菜
            case '下午加餐': dishCount = 1; break;
            case '午点': dishCount = Math.floor(Math.random() * 2) + 2; break; // 2-3道菜
            default: dishCount = 1;
          }

          // 随机选择菜品
          const selectedDishes = [];
          const usedDishIds = new Set();

          for (let i = 0; i < Math.min(dishCount, availableDishes.length); i++) {
            let randomDish;
            let attempts = 0;
            do {
              randomDish = availableDishes[Math.floor(Math.random() * availableDishes.length)];
              attempts++;
            } while (usedDishIds.has(randomDish.id) && attempts < 10);

            if (randomDish && !usedDishIds.has(randomDish.id)) {
              usedDishIds.add(randomDish.id);

              // 计算食材数量
              const ingredientQuantities = {};
              if (randomDish.ingredients) {
                randomDish.ingredients.forEach(ing => {
                  const baseQuantity = parseFloat(ing.quantity) || 50;
                  const scaledQuantity = (baseQuantity * 100) / 100; // 100人份

                  const ingredient = ingredients.find(i => i.name === ing.name);
                  if (ingredient) {
                    ingredientQuantities[ing.name] = {
                      quantity: scaledQuantity,
                      unit: ingredient.unit,
                      category: ingredient.category
                    };
                  }
                });
              }

              const recipe = {
                id: recipes.length + 1,
                campus_id: campus.id,
                campus_name: campus.name,
                dish_id: randomDish.id,
                dish_name: randomDish.name,
                date: dateStr,
                meal_type: mealType,
                servings: 100,
                ingredient_quantities: ingredientQuantities,
                created_at: new Date().toISOString()
              };

              recipes.push(recipe);
            }
          }
        }
      }
    }
  }

  return recipes;
}

const sampleRecipes = generateSampleRecipes();

// 模拟API响应
const mockAPI = {
  // 获取园区列表
  getCampuses: () => ({
    success: true,
    data: campuses
  }),

  // 获取菜品列表
  getDishes: () => ({
    success: true,
    data: dishes.map(dish => ({
      ...dish,
      meal_type_category: dishCategories.find(cat => cat.id === dish.category_id)?.type || '午餐'
    }))
  }),

  // 获取食谱
  getRecipes: (filters = {}) => {
    let filteredRecipes = [...sampleRecipes];

    if (filters.campus_id) {
      filteredRecipes = filteredRecipes.filter(r => r.campus_id === parseInt(filters.campus_id));
    }

    if (filters.start_date && filters.end_date) {
      filteredRecipes = filteredRecipes.filter(r =>
        r.date >= filters.start_date && r.date <= filters.end_date
      );
    }

    return {
      success: true,
      data: filteredRecipes
    };
  },

  // 获取统计数据
  getStatistics: (campusId, startDate, endDate) => {
    const recipes = mockAPI.getRecipes({ campus_id: campusId, start_date: startDate, end_date: endDate }).data;

    // 计算食材使用统计
    const ingredientStats = {};
    recipes.forEach(recipe => {
      if (recipe.ingredient_quantities) {
        Object.entries(recipe.ingredient_quantities).forEach(([name, data]) => {
          if (!ingredientStats[name]) {
            ingredientStats[name] = {
              total_quantity: 0,
              unit: data.unit,
              category: data.category
            };
          }
          ingredientStats[name].total_quantity += data.quantity;
        });
      }
    });

    return {
      success: true,
      data: ingredientStats
    };
  }
};

// 导出到全局作用域
window.staticData = {
  campuses,
  dishCategories,
  ingredients,
  dishes,
  recipes: sampleRecipes,
  api: mockAPI
};