import { useState, useEffect, useCallback, createContext, useContext } from "react";

// ─── CONTEXT ────────────────────────────────────────────────────────────────
const AppContext = createContext(null);
const useApp = () => useContext(AppContext);

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const TABS = ["Dashboard", "Grocery List", "Meal Prep", "My Recipes", "Add Recipe"];
const MEAL_SLOTS = ["Breakfast", "Lunch", "Snack", "Dinner"];
const GOALS = ["Fat Loss", "Maintenance", "Muscle Gain"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const RECIPE_DB = [

  // ════════════════════════════════════════════════════════
  //  BREAKFASTS — 10 recipes, all lean-protein focused
  // ════════════════════════════════════════════════════════
  {
    id: "b1", name: "Smoky Turkey & Egg White Scramble", slot: "Breakfast",
    cal: 360, protein: 42, carbs: 8, fats: 12,
    fullness: 5, flavor: "Smoky & Savory",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["150g lean turkey mince", "4 egg whites", "1 whole egg", "1 tsp smoked paprika", "½ tsp cumin", "large handful spinach", "1 tsp olive oil", "salt & pepper"],
    instructions: "Brown turkey mince in olive oil with paprika and cumin, 4–5 min. Add spinach, wilt 1 min. Pour in whisked eggs. Fold slowly on low heat until just set. Season and serve.",
    link: "https://www.bbcgoodfood.com/recipes/scrambled-eggs",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "b2", name: "Greek Yogurt & Protein Berry Bowl", slot: "Breakfast",
    cal: 340, protein: 38, carbs: 32, fats: 4,
    fullness: 5, flavor: "Sweet & Tangy",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["250g 0% Greek yogurt", "1 scoop vanilla whey protein (25g)", "100g mixed berries", "20g granola", "1 tsp honey", "1 tbsp chia seeds"],
    instructions: "Stir protein powder into yogurt until smooth. Spoon into bowl. Top with berries, granola, chia seeds and a drizzle of honey. Eat immediately for crunch.",
    link: "https://www.supervalu.ie/recipes",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "b3", name: "Chicken & Egg Breakfast Bowl", slot: "Breakfast",
    cal: 400, protein: 48, carbs: 22, fats: 12,
    fullness: 5, flavor: "Savory & Herby",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["150g cooked chicken breast (sliced)", "2 whole eggs (scrambled)", "100g baby potatoes (cooked, halved)", "handful cherry tomatoes", "1 tsp olive oil", "fresh parsley", "salt, pepper, garlic powder"],
    instructions: "Pan-fry potatoes in olive oil until golden. Scramble eggs separately. Plate potatoes, chicken, eggs and tomatoes. Season with garlic powder, parsley, salt and pepper.",
    link: "https://www.bbcgoodfood.com/recipes/breakfast-bowl",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "b4", name: "Cottage Cheese Pancakes", slot: "Breakfast",
    cal: 370, protein: 40, carbs: 28, fats: 8,
    fullness: 5, flavor: "Warm & Sweet",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["200g low-fat cottage cheese", "4 egg whites", "60g oat flour", "1 tsp vanilla extract", "1 tsp baking powder", "½ tsp cinnamon", "100g strawberries", "1 tsp maple syrup"],
    instructions: "Blend cottage cheese, egg whites, oat flour, vanilla, baking powder, cinnamon until smooth. Cook small pancakes on medium-low 2–3 min per side until set. Serve with strawberries and maple syrup.",
    link: "https://www.bbcgoodfood.com/recipes/protein-pancakes",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "b5", name: "Chipotle Chicken Breakfast Wrap", slot: "Breakfast",
    cal: 420, protein: 46, carbs: 30, fats: 10,
    fullness: 5, flavor: "Spicy & Savory",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["130g cooked chicken breast (shredded)", "3 egg whites + 1 whole egg", "1 wholemeal wrap", "2 tbsp salsa", "½ tsp chipotle flakes", "30g reduced-fat cheddar", "handful spinach", "salt & pepper"],
    instructions: "Scramble eggs with chipotle flakes. Warm wrap in dry pan. Layer chicken, eggs, cheese, spinach, salsa. Roll tightly. Can be prepped the night before and reheated.",
    link: "https://www.bbcgoodfood.com/recipes/breakfast-burrito",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "b6", name: "Protein Overnight Oats", slot: "Breakfast",
    cal: 390, protein: 36, carbs: 42, fats: 7,
    fullness: 5, flavor: "Creamy & Nutty",
    goal: ["Maintenance", "Muscle Gain"],
    ingredients: ["70g rolled oats", "150g 0% Greek yogurt", "1 scoop vanilla protein powder (25g)", "180ml oat milk", "1 tbsp almond butter", "1 tsp cinnamon", "½ banana (sliced)", "1 tsp honey"],
    instructions: "Combine oats, yogurt, protein powder, oat milk, almond butter, cinnamon and honey in a jar. Mix well, seal and refrigerate overnight. Top with sliced banana in the morning. Keeps 3 days.",
    link: "https://www.bbcgoodfood.com/recipes/overnight-oats",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "b7", name: "Smoked Salmon & Egg White Omelette", slot: "Breakfast",
    cal: 310, protein: 38, carbs: 4, fats: 14,
    fullness: 4, flavor: "Rich & Delicate",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["5 egg whites", "1 whole egg", "80g smoked salmon", "30g light cream cheese", "fresh dill", "capers (1 tsp)", "1 tsp olive oil", "black pepper"],
    instructions: "Whisk egg whites and egg together. Heat oil in non-stick pan. Pour in eggs, cook on low until edges set. Add cream cheese, smoked salmon, capers, dill on one half. Fold and serve.",
    link: "https://www.bbcgoodfood.com/recipes/smoked-salmon-omelette",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "b8", name: "Turkey Mince & Egg Muffins (Batch)", slot: "Breakfast",
    cal: 280, protein: 34, carbs: 6, fats: 12,
    fullness: 4, flavor: "Savory & Herby",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["200g lean turkey mince", "5 whole eggs", "½ red pepper (diced)", "handful spinach (chopped)", "1 tsp Italian herbs", "½ tsp garlic powder", "salt & pepper", "cooking spray"],
    instructions: "Brown turkey mince with herbs and garlic. Mix with eggs, pepper, spinach, season. Pour into 6 sprayed muffin tins. Bake 180°C for 20–22 min until set. Batch Sunday — keeps 5 days.",
    link: "https://www.bbcgoodfood.com/recipes/egg-muffins",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "b9", name: "High-Protein Porridge with Poached Egg", slot: "Breakfast",
    cal: 390, protein: 30, carbs: 46, fats: 9,
    fullness: 5, flavor: "Warm & Savory-Sweet",
    goal: ["Maintenance", "Muscle Gain"],
    ingredients: ["80g rolled oats", "250ml oat milk", "1 scoop unflavoured protein powder (25g)", "2 poached eggs", "1 tsp honey", "pinch of sea salt", "½ tsp cinnamon", "10g pumpkin seeds"],
    instructions: "Cook oats in oat milk 4–5 min. Stir in protein powder and honey. Poach eggs 3 min in simmering water. Serve oats topped with eggs, pumpkin seeds, cinnamon and a pinch of salt.",
    link: "https://www.bbcgoodfood.com/recipes/protein-porridge",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "b10", name: "Prawn & Avocado Egg Toast", slot: "Breakfast",
    cal: 410, protein: 36, carbs: 28, fats: 16,
    fullness: 4, flavor: "Zesty & Creamy",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["120g cooked king prawns", "2 slices wholegrain bread", "½ ripe avocado", "2 poached eggs", "lemon juice", "½ tsp chilli flakes", "fresh coriander", "sea salt"],
    instructions: "Toast bread. Mash avocado with lemon and salt. Spread on toast. Top each slice with a poached egg and prawns. Sprinkle chilli flakes and coriander. Eat immediately.",
    link: "https://www.bbcgoodfood.com/recipes/prawn-avocado-toast",
    rating: 0, locked: false, excluded: false, source: "web"
  },

  // ════════════════════════════════════════════════════════
  //  LUNCHES — 10 recipes, all lean-protein focused
  // ════════════════════════════════════════════════════════
  {
    id: "l1", name: "Harissa Chicken & Bulgur Bowl", slot: "Lunch",
    cal: 490, protein: 48, carbs: 44, fats: 9,
    fullness: 5, flavor: "Spicy & Earthy",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["200g chicken breast", "2 tbsp harissa paste", "100g bulgur wheat (dry)", "50g roasted red peppers", "½ cucumber (diced)", "fresh mint", "lemon juice", "1 tsp olive oil"],
    instructions: "Marinate chicken in harissa 30 min. Grill 6–7 min each side. Cook bulgur per pack. Toss bulgur with lemon, mint, olive oil. Slice chicken, serve over bulgur with peppers and cucumber.",
    link: "https://www.bbcgoodfood.com/recipes/harissa-chicken",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "l2", name: "Cajun Cod & Sweet Potato Bowl", slot: "Lunch",
    cal: 440, protein: 44, carbs: 44, fats: 7,
    fullness: 5, flavor: "Spicy & Smoky",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["200g cod fillet", "1½ tsp Cajun spice", "200g sweet potato (cubed)", "100g brown rice (cooked)", "½ red pepper (sliced)", "1 tsp olive oil", "fresh coriander", "lime wedge"],
    instructions: "Roast sweet potato and pepper in olive oil, 200°C for 25 min. Rub cod with Cajun spice, pan-fry 3–4 min per side. Build bowl: rice, sweet potato, pepper, cod. Finish with coriander and lime.",
    link: "https://www.bbcgoodfood.com/recipes/cajun-fish",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "l3", name: "Lean Turkey Mince Lettuce Wraps", slot: "Lunch",
    cal: 370, protein: 44, carbs: 16, fats: 11,
    fullness: 4, flavor: "Umami & Fresh",
    goal: ["Fat Loss", "Maintenance"],
    ingredients: ["250g lean turkey mince (5%)", "2 tbsp hoisin sauce", "1 tbsp low-sodium soy sauce", "1 tsp sesame oil", "3 garlic cloves (minced)", "1 tsp grated ginger", "100g water chestnuts", "8 baby gem lettuce leaves", "spring onions"],
    instructions: "Brown turkey with garlic and ginger over high heat. Add hoisin, soy, sesame oil and water chestnuts. Cook 3 min. Spoon into lettuce cups. Top with sliced spring onions.",
    link: "https://www.bbcgoodfood.com/recipes/turkey-lettuce-wraps",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "l4", name: "Lean Beef & Rice Meal Prep Bowl", slot: "Lunch",
    cal: 510, protein: 52, carbs: 46, fats: 10,
    fullness: 5, flavor: "Savory & Hearty",
    goal: ["Muscle Gain", "Maintenance"],
    ingredients: ["220g lean beef mince (5%)", "150g jasmine rice (cooked)", "½ onion (diced)", "2 garlic cloves", "1 tbsp soy sauce", "1 tsp Worcestershire sauce", "½ tsp smoked paprika", "100g broccoli (steamed)", "salt & pepper"],
    instructions: "Brown mince with onion and garlic over medium-high. Add soy, Worcestershire and paprika. Cook 5 min. Steam broccoli. Serve over rice. Batch 5 portions — keeps 4 days refrigerated.",
    link: "https://www.bbcgoodfood.com/recipes/beef-rice-bowl",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "l5", name: "Prawn & Avocado Rice Bowl", slot: "Lunch",
    cal: 460, protein: 40, carbs: 38, fats: 14,
    fullness: 5, flavor: "Zesty & Fresh",
    goal: ["Maintenance", "Muscle Gain"],
    ingredients: ["200g king prawns (raw)", "150g brown rice (cooked)", "½ avocado (sliced)", "cherry tomatoes (halved)", "½ cucumber (sliced)", "1 tbsp sriracha mayo", "lime juice", "fresh coriander", "1 tsp sesame seeds"],
    instructions: "Season prawns with garlic salt and lime. Pan-fry 2 min each side until pink. Build bowl: rice, prawns, avocado, tomatoes, cucumber. Drizzle sriracha mayo, squeeze lime, top with sesame and coriander.",
    link: "https://www.bbcgoodfood.com/recipes/prawn-bowl",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "l6", name: "Chicken Caesar Wrap (High-Protein)", slot: "Lunch",
    cal: 450, protein: 46, carbs: 32, fats: 12,
    fullness: 5, flavor: "Creamy & Savory",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["180g grilled chicken breast (sliced)", "1 large wholemeal wrap", "2 tbsp light Caesar dressing", "romaine lettuce leaves", "10g parmesan (grated)", "½ tsp cracked black pepper", "4 cherry tomatoes"],
    instructions: "Slice grilled chicken. Lay wrap flat. Spread Caesar dressing. Layer romaine, chicken, tomatoes, parmesan. Season with cracked pepper. Roll tightly. Wrap in foil — great for on-the-go.",
    link: "https://www.bbcgoodfood.com/recipes/chicken-caesar-wrap",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "l7", name: "Haddock & Roasted Veg Tray", slot: "Lunch",
    cal: 400, protein: 44, carbs: 26, fats: 9,
    fullness: 5, flavor: "Light & Smoky",
    goal: ["Fat Loss", "Maintenance"],
    ingredients: ["200g haddock fillet", "200g courgette (sliced)", "150g cherry tomatoes", "1 red onion (wedged)", "1 tsp smoked paprika", "½ tsp garlic powder", "1 tbsp olive oil", "lemon juice", "fresh parsley"],
    instructions: "Toss courgette, tomatoes and onion in olive oil, paprika and garlic. Roast 200°C for 20 min. Place haddock on top, season, return to oven 12 min. Finish with lemon juice and parsley.",
    link: "https://www.bbcgoodfood.com/recipes/haddock-traybake",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "l8", name: "Steak Strips & Chimichurri Rice Bowl", slot: "Lunch",
    cal: 530, protein: 50, carbs: 42, fats: 14,
    fullness: 5, flavor: "Bold & Herby",
    goal: ["Maintenance", "Muscle Gain"],
    ingredients: ["200g lean sirloin steak (strips)", "150g jasmine rice (cooked)", "½ red pepper (roasted)", "100g baby spinach", "2 tbsp chimichurri (parsley, garlic, olive oil, red wine vinegar, chilli)", "salt & pepper"],
    instructions: "Season steak strips, sear on very high heat 1–2 min per side for medium-rare. Rest 2 min. Make chimichurri by blending parsley, garlic, oil, vinegar, chilli. Bowl: rice, spinach, steak, pepper, drizzle chimichurri.",
    link: "https://www.bbcgoodfood.com/recipes/steak-bowl",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "l9", name: "Spicy Chicken & Black Bean Burrito Bowl", slot: "Lunch",
    cal: 500, protein: 50, carbs: 48, fats: 10,
    fullness: 5, flavor: "Spicy & Smoky",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["190g chicken breast", "1 tsp chipotle paste", "½ tsp cumin", "150g brown rice (cooked)", "100g black beans (tinned, drained)", "50g sweetcorn", "2 tbsp salsa", "30g 0% Greek yogurt (instead of sour cream)", "fresh coriander", "lime"],
    instructions: "Rub chicken in chipotle paste and cumin. Grill or pan-fry 6 min per side. Slice. Layer rice, beans, corn, chicken, salsa and yogurt. Top with coriander and lime. Great for batch prep.",
    link: "https://www.bbcgoodfood.com/recipes/burrito-bowl",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "l10", name: "Tuna & Quinoa Power Salad", slot: "Lunch",
    cal: 420, protein: 46, carbs: 34, fats: 9,
    fullness: 4, flavor: "Fresh & Zesty",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["2 tins tuna in spring water (drained)", "150g quinoa (cooked)", "½ cucumber (diced)", "cherry tomatoes (halved)", "½ red onion (finely sliced)", "2 tbsp lemon juice", "1 tbsp olive oil", "fresh parsley", "salt & pepper"],
    instructions: "Cook quinoa per pack, cool. Combine all ingredients, toss with lemon juice and olive oil. Season well. Best served same day. Keeps 2 days without dressing.",
    link: "https://www.bbcgoodfood.com/recipes/tuna-quinoa-salad",
    rating: 0, locked: false, excluded: false, source: "web"
  },

  // ════════════════════════════════════════════════════════
  //  DINNERS — 10 recipes, all lean-protein focused
  // ════════════════════════════════════════════════════════
  {
    id: "d1", name: "Lemon Garlic Chicken Traybake", slot: "Dinner",
    cal: 510, protein: 52, carbs: 32, fats: 15,
    fullness: 5, flavor: "Bright & Savory",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["220g chicken breast", "350g baby potatoes (halved)", "1 lemon (sliced)", "5 garlic cloves", "1 tbsp olive oil", "fresh thyme", "1 tsp paprika", "200g green beans", "salt & pepper"],
    instructions: "Toss potatoes and green beans with oil, garlic, thyme. Lay chicken on top, season with paprika. Top with lemon slices. Roast 200°C for 38 min until chicken is golden and cooked through.",
    link: "https://www.bbcgoodfood.com/recipes/lemon-chicken-traybake",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "d2", name: "Lean Beef & Broccoli Stir-Fry", slot: "Dinner",
    cal: 480, protein: 50, carbs: 26, fats: 14,
    fullness: 5, flavor: "Umami & Savory",
    goal: ["Maintenance", "Muscle Gain"],
    ingredients: ["220g lean beef strips (5% fat)", "300g broccoli florets", "2 tbsp oyster sauce", "1 tbsp low-sodium soy sauce", "1 tsp sesame oil", "3 garlic cloves", "1 tsp grated ginger", "120g jasmine rice (cooked)", "1 tsp cornstarch"],
    instructions: "Toss beef in cornstarch. Sear on high heat 2 min. Remove. Add garlic, ginger, broccoli, stir-fry 3 min. Return beef, pour in sauce, toss 1 min. Serve over rice.",
    link: "https://www.bbcgoodfood.com/recipes/beef-broccoli",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "d3", name: "Miso-Glazed Cod with Sesame Greens", slot: "Dinner",
    cal: 430, protein: 46, carbs: 22, fats: 11,
    fullness: 4, flavor: "Sweet & Umami",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["220g cod fillet", "2 tbsp white miso paste", "1 tbsp honey", "1 tbsp mirin", "1 tsp soy sauce", "200g bok choy (halved)", "1 tsp sesame oil", "1 tsp sesame seeds", "130g brown rice (cooked)"],
    instructions: "Mix miso, honey, mirin and soy. Marinate cod at least 1 hr. Grill 4–5 min under high heat until caramelised. Steam bok choy, toss in sesame oil and seeds. Serve over rice.",
    link: "https://www.bbcgoodfood.com/recipes/miso-cod",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "d4", name: "Turkey Mince Bolognese", slot: "Dinner",
    cal: 500, protein: 54, carbs: 42, fats: 10,
    fullness: 5, flavor: "Rich & Herby",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["250g lean turkey mince (5%)", "400g tin chopped tomatoes", "½ onion (diced)", "3 garlic cloves", "1 tsp Italian herbs", "1 tsp smoked paprika", "100g wholemeal pasta (dry)", "fresh basil", "10g parmesan (grated)", "salt & pepper"],
    instructions: "Brown turkey with onion and garlic. Add tomatoes, herbs and paprika. Simmer 20 min. Cook pasta al dente. Toss together. Top with basil and parmesan. Batch 4 portions — keeps 4 days.",
    link: "https://www.bbcgoodfood.com/recipes/turkey-bolognese",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "d5", name: "Cajun Salmon & Sweet Potato Mash", slot: "Dinner",
    cal: 520, protein: 46, carbs: 36, fats: 16,
    fullness: 5, flavor: "Spicy & Rich",
    goal: ["Maintenance", "Muscle Gain"],
    ingredients: ["200g salmon fillet", "1½ tsp Cajun spice", "350g sweet potato (cubed)", "1 tbsp low-fat butter", "100ml oat milk", "200g tenderstem broccoli", "lemon juice", "salt & pepper"],
    instructions: "Rub salmon in Cajun spice. Pan-fry skin-side down 4 min, flip 3 min. Boil sweet potato until tender, mash with butter and oat milk. Steam broccoli. Plate everything, finish with lemon juice.",
    link: "https://www.bbcgoodfood.com/recipes/cajun-salmon",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "d6", name: "Chicken & Chickpea Moroccan Stew", slot: "Dinner",
    cal: 490, protein: 50, carbs: 38, fats: 11,
    fullness: 5, flavor: "Warm & Aromatic",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["200g chicken breast (diced)", "1 tin chickpeas (drained)", "400g tin tomatoes", "1 tsp ras el hanout", "½ tsp cinnamon", "½ tsp cumin", "1 onion (diced)", "3 garlic cloves", "200ml chicken stock", "fresh coriander"],
    instructions: "Brown chicken in oil. Add onion, garlic, spices and cook 2 min. Add tomatoes, chickpeas, stock. Simmer 25 min. Serve with fresh coriander. Batch well — improves overnight.",
    link: "https://www.bbcgoodfood.com/recipes/moroccan-chicken",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "d7", name: "Lean Beef Taco Bowl", slot: "Dinner",
    cal: 500, protein: 50, carbs: 40, fats: 12,
    fullness: 5, flavor: "Smoky & Spicy",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["220g lean beef mince (5%)", "1 tsp cumin", "1 tsp smoked paprika", "½ tsp chilli powder", "150g brown rice (cooked)", "50g black beans (tinned)", "50g sweetcorn", "2 tbsp salsa", "30g 0% Greek yogurt", "fresh coriander"],
    instructions: "Brown mince with cumin, paprika and chilli. Build bowl: rice base, seasoned beef, beans, corn, salsa, dollop of yogurt. Top with coriander. Prep beef in bulk for the week.",
    link: "https://www.bbcgoodfood.com/recipes/taco-bowl",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "d8", name: "Garlic Butter Prawns & Cauliflower Rice", slot: "Dinner",
    cal: 350, protein: 40, carbs: 14, fats: 13,
    fullness: 4, flavor: "Buttery & Garlic",
    goal: ["Fat Loss", "Maintenance"],
    ingredients: ["250g king prawns (raw)", "300g cauliflower rice", "4 garlic cloves (sliced)", "1 tbsp light butter", "1 tbsp olive oil", "½ tsp chilli flakes", "lemon juice", "fresh parsley", "salt & pepper"],
    instructions: "Pulse cauliflower in blender to rice-size. Dry fry in pan 5 min. Set aside. Sauté garlic in butter and oil. Add prawns and chilli flakes. Cook 3 min until pink. Serve over cauliflower rice with lemon and parsley.",
    link: "https://www.bbcgoodfood.com/recipes/garlic-prawns",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "d9", name: "Turkey & Vegetable Stuffed Peppers", slot: "Dinner",
    cal: 420, protein: 46, carbs: 28, fats: 10,
    fullness: 5, flavor: "Savory & Sweet",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["250g lean turkey mince", "3 large bell peppers (halved)", "100g brown rice (cooked)", "1 tin tomatoes (half)", "1 tsp Italian herbs", "2 garlic cloves", "30g reduced-fat mozzarella", "salt & pepper"],
    instructions: "Brown turkey with garlic, herbs and half the tomatoes. Mix in rice. Fill pepper halves with mixture. Top with mozzarella. Bake 200°C for 30 min until peppers are tender and cheese is golden.",
    link: "https://www.bbcgoodfood.com/recipes/stuffed-peppers",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "d10", name: "Haddock Fish Cakes with Greens", slot: "Dinner",
    cal: 430, protein: 44, carbs: 30, fats: 11,
    fullness: 5, flavor: "Herby & Crispy",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["250g haddock (cooked, flaked)", "200g mashed potato", "2 tbsp fresh parsley (chopped)", "1 tsp Dijon mustard", "1 egg (beaten)", "30g breadcrumbs", "1 tsp olive oil", "200g tenderstem broccoli", "lemon wedge"],
    instructions: "Mix flaked haddock, mash, parsley, mustard. Shape into 4 cakes, dip in egg then breadcrumbs. Pan-fry in oil 3 min each side until golden. Steam broccoli. Serve with lemon. Batch and freeze well.",
    link: "https://www.bbcgoodfood.com/recipes/fish-cakes",
    rating: 0, locked: false, excluded: false, source: "web"
  },

  // ════════════════════════════════════════════════════════
  //  SNACKS — 10 recipes, all lean-protein focused (≥15g)
  // ════════════════════════════════════════════════════════
  {
    id: "s1", name: "Cottage Cheese & Cucumber Dip", slot: "Snack",
    cal: 160, protein: 20, carbs: 8, fats: 3,
    fullness: 4, flavor: "Cool & Herby",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["200g low-fat cottage cheese", "½ cucumber (grated)", "1 tbsp fresh dill", "½ tsp garlic powder", "lemon zest", "salt & pepper", "3 rice cakes"],
    instructions: "Mix cottage cheese with grated cucumber (squeeze out excess water), dill, garlic powder, lemon zest. Season. Serve with rice cakes. Keeps 2 days refrigerated.",
    link: "https://www.supervalu.ie/recipes",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "s2", name: "Greek Yogurt & Berry Pot", slot: "Snack",
    cal: 160, protein: 18, carbs: 16, fats: 1,
    fullness: 4, flavor: "Sweet & Tangy",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["180g 0% Greek yogurt", "100g mixed berries", "1 tsp honey", "pinch of cinnamon"],
    instructions: "Spoon yogurt into a pot. Top with berries, honey and cinnamon. Prep 5 pots every Sunday. Keeps all week. Quick, consistent, zero effort.",
    link: "https://www.supervalu.ie/recipes",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "s3", name: "Protein Shake & Banana", slot: "Snack",
    cal: 220, protein: 27, carbs: 24, fats: 3,
    fullness: 3, flavor: "Sweet & Creamy",
    goal: ["Muscle Gain", "Maintenance", "Fat Loss"],
    ingredients: ["1 scoop whey protein powder (30g)", "250ml oat milk", "1 medium banana"],
    instructions: "Shake or blend protein with oat milk. Eat banana alongside. Perfect post-workout or between meals. Most convenient high-protein snack.",
    link: "https://www.myprotein.com",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "s4", name: "Turkey & Cheese Roll-Ups", slot: "Snack",
    cal: 190, protein: 24, carbs: 3, fats: 9,
    fullness: 4, flavor: "Savory & Rich",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["100g lean turkey breast slices", "30g reduced-fat cheddar (sliced)", "1 tsp Dijon mustard", "cucumber strips", "cherry tomatoes"],
    instructions: "Lay turkey slices flat. Add cheese, cucumber strip and a smear of mustard. Roll tightly. Serve with cherry tomatoes. Zero cooking — prep in 2 minutes.",
    link: "https://www.supervalu.ie/recipes",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "s5", name: "Hard-Boiled Eggs & Edamame", slot: "Snack",
    cal: 200, protein: 20, carbs: 10, fats: 9,
    fullness: 4, flavor: "Mild & Nutty",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["2 hard-boiled eggs", "100g edamame (shelled, cooked)", "pinch of sea salt", "½ tsp chilli flakes", "1 tsp low-sodium soy sauce"],
    instructions: "Boil eggs 10 min, cool and peel. Toss edamame with soy and chilli. Serve together. Boil a batch of 10 eggs on Sunday for the week — keeps 5 days unpeeled.",
    link: "https://www.bbcgoodfood.com/recipes/edamame-snack",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "s6", name: "Tuna Rice Cake Stack", slot: "Snack",
    cal: 180, protein: 22, carbs: 14, fats: 3,
    fullness: 4, flavor: "Savory & Fresh",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["1 tin tuna in spring water (drained)", "4 rice cakes", "1 tbsp low-fat cream cheese", "cherry tomatoes (sliced)", "fresh chives", "black pepper", "lemon squeeze"],
    instructions: "Mix tuna with cream cheese, chives, pepper and lemon. Spread onto rice cakes. Top with sliced tomatoes. Eat immediately for crunch. Quick office-friendly snack.",
    link: "https://www.supervalu.ie/recipes",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "s7", name: "Smoked Salmon & Cottage Cheese Crispbreads", slot: "Snack",
    cal: 200, protein: 22, carbs: 12, fats: 6,
    fullness: 4, flavor: "Rich & Delicate",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["60g smoked salmon", "100g low-fat cottage cheese", "4 rye crispbreads", "fresh dill", "capers (1 tsp)", "lemon juice", "black pepper"],
    instructions: "Spread cottage cheese on crispbreads. Top with smoked salmon, capers and dill. Squeeze lemon, add black pepper. Elegant, high-protein, no cooking needed.",
    link: "https://www.bbcgoodfood.com/recipes/smoked-salmon-crispbread",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "s8", name: "Chicken & Hummus Veggie Dippers", slot: "Snack",
    cal: 220, protein: 26, carbs: 14, fats: 6,
    fullness: 4, flavor: "Savory & Creamy",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["100g cooked chicken breast (sliced)", "3 tbsp reduced-fat hummus", "celery sticks", "carrot sticks", "cucumber batons", "½ tsp smoked paprika"],
    instructions: "Slice pre-cooked chicken. Arrange with veggie sticks and hummus. Dust hummus with paprika. Meal-prep chicken in bulk Sunday. Effortless assembly throughout the week.",
    link: "https://www.supervalu.ie/recipes",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "s9", name: "Protein Oat Bars (Batch Bake)", slot: "Snack",
    cal: 210, protein: 18, carbs: 22, fats: 6,
    fullness: 4, flavor: "Sweet & Nutty",
    goal: ["Maintenance", "Muscle Gain"],
    ingredients: ["200g rolled oats", "2 scoops protein powder (50g)", "3 tbsp almond butter", "2 tbsp honey", "2 ripe bananas (mashed)", "1 tsp cinnamon", "30g dark chocolate chips", "pinch of salt"],
    instructions: "Mix all ingredients thoroughly. Press into lined 20cm tin. Bake 175°C for 20–22 min until golden. Cool, cut into 8 bars. Keeps 5 days at room temperature or freeze individually.",
    link: "https://www.bbcgoodfood.com/recipes/protein-bars",
    rating: 0, locked: false, excluded: false, source: "web"
  },
  {
    id: "s10", name: "Egg White Veggie Minis (Batch)", slot: "Snack",
    cal: 150, protein: 18, carbs: 6, fats: 5,
    fullness: 3, flavor: "Savory & Light",
    goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
    ingredients: ["6 egg whites", "1 whole egg", "½ red pepper (diced fine)", "30g spinach (chopped)", "20g reduced-fat feta (crumbled)", "½ tsp garlic powder", "½ tsp dried herbs", "cooking spray"],
    instructions: "Whisk eggs with garlic powder and herbs. Fold in pepper, spinach, feta. Pour into 6 sprayed mini muffin tins. Bake 180°C for 14–16 min until puffed and set. Batch Sunday. Keeps 5 days cold.",
    link: "https://www.bbcgoodfood.com/recipes/egg-muffins",
    rating: 0, locked: false, excluded: false, source: "web"
  },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const pct = (v, t) => t > 0 ? Math.round((v / t) * 100) : 0;

function generatePlan(targets, goal, customRecipes = []) {
  const allRecipes = [...RECIPE_DB, ...customRecipes].filter(r => !r.excluded);
  const goalFiltered = allRecipes.filter(r => r.goal.includes(goal));

  const getSlotRecipes = (slot) => {
    const slotRecs = goalFiltered.filter(r => r.slot === slot);
    if (!slotRecs.length) return allRecipes.filter(r => r.slot === slot);
    return slotRecs;
  };

  const pick = (arr, exclude = []) => {
    const available = arr.filter(r => !exclude.includes(r.id));
    const locked = available.filter(r => r.locked);
    const rated = available.filter(r => r.rating >= 4 && !r.locked);
    const rest = available.filter(r => r.rating < 4 && !r.locked);
    const pool = locked.length ? locked : rated.length > 1 ? rated : [...rated, ...rest];
    if (!pool.length) return available[0] || arr[0];
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const breakfasts = getSlotRecipes("Breakfast");
  const lunches = getSlotRecipes("Lunch");
  const dinners = getSlotRecipes("Dinner");
  const snacks = getSlotRecipes("Snack");

  const plan = {};
  const bfPicks = [], lPicks = [], dPicks = [], sPicks = [];

  DAYS.forEach((day, i) => {
    const bf = pick(breakfasts, i > 0 ? bfPicks.slice(-2).map(r => r.id) : []);
    const lu = pick(lunches, i > 0 ? lPicks.slice(-2).map(r => r.id) : []);
    const di = pick(dinners, i > 0 ? dPicks.slice(-2).map(r => r.id) : []);
    const sn = pick(snacks, i > 0 ? sPicks.slice(-1).map(r => r.id) : []);

    bfPicks.push(bf); lPicks.push(lu); dPicks.push(di); sPicks.push(sn);

    const meals = { Breakfast: bf, Lunch: lu, Snack: sn, Dinner: di };
    const adjusted = adjustMacros(meals, targets);
    plan[day] = adjusted;
  });

  return plan;
}

function adjustMacros(meals, targets) {
  const totalCal = Object.values(meals).reduce((s, m) => s + m.cal, 0);
  if (totalCal <= targets.cal && totalCal >= targets.cal * 0.95) return meals;

  const ratio = (targets.cal * 0.97) / totalCal;
  const adjusted = {};
  Object.entries(meals).forEach(([slot, m]) => {
    adjusted[slot] = {
      ...m,
      cal: Math.round(m.cal * ratio),
      protein: Math.round(m.protein * ratio),
      carbs: Math.round(m.carbs * ratio),
      fats: Math.round(m.fats * ratio),
      portionRatio: ratio,
    };
  });
  return adjusted;
}

function dayTotals(dayMeals) {
  return Object.values(dayMeals).reduce((acc, m) => ({
    cal: acc.cal + (m.cal || 0),
    protein: acc.protein + (m.protein || 0),
    carbs: acc.carbs + (m.carbs || 0),
    fats: acc.fats + (m.fats || 0),
  }), { cal: 0, protein: 0, carbs: 0, fats: 0 });
}

function buildGroceryList(plan) {
  const counts = {};
  Object.values(plan).forEach(day => {
    Object.values(day).forEach(meal => {
      if (!meal?.ingredients) return;
      meal.ingredients.forEach(ing => {
        const key = ing.toLowerCase().replace(/[\d.,½¼¾]/g, "").trim();
        counts[key] = (counts[key] || 0) + 1;
      });
    });
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}

const STORES = { Tesco: "🟢", Lidl: "🟡", Aldi: "🔴", SuperValu: "🔵" };
function assignStore(item) {
  const stores = Object.keys(STORES);
  return stores[item.length % stores.length];
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function MacroBar({ label, value, target, color }) {
  const p = Math.min(pct(value, target), 100);
  const over = value > target;
  return (
    <div className="mb-2">
      <div className="flex justify-between text-xs mb-1" style={{ fontFamily: "'Crimson Pro', serif" }}>
        <span style={{ color: "var(--text-muted)" }}>{label}</span>
        <span style={{ color: over ? "#c0392b" : "var(--text-primary)", fontWeight: 600 }}>
          {value}g / {target}g
        </span>
      </div>
      <div className="rounded-full overflow-hidden" style={{ height: 6, background: "var(--surface-alt)" }}>
        <div className="h-full rounded-full transition-all duration-700"
          style={{ width: `${p}%`, background: over ? "#c0392b" : color }} />
      </div>
    </div>
  );
}

function CalRing({ value, target }) {
  const p = Math.min(pct(value, target), 100);
  const r = 42, circ = 2 * Math.PI * r;
  const dash = circ * (p / 100);
  const over = value > target;
  return (
    <div className="relative flex items-center justify-center" style={{ width: 110, height: 110 }}>
      <svg width="110" height="110" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="55" cy="55" r={r} fill="none" stroke="var(--surface-alt)" strokeWidth="8" />
        <circle cx="55" cy="55" r={r} fill="none"
          stroke={over ? "#c0392b" : "var(--accent)"}
          strokeWidth="8" strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          style={{ transition: "stroke-dasharray 0.7s ease" }} />
      </svg>
      <div className="absolute text-center">
        <div style={{ fontSize: 22, fontWeight: 700, color: over ? "#c0392b" : "var(--text-primary)", fontFamily: "'Playfair Display', serif" }}>{value}</div>
        <div style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "'Crimson Pro', serif" }}>/ {target} kcal</div>
      </div>
    </div>
  );
}

function RecipeCard({ recipe, onRate, onLock, onExclude, onSwap, compact }) {
  if (!recipe) return null;
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="recipe-card" style={{
      background: "var(--card-bg)",
      borderRadius: 16,
      padding: compact ? "14px 16px" : "18px 20px",
      border: "1px solid var(--border)",
      transition: "box-shadow 0.2s",
      position: "relative",
    }}>
      {recipe.locked && (
        <span style={{ position: "absolute", top: 12, right: 12, fontSize: 14 }}>🔒</span>
      )}
      <div className="flex items-start gap-3">
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: compact ? 14 : 16, color: "var(--text-primary)", marginBottom: 4 }}>
            {recipe.name}
          </div>
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="chip">{recipe.slot}</span>
            <span className="chip" style={{ background: "var(--accent-soft)", color: "var(--accent-dark)" }}>{recipe.flavor}</span>
            <span className="chip">⬆ Fullness {recipe.fullness}/5</span>
          </div>
          <div className="flex gap-3 text-xs" style={{ color: "var(--text-muted)", fontFamily: "'Crimson Pro', serif" }}>
            <span>🔥 {recipe.cal} kcal</span>
            <span>🥩 {recipe.protein}g P</span>
            <span>🍚 {recipe.carbs}g C</span>
            <span>🧈 {recipe.fats}g F</span>
          </div>
        </div>
      </div>

      {!compact && (
        <>
          <div className="mt-3" style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "'Crimson Pro', serif" }}>
            <div style={{ fontWeight: 600, color: "var(--text-secondary)", marginBottom: 4 }}>Ingredients:</div>
            <div>{recipe.ingredients?.join(" · ")}</div>
          </div>
          <div className="mt-2" style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "'Crimson Pro', serif" }}>
            <div style={{ fontWeight: 600, color: "var(--text-secondary)", marginBottom: 2 }}>Method:</div>
            <div>{recipe.instructions}</div>
          </div>
          {recipe.link && (
            <a href={recipe.link} target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-block", marginTop: 8, fontSize: 11, color: "var(--accent)", textDecoration: "none", fontFamily: "'Crimson Pro', serif" }}>
              🔗 View Original Recipe ↗
            </a>
          )}
        </>
      )}

      <div className="flex items-center justify-between mt-3">
        <div className="flex gap-1">
          {stars.map(s => (
            <button key={s} onClick={() => onRate?.(recipe.id, s)}
              style={{ fontSize: 14, background: "none", border: "none", cursor: "pointer", opacity: recipe.rating >= s ? 1 : 0.3, padding: 0 }}>⭐</button>
          ))}
        </div>
        <div className="flex gap-2">
          {onSwap && <button className="btn-ghost" onClick={() => onSwap(recipe)}>🔁 Swap</button>}
          {onLock && <button className="btn-ghost" onClick={() => onLock(recipe.id)}>{recipe.locked ? "🔓" : "🔒"}</button>}
          {onExclude && <button className="btn-ghost" style={{ color: "#c0392b" }} onClick={() => onExclude(recipe.id)}>✕</button>}
        </div>
      </div>
    </div>
  );
}

// ─── TABS ─────────────────────────────────────────────────────────────────────

function Dashboard() {
  const { targets, goal, plan, setPlan, recipes, setRecipes, selectedDay, setSelectedDay } = useApp();
  const [hunger, setHunger] = useState({});
  const [showDetail, setShowDetail] = useState(null);

  const dayPlan = plan[selectedDay] || {};
  const totals = dayTotals(dayPlan);

  const handleRate = (id, rating) => {
    setRecipes(prev => prev.map(r => r.id === id ? { ...r, rating } : r));
    setPlan(prev => {
      const updated = { ...prev };
      Object.keys(updated).forEach(day => {
        MEAL_SLOTS.forEach(slot => {
          if (updated[day][slot]?.id === id) {
            updated[day] = { ...updated[day], [slot]: { ...updated[day][slot], rating } };
          }
        });
      });
      return updated;
    });
  };

  const handleLock = (id) => {
    setRecipes(prev => prev.map(r => r.id === id ? { ...r, locked: !r.locked } : r));
  };

  const handleExclude = (id) => {
    setRecipes(prev => prev.map(r => r.id === id ? { ...r, excluded: true } : r));
  };

  const handleSwap = (slot) => {
    const available = [...RECIPE_DB, ...recipes].filter(r =>
      !r.excluded && r.slot === slot && r.goal.includes(goal)
    );
    const current = dayPlan[slot];
    const pool = available.filter(r => r.id !== current?.id);
    if (!pool.length) return;
    const next = pool[Math.floor(Math.random() * pool.length)];
    const newDay = { ...dayPlan, [slot]: next };
    const adjusted = adjustMacros(newDay, targets);
    setPlan(prev => ({ ...prev, [selectedDay]: adjusted }));
  };

  const feedbackColor = { "Satisfied": "var(--accent)", "Still Hungry": "#e67e22", "Too Full": "#c0392b" };

  return (
    <div>
      {/* Day Selector */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {DAYS.map(d => {
          const dt = dayTotals(plan[d] || {});
          const ok = dt.cal >= targets.cal * 0.95 && dt.cal <= targets.cal;
          return (
            <button key={d} onClick={() => setSelectedDay(d)}
              className="day-btn"
              style={{
                background: selectedDay === d ? "var(--accent)" : "var(--card-bg)",
                color: selectedDay === d ? "#fff" : "var(--text-primary)",
                border: `1px solid ${ok && Object.keys(plan[d] || {}).length ? "var(--accent)" : "var(--border)"}`,
                borderRadius: 12, padding: "8px 14px", cursor: "pointer",
                fontFamily: "'Crimson Pro', serif", fontSize: 13, fontWeight: 600,
                minWidth: 54, flexShrink: 0, transition: "all 0.15s"
              }}>
              {d}
              {ok && Object.keys(plan[d] || {}).length > 0 && <div style={{ fontSize: 8, marginTop: 2 }}>✓</div>}
            </button>
          );
        })}
      </div>

      {/* Macros Summary */}
      <div className="card mb-6" style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
        <CalRing value={totals.cal} target={targets.cal} />
        <div style={{ flex: 1, minWidth: 180 }}>
          <MacroBar label="Protein" value={totals.protein} target={targets.protein} color="#c0392b" />
          <MacroBar label="Carbs" value={totals.carbs} target={targets.carbs} color="#e67e22" />
          <MacroBar label="Fats" value={totals.fats} target={targets.fats} color="#f39c12" />
        </div>
        <div style={{ minWidth: 90 }}>
          <div style={{ fontFamily: "'Crimson Pro', serif", fontSize: 12, color: "var(--text-muted)", marginBottom: 6 }}>Accuracy</div>
          {["cal", "protein", "carbs", "fats"].map(k => {
            const p = pct(totals[k], targets[k]);
            const ok = p >= 95 && p <= 100;
            return (
              <div key={k} className="flex items-center gap-2 mb-1">
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: ok ? "var(--accent)" : p > 100 ? "#c0392b" : "#e67e22" }} />
                <span style={{ fontSize: 11, fontFamily: "'Crimson Pro', serif", color: "var(--text-secondary)" }}>{k} {p}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Meals */}
      <div style={{ display: "grid", gap: 14 }}>
        {MEAL_SLOTS.map(slot => {
          const meal = dayPlan[slot];
          if (!meal) return null;
          return (
            <div key={slot} className="card" style={{ padding: "16px 20px" }}>
              <div className="flex items-center justify-between mb-3">
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, color: "var(--text-muted)", letterSpacing: 1, textTransform: "uppercase" }}>
                  {slot}
                </div>
                <button className="btn-ghost" onClick={() => handleSwap(slot)} style={{ fontSize: 12 }}>🔁 Swap</button>
              </div>
              <RecipeCard recipe={meal}
                onRate={handleRate}
                onLock={handleLock}
                onExclude={handleExclude}
                compact={showDetail !== `${selectedDay}-${slot}`}
              />
              <button className="btn-ghost mt-2 w-full" style={{ fontSize: 11 }}
                onClick={() => setShowDetail(showDetail === `${selectedDay}-${slot}` ? null : `${selectedDay}-${slot}`)}>
                {showDetail === `${selectedDay}-${slot}` ? "▲ Less" : "▼ Full Recipe"}
              </button>

              {/* Hunger Feedback */}
              <div className="flex gap-2 mt-3">
                {["Still Hungry", "Satisfied", "Too Full"].map(fb => (
                  <button key={fb} onClick={() => setHunger(h => ({ ...h, [`${selectedDay}-${slot}`]: fb }))}
                    className="feedback-btn"
                    style={{
                      background: hunger[`${selectedDay}-${slot}`] === fb ? feedbackColor[fb] : "var(--surface-alt)",
                      color: hunger[`${selectedDay}-${slot}`] === fb ? "#fff" : "var(--text-muted)",
                      border: "none", borderRadius: 20, padding: "5px 12px", fontSize: 11,
                      cursor: "pointer", fontFamily: "'Crimson Pro', serif", transition: "all 0.15s"
                    }}>
                    {fb}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {Object.keys(dayPlan).length === 0 && (
        <div className="card text-center" style={{ padding: 48, color: "var(--text-muted)", fontFamily: "'Crimson Pro', serif" }}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>🥗</div>
          <div style={{ fontSize: 18, marginBottom: 8, fontFamily: "'Playfair Display', serif" }}>No plan yet</div>
          <div>Set your targets and generate a plan to get started</div>
        </div>
      )}
    </div>
  );
}

function GroceryList() {
  const { plan } = useApp();
  const items = buildGroceryList(plan);
  const [checked, setChecked] = useState({});

  const toggle = (item) => setChecked(c => ({ ...c, [item]: !c[item] }));

  const byStore = {};
  items.forEach(([item]) => {
    const store = assignStore(item);
    if (!byStore[store]) byStore[store] = [];
    byStore[store].push(item);
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "var(--text-primary)" }}>Weekly Groceries</h2>
        <button className="btn-secondary" onClick={() => window.print()} style={{ fontSize: 12 }}>🖨 Print</button>
      </div>

      {items.length === 0 ? (
        <div className="card text-center" style={{ padding: 48, color: "var(--text-muted)", fontFamily: "'Crimson Pro', serif" }}>
          Generate a meal plan first to see your grocery list.
        </div>
      ) : (
        Object.entries(byStore).map(([store, storeItems]) => (
          <div key={store} className="card mb-4">
            <div className="flex items-center gap-2 mb-4">
              <span>{STORES[store]}</span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: "var(--text-primary)" }}>{store}</span>
            </div>
            {storeItems.map((item, i) => (
              <div key={i} className="flex items-center gap-3 py-2"
                style={{ borderBottom: i < storeItems.length - 1 ? "1px solid var(--border)" : "none" }}>
                <div onClick={() => toggle(item)} style={{
                  width: 20, height: 20, borderRadius: 6, border: "2px solid var(--border)",
                  background: checked[item] ? "var(--accent)" : "transparent",
                  cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, transition: "all 0.15s"
                }}>
                  {checked[item] && <span style={{ color: "#fff", fontSize: 12 }}>✓</span>}
                </div>
                <span style={{
                  fontFamily: "'Crimson Pro', serif", fontSize: 15,
                  color: checked[item] ? "var(--text-muted)" : "var(--text-primary)",
                  textDecoration: checked[item] ? "line-through" : "none",
                  textTransform: "capitalize", transition: "all 0.15s"
                }}>{item}</span>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

function MealPrep() {
  const { plan } = useApp();
  const prepItems = [];

  DAYS.slice(0, 7).forEach(day => {
    MEAL_SLOTS.forEach(slot => {
      const m = plan[day]?.[slot];
      if (m && !prepItems.find(p => p.id === m.id)) {
        prepItems.push(m);
      }
    });
  });

  const prepGroups = [
    { time: "30-40 min", label: "Proteins", items: prepItems.filter(m => m.protein > 30), emoji: "🥩" },
    { time: "20-25 min", label: "Grains & Carbs", items: prepItems.filter(m => m.carbs > 40), emoji: "🍚" },
    { time: "15-20 min", label: "Veg & Sides", items: prepItems.filter(m => m.cal < 350), emoji: "🥦" },
  ];

  return (
    <div>
      <div className="card mb-4" style={{ background: "var(--accent-soft)", border: "1px solid var(--accent-border)" }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, marginBottom: 8, color: "var(--text-primary)" }}>☀️ Sunday Batch Cook</div>
        <div style={{ fontFamily: "'Crimson Pro', serif", fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7 }}>
          Block out 2–3 hours on Sunday. Cook proteins first (longest), then grains, then veg. Store in airtight containers — most meals last 4 days in fridge. Snacks can last the full week.
        </div>
      </div>

      <div style={{ display: "grid", gap: 16 }}>
        {prepGroups.map(g => (
          <div key={g.label} className="card">
            <div className="flex items-center gap-2 mb-3">
              <span style={{ fontSize: 22 }}>{g.emoji}</span>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: "var(--text-primary)" }}>{g.label}</div>
                <div style={{ fontFamily: "'Crimson Pro', serif", fontSize: 12, color: "var(--text-muted)" }}>⏱ ~{g.time}</div>
              </div>
            </div>
            {g.items.length === 0 ? (
              <div style={{ fontFamily: "'Crimson Pro', serif", fontSize: 13, color: "var(--text-muted)" }}>Generate a plan to see prep items here.</div>
            ) : (
              g.items.map((item, i) => (
                <div key={i} className="py-2" style={{ borderBottom: i < g.items.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <div style={{ fontFamily: "'Crimson Pro', serif", fontSize: 14, color: "var(--text-primary)", marginBottom: 4 }}>{item.name}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "'Crimson Pro', serif" }}>
                    Store in fridge up to 4 days · Reheat in pan or microwave · Makes great leftovers
                  </div>
                </div>
              ))
            )}
          </div>
        ))}
      </div>

      <div className="card mt-4">
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, marginBottom: 12, color: "var(--text-primary)" }}>📦 Storage Guide</div>
        {[
          ["Cooked proteins (chicken, beef, fish)", "Airtight container", "3–4 days"],
          ["Grains (rice, bulgur, oats)", "Sealed jar or container", "5 days"],
          ["Soups & stews", "Pot with lid or containers", "4–5 days"],
          ["Snacks (balls, roasted chickpeas)", "Sealed bag or jar", "5–7 days"],
        ].map(([item, storage, life]) => (
          <div key={item} className="flex gap-3 py-2" style={{ borderBottom: "1px solid var(--border)", fontFamily: "'Crimson Pro', serif", fontSize: 13 }}>
            <div style={{ flex: 1, color: "var(--text-primary)" }}>{item}</div>
            <div style={{ color: "var(--text-muted)" }}>{storage}</div>
            <div style={{ color: "var(--accent)", fontWeight: 600, minWidth: 50 }}>{life}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MyRecipes() {
  const { recipes, setRecipes } = useApp();
  const [filter, setFilter] = useState("All");
  const allSlots = ["All", ...MEAL_SLOTS];

  const handleRate = (id, rating) => setRecipes(prev => prev.map(r => r.id === id ? { ...r, rating } : r));
  const handleLock = (id) => setRecipes(prev => prev.map(r => r.id === id ? { ...r, locked: !r.locked } : r));
  const handleExclude = (id) => setRecipes(prev => prev.map(r => r.id === id ? { ...r, excluded: !r.excluded } : r));

  const allRecipes = [...RECIPE_DB, ...recipes];
  const filtered = filter === "All" ? allRecipes : allRecipes.filter(r => r.slot === filter);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "var(--text-primary)" }}>Recipe Library</h2>
        <span style={{ fontFamily: "'Crimson Pro', serif", fontSize: 13, color: "var(--text-muted)" }}>{filtered.length} recipes</span>
      </div>

      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {allSlots.map(s => (
          <button key={s} onClick={() => setFilter(s)}
            style={{
              background: filter === s ? "var(--accent)" : "var(--card-bg)",
              color: filter === s ? "#fff" : "var(--text-muted)",
              border: "1px solid var(--border)", borderRadius: 20, padding: "6px 16px",
              cursor: "pointer", fontFamily: "'Crimson Pro', serif", fontSize: 13,
              whiteSpace: "nowrap", transition: "all 0.15s", flexShrink: 0
            }}>
            {s}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gap: 14 }}>
        {filtered.map(r => (
          <RecipeCard key={r.id} recipe={r}
            onRate={handleRate} onLock={handleLock} onExclude={handleExclude} />
        ))}
      </div>
    </div>
  );
}

function AddRecipe() {
  const { recipes, setRecipes } = useApp();
  const empty = { name: "", slot: "Breakfast", cal: "", protein: "", carbs: "", fats: "", grams: "", ingredients: "", instructions: "", flavor: "" };
  const [form, setForm] = useState(empty);
  const [saved, setSaved] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.name || !form.cal) return;
    const id = `custom-${Date.now()}`;
    const newRecipe = {
      id, name: form.name, slot: form.slot,
      cal: Number(form.cal), protein: Number(form.protein),
      carbs: Number(form.carbs), fats: Number(form.fats),
      grams: Number(form.grams),
      ingredients: form.ingredients.split("\n").filter(Boolean),
      instructions: form.instructions,
      flavor: form.flavor || "Custom",
      fullness: 3, rating: 0, locked: false, excluded: false,
      goal: ["Fat Loss", "Maintenance", "Muscle Gain"],
      source: "custom",
    };
    setRecipes(prev => [...prev, newRecipe]);
    setForm(empty);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const inputStyle = {
    width: "100%", background: "var(--surface-alt)", border: "1px solid var(--border)",
    borderRadius: 10, padding: "10px 14px", color: "var(--text-primary)",
    fontFamily: "'Crimson Pro', serif", fontSize: 15, outline: "none",
    boxSizing: "border-box"
  };
  const labelStyle = { fontFamily: "'Crimson Pro', serif", fontSize: 13, color: "var(--text-muted)", display: "block", marginBottom: 6 };

  return (
    <div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "var(--text-primary)", marginBottom: 20 }}>Add Custom Recipe</h2>

      <div className="card" style={{ display: "grid", gap: 18 }}>
        <div>
          <label style={labelStyle}>Recipe Name *</label>
          <input style={inputStyle} value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Spiced Turkey Bowl" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label style={labelStyle}>Meal Slot</label>
            <select style={inputStyle} value={form.slot} onChange={e => set("slot", e.target.value)}>
              {MEAL_SLOTS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Flavor Profile</label>
            <input style={inputStyle} value={form.flavor} onChange={e => set("flavor", e.target.value)} placeholder="e.g. Spicy & Savory" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[["cal", "Calories (kcal) *"], ["grams", "Serving (g)"]].map(([k, l]) => (
            <div key={k}>
              <label style={labelStyle}>{l}</label>
              <input style={inputStyle} type="number" value={form[k]} onChange={e => set(k, e.target.value)} />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[["protein", "Protein (g)"], ["carbs", "Carbs (g)"], ["fats", "Fats (g)"]].map(([k, l]) => (
            <div key={k}>
              <label style={labelStyle}>{l}</label>
              <input style={inputStyle} type="number" value={form[k]} onChange={e => set(k, e.target.value)} />
            </div>
          ))}
        </div>
        <div>
          <label style={labelStyle}>Ingredients (one per line)</label>
          <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 100 }}
            value={form.ingredients} onChange={e => set("ingredients", e.target.value)}
            placeholder={"200g chicken breast\n1 tsp smoked paprika\n..."}
          />
        </div>
        <div>
          <label style={labelStyle}>Instructions</label>
          <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 80 }}
            value={form.instructions} onChange={e => set("instructions", e.target.value)}
            placeholder="How to prepare this recipe..."
          />
        </div>
        <button onClick={handleSave}
          style={{
            background: "var(--accent)", color: "#fff", border: "none", borderRadius: 12,
            padding: "13px 24px", fontFamily: "'Playfair Display', serif", fontSize: 16,
            cursor: "pointer", fontWeight: 700, transition: "opacity 0.15s"
          }}>
          {saved ? "✅ Recipe Saved!" : "Save to My Recipes"}
        </button>
      </div>

      {recipes.length > 0 && (
        <div className="mt-6">
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, marginBottom: 12, color: "var(--text-secondary)" }}>My Custom Recipes</h3>
          <div style={{ display: "grid", gap: 12 }}>
            {recipes.map(r => (
              <RecipeCard key={r.id} recipe={r} compact />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SettingsPanel({ onClose }) {
  const { targets, setTargets, goal, setGoal, darkMode, setDarkMode, setPlan, recipes } = useApp();
  const [local, setLocal] = useState({ ...targets });

  const set = (k, v) => setLocal(l => ({ ...l, [k]: Number(v) }));

  const handleGenerate = () => {
    setTargets(local);
    const newPlan = generatePlan(local, goal, recipes);
    setPlan(newPlan);
    onClose?.();
  };

  const inputStyle = {
    width: "100%", background: "var(--surface-alt)", border: "1px solid var(--border)",
    borderRadius: 10, padding: "10px 14px", color: "var(--text-primary)",
    fontFamily: "'Crimson Pro', serif", fontSize: 15, outline: "none",
    boxSizing: "border-box"
  };
  const labelStyle = { fontFamily: "'Crimson Pro', serif", fontSize: 13, color: "var(--text-muted)", display: "block", marginBottom: 6 };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "flex-end", background: "rgba(0,0,0,0.4)" }}
      onClick={e => e.target === e.currentTarget && onClose?.()}>
      <div style={{ width: "100%", maxWidth: 480, margin: "0 auto", background: "var(--bg)", borderRadius: "24px 24px 0 0", padding: "28px 24px 40px", maxHeight: "90vh", overflowY: "auto" }}>
        <div className="flex items-center justify-between mb-6">
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "var(--text-primary)" }}>Your Targets</h2>
          <button onClick={onClose} style={{ background: "var(--surface-alt)", border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", fontSize: 16, color: "var(--text-muted)" }}>✕</button>
        </div>

        <div style={{ display: "grid", gap: 16 }}>
          <div>
            <label style={labelStyle}>Daily Calories</label>
            <input style={inputStyle} type="number" value={local.cal} onChange={e => set("cal", e.target.value)} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[["protein", "Protein (g)"], ["carbs", "Carbs (g)"], ["fats", "Fats (g)"]].map(([k, l]) => (
              <div key={k}>
                <label style={labelStyle}>{l}</label>
                <input style={inputStyle} type="number" value={local[k]} onChange={e => set(k, e.target.value)} />
              </div>
            ))}
          </div>

          <div>
            <label style={labelStyle}>Fitness Goal</label>
            <div className="flex gap-2">
              {GOALS.map(g => (
                <button key={g} onClick={() => setGoal(g)}
                  style={{
                    flex: 1, background: goal === g ? "var(--accent)" : "var(--surface-alt)",
                    color: goal === g ? "#fff" : "var(--text-muted)",
                    border: "1px solid var(--border)", borderRadius: 10, padding: "8px 4px",
                    cursor: "pointer", fontFamily: "'Crimson Pro', serif", fontSize: 12,
                    transition: "all 0.15s"
                  }}>
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span style={{ fontFamily: "'Crimson Pro', serif", fontSize: 15, color: "var(--text-primary)" }}>Night Mode</span>
            <div onClick={() => setDarkMode(d => !d)}
              style={{
                width: 48, height: 26, borderRadius: 13, background: darkMode ? "var(--accent)" : "var(--surface-alt)",
                position: "relative", cursor: "pointer", transition: "background 0.2s"
              }}>
              <div style={{
                position: "absolute", top: 3, left: darkMode ? 25 : 3,
                width: 20, height: 20, borderRadius: "50%", background: "#fff",
                transition: "left 0.2s"
              }} />
            </div>
          </div>

          <button onClick={handleGenerate}
            style={{
              background: "var(--accent)", color: "#fff", border: "none", borderRadius: 12,
              padding: "14px", fontFamily: "'Playfair Display', serif", fontSize: 17,
              cursor: "pointer", fontWeight: 700, transition: "opacity 0.15s"
            }}>
            ✨ Generate 7-Day Plan
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── ROOT APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [targets, setTargets] = useState(() => {
    try { const s = localStorage.getItem("nt_targets"); return s ? JSON.parse(s) : { cal: 2000, protein: 150, carbs: 200, fats: 60 }; } catch { return { cal: 2000, protein: 150, carbs: 200, fats: 60 }; }
  });
  const [goal, setGoal] = useState(() => localStorage.getItem("nt_goal") || "Maintenance");
  const [plan, setPlan] = useState(() => {
    try { const s = localStorage.getItem("nt_plan"); return s ? JSON.parse(s) : {}; } catch { return {}; }
  });
  const [recipes, setRecipes] = useState(() => {
    try { const s = localStorage.getItem("nt_recipes"); return s ? JSON.parse(s) : []; } catch { return []; }
  });
  const [tab, setTab] = useState(0);
  const [selectedDay, setSelectedDay] = useState("Mon");
  const [showSettings, setShowSettings] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("nt_dark") === "true");

  useEffect(() => { localStorage.setItem("nt_targets", JSON.stringify(targets)); }, [targets]);
  useEffect(() => { localStorage.setItem("nt_goal", goal); }, [goal]);
  useEffect(() => { localStorage.setItem("nt_plan", JSON.stringify(plan)); }, [plan]);
  useEffect(() => { localStorage.setItem("nt_recipes", JSON.stringify(recipes)); }, [recipes]);
  useEffect(() => { localStorage.setItem("nt_dark", darkMode); }, [darkMode]);

  const ctx = { targets, setTargets, goal, setGoal, plan, setPlan, recipes, setRecipes, selectedDay, setSelectedDay, darkMode, setDarkMode };

  const COLORS = {
    light: {
      "--bg": "#f7f3ef",
      "--card-bg": "#ffffff",
      "--surface-alt": "#f0ebe4",
      "--border": "#e8e0d6",
      "--text-primary": "#2c2316",
      "--text-secondary": "#5a4e3f",
      "--text-muted": "#9b8b78",
      "--accent": "#8b6f47",
      "--accent-soft": "#f5ede2",
      "--accent-border": "#d4b896",
      "--accent-dark": "#6b5035",
    },
    dark: {
      "--bg": "#1a1612",
      "--card-bg": "#242018",
      "--surface-alt": "#2e2a24",
      "--border": "#3d3830",
      "--text-primary": "#f0e8dc",
      "--text-secondary": "#c4b49e",
      "--text-muted": "#8a7a68",
      "--accent": "#c49a6c",
      "--accent-soft": "#2e2318",
      "--accent-border": "#5a4030",
      "--accent-dark": "#e8c49a",
    }
  };

  const theme = darkMode ? COLORS.dark : COLORS.light;

  const ICONS = ["📊", "🛒", "🍱", "📚", "➕"];
  const tabComponents = [<Dashboard />, <GroceryList />, <MealPrep />, <MyRecipes />, <AddRecipe />];

  return (
    <AppContext.Provider value={ctx}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Crimson+Pro:wght@400;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: var(--bg); }
        .card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 18px; padding: 20px; }
        .chip { background: var(--surface-alt); color: var(--text-muted); border-radius: 20px; padding: 3px 10px; font-size: 11px; font-family: 'Crimson Pro', serif; }
        .btn-ghost { background: var(--surface-alt); border: none; border-radius: 8px; padding: 5px 10px; color: var(--text-muted); cursor: pointer; font-family: 'Crimson Pro', serif; font-size: 12px; transition: all 0.15s; }
        .btn-ghost:hover { background: var(--border); }
        .btn-secondary { background: var(--surface-alt); border: 1px solid var(--border); border-radius: 10px; padding: 8px 16px; color: var(--text-secondary); cursor: pointer; font-family: 'Crimson Pro', serif; font-size: 13px; }
        .recipe-card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
        .grid { display: grid; }
        .grid-cols-2 { grid-template-columns: 1fr 1fr; }
        .grid-cols-3 { grid-template-columns: 1fr 1fr 1fr; }
        .flex { display: flex; }
        .flex-wrap { flex-wrap: wrap; }
        .items-center { align-items: center; }
        .items-start { align-items: flex-start; }
        .justify-between { justify-content: space-between; }
        .justify-center { justify-content: center; }
        .gap-1 { gap: 4px; }
        .gap-2 { gap: 8px; }
        .gap-3 { gap: 12px; }
        .gap-4 { gap: 16px; }
        .gap-5 { gap: 20px; }
        .mb-1 { margin-bottom: 4px; }
        .mb-2 { margin-bottom: 8px; }
        .mb-3 { margin-bottom: 12px; }
        .mb-4 { margin-bottom: 16px; }
        .mb-5 { margin-bottom: 20px; }
        .mb-6 { margin-bottom: 24px; }
        .mt-2 { margin-top: 8px; }
        .mt-3 { margin-top: 12px; }
        .mt-4 { margin-top: 16px; }
        .mt-6 { margin-top: 24px; }
        .py-2 { padding-top: 8px; padding-bottom: 8px; }
        .pb-1 { padding-bottom: 4px; }
        .text-xs { font-size: 12px; }
        .text-center { text-align: center; }
        .overflow-x-auto { overflow-x: auto; }
        .overflow-y-auto { overflow-y: auto; }
        .w-full { width: 100%; }
        .min-w-0 { min-width: 0; }
        .relative { position: relative; }
        .absolute { position: absolute; }
        .fixed { position: fixed; }
        .inset-0 { top: 0; left: 0; right: 0; bottom: 0; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
      `}</style>

      <div style={{ ...Object.fromEntries(Object.entries(theme).map(([k, v]) => [k, v])), minHeight: "100vh", background: "var(--bg)", fontFamily: "'Crimson Pro', serif", maxWidth: 480, margin: "0 auto", position: "relative" }}>

        {/* Header */}
        <div style={{ position: "sticky", top: 0, zIndex: 100, background: "var(--bg)", borderBottom: "1px solid var(--border)", padding: "14px 20px" }}>
          <div className="flex items-center justify-between">
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: "var(--text-primary)" }}>NutriPlan</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 1 }}>{goal} · {targets.cal} kcal</div>
            </div>
            <button onClick={() => setShowSettings(true)} style={{ background: "var(--surface-alt)", border: "1px solid var(--border)", borderRadius: 12, padding: "8px 14px", cursor: "pointer", fontFamily: "'Crimson Pro', serif", fontSize: 13, color: "var(--text-secondary)" }}>
              ⚙ Setup
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ padding: "20px 16px 100px" }}>
          {tabComponents[tab]}
        </div>

        {/* Bottom Nav */}
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, background: "var(--bg)", borderTop: "1px solid var(--border)", padding: "8px 0 10px", zIndex: 100 }}>
          <div className="flex justify-between" style={{ padding: "0 8px" }}>
            {TABS.map((t, i) => (
              <button key={t} onClick={() => setTab(i)}
                style={{
                  flex: 1, background: "none", border: "none", cursor: "pointer",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                  padding: "4px 2px"
                }}>
                <span style={{ fontSize: 18 }}>{ICONS[i]}</span>
                <span style={{
                  fontSize: 9, fontFamily: "'Crimson Pro', serif",
                  color: tab === i ? "var(--accent)" : "var(--text-muted)",
                  fontWeight: tab === i ? 600 : 400
                }}>{t === "Grocery List" ? "Grocery" : t === "My Recipes" ? "Recipes" : t === "Add Recipe" ? "Add" : t === "Meal Prep" ? "Prep" : t}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Settings Drawer */}
        {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}
      </div>
    </AppContext.Provider>
  );
}
