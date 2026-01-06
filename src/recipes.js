function clampInt(value, min, max, fallback) {
  const n = Number.parseInt(String(value), 10);
  if (Number.isNaN(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizePreferences(raw) {
  const cuisine = typeof raw.cuisine === "string" ? raw.cuisine.trim().toLowerCase() : "";
  const temperature = typeof raw.temperature === "string" ? raw.temperature.trim().toLowerCase() : "";
  const diet = typeof raw.diet === "string" ? raw.diet.trim().toLowerCase() : "";
  const maxTimeMinutes = clampInt(raw.maxTimeMinutes, 10, 180, 30);
  const spiceLevel = clampInt(raw.spiceLevel, 0, 10, 5);
  const mealType = typeof raw.mealType === "string" ? raw.mealType.trim().toLowerCase() : "";
  const dislikes = Array.isArray(raw.dislikes)
    ? raw.dislikes
        .map((d) => String(d).trim().toLowerCase())
        .filter(Boolean)
    : typeof raw.dislikes === "string"
      ? raw.dislikes
          .split(",")
          .map((d) => d.trim().toLowerCase())
          .filter(Boolean)
      : [];

  return {
    cuisine,
    temperature,
    diet,
    maxTimeMinutes,
    spiceLevel,
    mealType,
    dislikes
  };
}

const RECIPES = [
  {
    id: "spicy-chicken-tacos",
    title: "Spicy Chicken Tacos",
    imageQuery: "spicy chicken tacos",
    cuisine: "mexican",
    temperature: "hot",
    diet: "omnivore",
    mealType: "dinner",
    timeMinutes: 30,
    spice: 8,
    tags: ["quick", "street-food"],
    ingredients: [
      "Chicken thighs or breast",
      "Taco tortillas",
      "Onion + cilantro",
      "Lime",
      "Chipotle or chili powder",
      "Garlic",
      "Salt"
    ],
    steps: [
      "Season chicken with chili, garlic, salt; sear until cooked.",
      "Warm tortillas; slice chicken.",
      "Assemble with onion, cilantro, lime."
    ]
  },
  {
    id: "kung-pao-chicken",
    title: "Kung Pao Chicken",
    imageQuery: "kung pao chicken",
    cuisine: "chinese",
    temperature: "hot",
    diet: "omnivore",
    mealType: "dinner",
    timeMinutes: 25,
    spice: 7,
    tags: ["stir-fry", "quick"],
    ingredients: [
      "Chicken",
      "Soy sauce",
      "Garlic",
      "Ginger",
      "Dried chilies",
      "Peanuts",
      "Scallions"
    ],
    steps: [
      "Cut chicken and toss with soy sauce; prep garlic/ginger.",
      "Stir-fry chicken until cooked; add aromatics and chilies.",
      "Toss with peanuts and scallions; serve hot."
    ]
  },
  {
    id: "chana-masala",
    title: "Chana Masala",
    imageQuery: "chana masala",
    cuisine: "indian",
    temperature: "hot",
    diet: "vegan",
    mealType: "dinner",
    timeMinutes: 35,
    spice: 6,
    tags: ["one-pot", "high-protein"],
    ingredients: [
      "Chickpeas",
      "Onion",
      "Tomatoes",
      "Garlic",
      "Ginger",
      "Garam masala",
      "Cumin",
      "Chili powder"
    ],
    steps: [
      "Sauté onion, garlic, ginger until fragrant.",
      "Add tomatoes and spices; simmer into a thick sauce.",
      "Add chickpeas; simmer and serve with rice or flatbread."
    ]
  },
  {
    id: "mediterranean-chickpea-salad",
    title: "Mediterranean Chickpea Salad",
    imageQuery: "chickpea salad mediterranean",
    cuisine: "mediterranean",
    temperature: "cold",
    diet: "vegetarian",
    mealType: "lunch",
    timeMinutes: 15,
    spice: 2,
    tags: ["no-cook", "high-protein"],
    ingredients: [
      "Chickpeas",
      "Cucumber",
      "Tomatoes",
      "Red onion",
      "Olive oil",
      "Lemon",
      "Feta (optional)",
      "Salt + pepper"
    ],
    steps: [
      "Chop vegetables; rinse chickpeas.",
      "Toss with olive oil + lemon; season.",
      "Add feta if desired and serve chilled."
    ]
  },
  {
    id: "creamy-mushroom-risotto",
    title: "Creamy Mushroom Risotto",
    imageQuery: "mushroom risotto",
    cuisine: "italian",
    temperature: "hot",
    diet: "vegetarian",
    mealType: "dinner",
    timeMinutes: 45,
    spice: 1,
    tags: ["comfort-food"],
    ingredients: [
      "Arborio rice",
      "Mushrooms",
      "Onion",
      "Vegetable stock",
      "Butter",
      "Parmesan",
      "Salt + pepper"
    ],
    steps: [
      "Sauté onion + mushrooms.",
      "Toast rice; add stock gradually, stirring.",
      "Finish with butter + parmesan."
    ]
  },
  {
    id: "thai-green-curry",
    title: "Thai Green Curry",
    imageQuery: "thai green curry",
    cuisine: "thai",
    temperature: "hot",
    diet: "pescatarian",
    mealType: "dinner",
    timeMinutes: 35,
    spice: 7,
    tags: ["one-pot"],
    ingredients: [
      "Green curry paste",
      "Coconut milk",
      "Vegetables (pepper, zucchini)",
      "Shrimp or tofu",
      "Fish sauce (optional)",
      "Basil",
      "Jasmine rice"
    ],
    steps: [
      "Fry curry paste briefly.",
      "Add coconut milk + veg; simmer.",
      "Add protein; finish with basil; serve with rice."
    ]
  },
  {
    id: "classic-pancakes",
    title: "Classic Fluffy Pancakes",
    imageQuery: "fluffy pancakes",
    cuisine: "american",
    temperature: "hot",
    diet: "vegetarian",
    mealType: "breakfast",
    timeMinutes: 20,
    spice: 0,
    tags: ["kid-friendly"],
    ingredients: [
      "Flour",
      "Baking powder",
      "Milk",
      "Egg",
      "Butter",
      "Sugar",
      "Salt"
    ],
    steps: [
      "Mix dry; whisk wet; combine.",
      "Cook on medium skillet until bubbles form; flip.",
      "Serve with fruit or syrup."
    ]
  },
  {
    id: "spicy-ramen-bowl",
    title: "Spicy Ramen Bowl",
    imageQuery: "spicy ramen bowl",
    cuisine: "japanese",
    temperature: "hot",
    diet: "omnivore",
    mealType: "lunch",
    timeMinutes: 25,
    spice: 6,
    tags: ["quick"],
    ingredients: [
      "Ramen noodles",
      "Broth",
      "Soy sauce",
      "Chili oil",
      "Egg",
      "Scallions"
    ],
    steps: [
      "Simmer broth with soy + chili oil.",
      "Cook noodles; soft-boil egg.",
      "Assemble bowl; top with scallions."
    ]
  }
];

function scoreRecipe(prefs, recipe) {
  let score = 0;

  if (prefs.cuisine && recipe.cuisine === prefs.cuisine) score += 4;
  if (prefs.temperature && recipe.temperature === prefs.temperature) score += 2;
  if (prefs.mealType && recipe.mealType === prefs.mealType) score += 2;

  if (prefs.diet) {
    const isVegetarian = recipe.diet === "vegetarian";
    const isVegan = recipe.diet === "vegan";

    if (prefs.diet === "vegan") {
      score += isVegan ? 4 : -10;
    } else if (prefs.diet === "vegetarian") {
      score += isVegetarian || isVegan ? 3 : -6;
    } else if (prefs.diet === "pescatarian") {
      score += recipe.diet === "pescatarian" || isVegetarian || isVegan ? 2 : -4;
    }
  }

  const timeDelta = Math.abs(recipe.timeMinutes - prefs.maxTimeMinutes);
  score += Math.max(0, 3 - Math.floor(timeDelta / 15));

  const spiceDelta = Math.abs(recipe.spice - prefs.spiceLevel);
  score += Math.max(0, 3 - Math.floor(spiceDelta / 2));

  if (prefs.dislikes.length > 0) {
    const ingredientsText = recipe.ingredients.join(" ").toLowerCase();
    for (const bad of prefs.dislikes) {
      if (bad && ingredientsText.includes(bad)) score -= 3;
    }
  }

  return score;
}

function getRecipeMatches(rawPreferences) {
  const normalizedPreferences = normalizePreferences(rawPreferences);

  function passesDiet(prefs, recipe) {
    if (!prefs.diet) return true;
    const isVegetarian = recipe.diet === "vegetarian";
    const isVegan = recipe.diet === "vegan";

    if (prefs.diet === "vegan") return isVegan;
    if (prefs.diet === "vegetarian") return isVegetarian || isVegan;
    if (prefs.diet === "pescatarian") return recipe.diet === "pescatarian" || isVegetarian || isVegan;
    if (prefs.diet === "omnivore") return true;
    return true;
  }

  function filterRecipes(prefs, level) {
    return RECIPES.filter((r) => {
      // level 0: strict (cuisine + temperature + mealType)
      // level 1: relax mealType/temperature (cuisine only)
      // level 2: relax cuisine too (any cuisine)
      if (level === 0) {
        if (prefs.cuisine && r.cuisine !== prefs.cuisine) return false;
        if (prefs.temperature && r.temperature !== prefs.temperature) return false;
        if (prefs.mealType && r.mealType !== prefs.mealType) return false;
      } else if (level === 1) {
        if (prefs.cuisine && r.cuisine !== prefs.cuisine) return false;
      }

      return passesDiet(prefs, r);
    });
  }

  let filtered = filterRecipes(normalizedPreferences, 0);
  const didRelaxMealAndTemp = filtered.length === 0;
  if (filtered.length === 0) filtered = filterRecipes(normalizedPreferences, 1);
  const didRelaxCuisine = filtered.length === 0;
  if (filtered.length === 0) filtered = filterRecipes(normalizedPreferences, 2);

  // Final fallback: if diet filtering eliminates everything, relax diet too.
  const didRelaxDiet = filtered.length === 0 && Boolean(normalizedPreferences.diet);
  if (didRelaxDiet) {
    const prefsNoDiet = { ...normalizedPreferences, diet: "" };
    filtered = filterRecipes(prefsNoDiet, 1);
    if (filtered.length === 0) filtered = filterRecipes(prefsNoDiet, 2);
  }

  const scored = filtered
    .map((r) => ({ recipe: r, score: scoreRecipe(normalizedPreferences, r) }))
    .filter((x) => x.score > -5)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((x) => x.recipe);

  const notes = [];
  if (!normalizedPreferences.cuisine) notes.push("Tip: pick a cuisine to get more targeted matches.");
  if (!normalizedPreferences.temperature) notes.push("Tip: choose hot/cold to filter better.");
  if (didRelaxMealAndTemp) {
    notes.push("No recipes match your exact selections yet. Showing closest matches for your chosen cuisine.");
  }
  if (didRelaxCuisine) {
    notes.push("Still no matches for that cuisine. Showing popular picks from all cuisines.");
  }
  if (didRelaxDiet) {
    notes.push("No matches found for that diet selection. Showing closest matches regardless of diet.");
  }
  if (filtered.length === 0) notes.push("No recipes match your exact selections yet. Try a different cuisine/meal type, or we can add more recipes.");

  return {
    normalizedPreferences,
    recipes: scored,
    notes
  };
}

module.exports = {
  getRecipeMatches,
  getRecipeById: (id) => {
    const key = String(id || "").trim();
    if (!key) return null;
    return RECIPES.find((r) => r && String(r.id) === key) || null;
  }
};
