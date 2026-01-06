(function () {
  const STORAGE_LANG = "cookitup_lang";

  const I18N = {
    en: {
      brand_slogan: "From Stove to Plate in a Culinary Race",
      auth_signin: "Sign in / Sign up",
      auth_account: "Your Account",
      visitors: "Visitors",
      new_survey: "New survey",
      survey_title: "Food Preferences Survey",
      survey_subtitle: "Pick your vibe and constraints. We’ll match recipes instantly.",
      label_cuisine: "Favorite cuisine",
      label_meal: "Meal type",
      label_temp: "Hot or cold?",
      label_diet: "Diet preference",
      label_spice: "Spice level",
      label_time: "Max cooking time (minutes)",
      label_dislikes: "Anything you dislike? (comma-separated)",
      placeholder_dislikes: "e.g. mushrooms, shrimp",
      select_one: "Select one",
      get_recipes: "Get recipes",
      chef_corner: "Chef’s Corner",
      chef_corner_hint: "Sign in to track your completed dishes. Until then, enjoy a fancy-kitchen cook session.",
      completed_dishes: "Completed Dishes",
      your_matches: "Your Matches",
      results_hint: "Fill the survey to see recipes.",

      back: "Back",
      footer_feedback: "Leave feedback",
      footer_contact: "Contact",
      footer_rights: "© 2025 Cook It Up. All rights reserved.",

      login_subtitle: "Sign in to save your cooking progress.",
      login_title: "Sign in",
      login_desc: "Use your username to keep things personalized.",
      username: "Username",
      password: "Password",
      remember_me: "Remember me",
      not_a_member: "Not a member yet?",
      sign_up: "Sign Up",

      signup_subtitle: "Create an account (demo UI).",
      signup_title: "Sign up",
      signup_desc: "Enter your details to get started.",
      name: "Name",
      phone_number: "Phone number",
      email_address: "Email address",
      confirm_password: "Confirm password",
      already_have_account: "Already have an account?",

      account_subtitle: "Manage your account and sign out.",
      account_title: "Your Account",
      account_settings: "Settings",
      account_preferences: "Preferences",
      account_subscriptions: "Subscriptions",
      sign_out: "Sign out",
      account_settings_desc: "Account security and basic settings (demo placeholder).",
      account_preferences_desc: "Cuisine and cooking preferences (demo placeholder).",
      account_subscriptions_desc: "Billing and subscription options (demo placeholder).",

      recipe_subtitle: "Check off ingredients and cook with confidence.",
      ingredients: "Ingredients",
      ingredients_hint: "Tick items as you gather them.",
      i_have_all: "I have all",

      steps_subtitle: "Follow the steps and cook the dish.",
      cooking_steps: "Cooking Steps",
      cooked_it_up: "You Cooked It Up",

      login_err_missing: "Please enter username and password.",
      login_ok_redirect: "Signed in (demo). Redirecting...",
      signup_err_fields: "Please fill in all fields.",
      signup_err_mismatch: "Passwords do not match.",
      signup_ok_redirect: "Account created (demo). Redirecting to sign in...",
      signup_flash_created: "Account created (demo). Please sign in.",
      signed_out: "Signed out.",

      recipe_missing_id_title: "Missing recipe id",
      recipe_missing_id_hint: "Go back and choose a dish from matches.",
      recipe_loading: "Loading recipe...",
      recipe_ingredients_checklist: "Ingredients checklist",
      recipe_tip: "Tip: check off ingredients as you collect them.",
      recipe_could_not_load: "Could not load recipe",
      recipe_no_ingredients: "No ingredients found.",

      steps_missing_id_title: "Missing recipe id",
      steps_missing_id_hint: "Go back and choose a dish from matches.",
      steps_loading: "Loading steps...",
      steps_could_not_load: "Could not load steps",
      steps_no_steps: "No steps found for this dish.",
      steps_all_done: "All steps completed.",
      steps_check_box: "Check the box to continue.",
      ingredient_count_one: "1 ingredient",
      ingredient_count_many: "{n} ingredients",
      step_of: "Step {current} of {total}",
      completed_of: "Completed {done}/{total}"
    },
    zh: {
      brand_slogan: "从炉灶到餐盘，一场美味竞速",
      auth_signin: "登录 / 注册",
      auth_account: "我的账户",
      visitors: "访客",
      new_survey: "新问卷",
      survey_title: "饮食偏好问卷",
      survey_subtitle: "选择你的口味与限制，我们会立刻匹配食谱。",
      label_cuisine: "喜欢的菜系",
      label_meal: "餐别",
      label_temp: "热的还是冷的？",
      label_diet: "饮食偏好",
      label_spice: "辣度",
      label_time: "最长烹饪时间（分钟）",
      label_dislikes: "不喜欢什么？（逗号分隔）",
      placeholder_dislikes: "例如：蘑菇、虾",
      select_one: "请选择",
      get_recipes: "获取食谱",
      chef_corner: "主厨角",
      chef_corner_hint: "登录后可追踪已完成菜品。登录前先欣赏一段高级厨房烹饪视频。",
      completed_dishes: "已完成菜品",
      your_matches: "你的匹配",
      results_hint: "填写问卷即可看到食谱。",

      back: "返回",
      footer_feedback: "留下反馈",
      footer_contact: "联系",
      footer_rights: "© 2025 Cook It Up。保留所有权利。",

      login_subtitle: "登录以保存你的烹饪进度。",
      login_title: "登录",
      login_desc: "使用用户名以保持个性化。",
      username: "用户名",
      password: "密码",
      remember_me: "记住我",
      not_a_member: "还不是会员？",
      sign_up: "注册",

      signup_subtitle: "创建账户（演示界面）。",
      signup_title: "注册",
      signup_desc: "输入信息开始使用。",
      name: "姓名",
      phone_number: "电话号码",
      email_address: "电子邮箱",
      confirm_password: "确认密码",
      already_have_account: "已有账户？",

      account_subtitle: "管理账户并退出登录。",
      account_title: "我的账户",
      account_settings: "设置",
      account_preferences: "偏好",
      account_subscriptions: "订阅",
      sign_out: "退出登录",
      account_settings_desc: "账户安全与基础设置（演示占位）。",
      account_preferences_desc: "菜系与烹饪偏好（演示占位）。",
      account_subscriptions_desc: "账单与订阅选项（演示占位）。",

      recipe_subtitle: "勾选食材，自信下厨。",
      ingredients: "食材",
      ingredients_hint: "准备食材时勾选。",
      i_have_all: "我都准备好了",

      steps_subtitle: "跟随步骤完成这道菜。",
      cooking_steps: "烹饪步骤",
      cooked_it_up: "我做完啦",

      login_err_missing: "请输入用户名和密码。",
      login_ok_redirect: "已登录（演示）。正在跳转...",
      signup_err_fields: "请填写所有字段。",
      signup_err_mismatch: "两次密码不一致。",
      signup_ok_redirect: "账户已创建（演示）。正在跳转到登录...",
      signup_flash_created: "账户已创建（演示）。请登录。",
      signed_out: "已退出登录。",

      recipe_missing_id_title: "缺少食谱ID",
      recipe_missing_id_hint: "返回并从匹配中选择一道菜。",
      recipe_loading: "正在加载食谱...",
      recipe_ingredients_checklist: "食材清单",
      recipe_tip: "提示：收集食材时可勾选。",
      recipe_could_not_load: "无法加载食谱",
      recipe_no_ingredients: "未找到食材。",

      steps_missing_id_title: "缺少食谱ID",
      steps_missing_id_hint: "返回并从匹配中选择一道菜。",
      steps_loading: "正在加载步骤...",
      steps_could_not_load: "无法加载步骤",
      steps_no_steps: "该菜品没有步骤。",
      steps_all_done: "所有步骤已完成。",
      steps_check_box: "勾选复选框继续。",
      ingredient_count_one: "1 个食材",
      ingredient_count_many: "{n} 个食材",
      step_of: "第 {current} 步 / 共 {total} 步",
      completed_of: "已完成 {done}/{total}"
    },
    hi: {
      brand_slogan: "चूल्हे से प्लेट तक, स्वाद की रेस",
      auth_signin: "साइन इन / साइन अप",
      auth_account: "आपका अकाउंट",
      visitors: "आगंतुक",
      new_survey: "नई सर्वे",
      survey_title: "फूड प्रेफरेंस सर्वे",
      survey_subtitle: "अपनी पसंद और सीमाएँ चुनें—हम तुरंत रेसिपी मैच करेंगे।",
      label_cuisine: "पसंदीदा व्यंजन",
      label_meal: "मील टाइप",
      label_temp: "गरम या ठंडा?",
      label_diet: "डाइट प्रेफरेंस",
      label_spice: "मसाले का स्तर",
      label_time: "अधिकतम कुकिंग समय (मिनट)",
      label_dislikes: "क्या पसंद नहीं? (कॉमा से अलग)",
      placeholder_dislikes: "जैसे: मशरूम, झींगा",
      select_one: "एक चुनें",
      get_recipes: "रेसिपी देखें",
      chef_corner: "शेफ कॉर्नर",
      chef_corner_hint: "कंप्लीटेड डिशेस ट्रैक करने के लिए साइन इन करें। तब तक एक फैंसी किचन कुकिंग वीडियो देखें।",
      completed_dishes: "कंप्लीटेड डिशेस",
      your_matches: "आपके मैच",
      results_hint: "रेसिपी देखने के लिए सर्वे भरें।",

      back: "वापस",
      footer_feedback: "फीडबैक दें",
      footer_contact: "संपर्क",
      footer_rights: "© 2025 Cook It Up. सर्वाधिकार सुरक्षित।",

      login_subtitle: "अपनी कुकिंग प्रोग्रेस सेव करने के लिए साइन इन करें।",
      login_title: "साइन इन",
      login_desc: "पर्सनलाइज़ रखने के लिए अपना यूज़रनेम उपयोग करें।",
      username: "यूज़रनेम",
      password: "पासवर्ड",
      remember_me: "मुझे याद रखें",
      not_a_member: "अभी मेंबर नहीं हैं?",
      sign_up: "साइन अप",

      signup_subtitle: "अकाउंट बनाएं (डेमो UI)।",
      signup_title: "साइन अप",
      signup_desc: "शुरू करने के लिए अपनी डिटेल्स भरें।",
      name: "नाम",
      phone_number: "फोन नंबर",
      email_address: "ईमेल",
      confirm_password: "पासवर्ड कन्फर्म",
      already_have_account: "पहले से अकाउंट है?",

      account_subtitle: "अपना अकाउंट मैनेज करें और साइन आउट करें।",
      account_title: "आपका अकाउंट",
      account_settings: "सेटिंग्स",
      account_preferences: "प्रेफरेंसेज़",
      account_subscriptions: "सब्सक्रिप्शन्स",
      sign_out: "साइन आउट",
      account_settings_desc: "अकाउंट सिक्योरिटी और बेसिक सेटिंग्स (डेमो)।",
      account_preferences_desc: "क्यूज़ीन और कुकिंग प्रेफरेंसेज़ (डेमो)।",
      account_subscriptions_desc: "बिलिंग और सब्सक्रिप्शन विकल्प (डेमो)।",

      recipe_subtitle: "इंग्रेडिएंट्स चेक करें और कॉन्फिडेंस से पकाएं।",
      ingredients: "सामग्री",
      ingredients_hint: "सामग्री जुटाते समय टिक करें।",
      i_have_all: "मेरे पास सब है",

      steps_subtitle: "स्टेप्स फॉलो करें और डिश पकाएं।",
      cooking_steps: "कुकिंग स्टेप्स",
      cooked_it_up: "आपने बना लिया",

      login_err_missing: "कृपया यूज़रनेम और पासवर्ड दर्ज करें।",
      login_ok_redirect: "साइन इन (डेमो)। रीडायरेक्ट हो रहा है...",
      signup_err_fields: "कृपया सभी फ़ील्ड भरें।",
      signup_err_mismatch: "पासवर्ड मैच नहीं हो रहे।",
      signup_ok_redirect: "अकाउंट बन गया (डेमो)। साइन इन पर जा रहे हैं...",
      signup_flash_created: "अकाउंट बन गया (डेमो)। कृपया साइन इन करें।",
      signed_out: "साइन आउट हो गया।",

      recipe_missing_id_title: "रेसिपी ID गायब है",
      recipe_missing_id_hint: "वापस जाएं और मैच से डिश चुनें।",
      recipe_loading: "रेसिपी लोड हो रही है...",
      recipe_ingredients_checklist: "सामग्री चेकलिस्ट",
      recipe_tip: "टिप: सामग्री जुटाते समय टिक करते जाएँ।",
      recipe_could_not_load: "रेसिपी लोड नहीं हो सकी",
      recipe_no_ingredients: "कोई सामग्री नहीं मिली।",

      steps_missing_id_title: "रेसिपी ID गायब है",
      steps_missing_id_hint: "वापस जाएं और मैच से डिश चुनें।",
      steps_loading: "स्टेप्स लोड हो रहे हैं...",
      steps_could_not_load: "स्टेप्स लोड नहीं हो सके",
      steps_no_steps: "इस डिश के लिए स्टेप्स नहीं मिले।",
      steps_all_done: "सभी स्टेप्स पूरे हो गए।",
      steps_check_box: "आगे बढ़ने के लिए बॉक्स चेक करें।",
      ingredient_count_one: "1 सामग्री",
      ingredient_count_many: "{n} सामग्री",
      step_of: "स्टेप {current} / {total}",
      completed_of: "पूरा हुआ {done}/{total}"
    },
    es: {
      brand_slogan: "De la estufa al plato en una carrera culinaria",
      auth_signin: "Iniciar sesión / Registrarse",
      auth_account: "Tu cuenta",
      visitors: "Visitantes",
      new_survey: "Nueva encuesta",
      survey_title: "Encuesta de preferencias",
      survey_subtitle: "Elige tu estilo y restricciones. Te daremos recetas al instante.",
      label_cuisine: "Cocina favorita",
      label_meal: "Tipo de comida",
      label_temp: "¿Caliente o frío?",
      label_diet: "Preferencia de dieta",
      label_spice: "Nivel de picante",
      label_time: "Tiempo máximo (minutos)",
      label_dislikes: "¿Qué no te gusta? (separado por comas)",
      placeholder_dislikes: "p. ej., champiñones, camarón",
      select_one: "Selecciona una",
      get_recipes: "Obtener recetas",
      chef_corner: "Rincón del chef",
      chef_corner_hint: "Inicia sesión para guardar tus platos completados. Mientras tanto, disfruta un video de cocina elegante.",
      completed_dishes: "Platos completados",
      your_matches: "Tus coincidencias",
      results_hint: "Completa la encuesta para ver recetas.",

      back: "Volver",
      footer_feedback: "Dejar comentario",
      footer_contact: "Contacto",
      footer_rights: "© 2025 Cook It Up. Todos los derechos reservados.",

      login_subtitle: "Inicia sesión para guardar tu progreso.",
      login_title: "Iniciar sesión",
      login_desc: "Usa tu nombre de usuario para mantenerlo personalizado.",
      username: "Usuario",
      password: "Contraseña",
      remember_me: "Recordarme",
      not_a_member: "¿Aún no eres miembro?",
      sign_up: "Registrarse",

      signup_subtitle: "Crea una cuenta (demo UI).",
      signup_title: "Registrarse",
      signup_desc: "Ingresa tus datos para comenzar.",
      name: "Nombre",
      phone_number: "Número de teléfono",
      email_address: "Correo electrónico",
      confirm_password: "Confirmar contraseña",
      already_have_account: "¿Ya tienes una cuenta?",

      account_subtitle: "Administra tu cuenta y cierra sesión.",
      account_title: "Tu cuenta",
      account_settings: "Configuración",
      account_preferences: "Preferencias",
      account_subscriptions: "Suscripciones",
      sign_out: "Cerrar sesión",
      account_settings_desc: "Seguridad y configuración básica (demo).",
      account_preferences_desc: "Preferencias de cocina (demo).",
      account_subscriptions_desc: "Opciones de facturación y suscripción (demo).",

      recipe_subtitle: "Marca ingredientes y cocina con confianza.",
      ingredients: "Ingredientes",
      ingredients_hint: "Marca los elementos al reunirlos.",
      i_have_all: "Tengo todo",

      steps_subtitle: "Sigue los pasos y cocina el plato.",
      cooking_steps: "Pasos de cocina",
      cooked_it_up: "Lo cocinaste",

      login_err_missing: "Por favor ingresa usuario y contraseña.",
      login_ok_redirect: "Sesión iniciada (demo). Redirigiendo...",
      signup_err_fields: "Por favor completa todos los campos.",
      signup_err_mismatch: "Las contraseñas no coinciden.",
      signup_ok_redirect: "Cuenta creada (demo). Redirigiendo a iniciar sesión...",
      signup_flash_created: "Cuenta creada (demo). Por favor inicia sesión.",
      signed_out: "Sesión cerrada.",

      recipe_missing_id_title: "Falta el id de receta",
      recipe_missing_id_hint: "Vuelve y elige un plato.",
      recipe_loading: "Cargando receta...",
      recipe_ingredients_checklist: "Lista de ingredientes",
      recipe_tip: "Consejo: marca ingredientes al reunirlos.",
      recipe_could_not_load: "No se pudo cargar la receta",
      recipe_no_ingredients: "No se encontraron ingredientes.",

      steps_missing_id_title: "Falta el id de receta",
      steps_missing_id_hint: "Vuelve y elige un plato.",
      steps_loading: "Cargando pasos...",
      steps_could_not_load: "No se pudieron cargar los pasos",
      steps_no_steps: "No hay pasos para este plato.",
      steps_all_done: "Todos los pasos completados.",
      steps_check_box: "Marca la casilla para continuar.",
      ingredient_count_one: "1 ingrediente",
      ingredient_count_many: "{n} ingredientes",
      step_of: "Paso {current} de {total}",
      completed_of: "Completado {done}/{total}"
    },
    fr: {
      brand_slogan: "De la cuisinière à l’assiette dans une course culinaire",
      auth_signin: "Se connecter / S’inscrire",
      auth_account: "Votre compte",
      visitors: "Visiteurs",
      new_survey: "Nouveau sondage",
      survey_title: "Sondage de préférences",
      survey_subtitle: "Choisissez vos goûts et contraintes. Nous matchons des recettes instantanément.",
      label_cuisine: "Cuisine préférée",
      label_meal: "Type de repas",
      label_temp: "Chaud ou froid ?",
      label_diet: "Préférence alimentaire",
      label_spice: "Niveau d’épices",
      label_time: "Temps max (minutes)",
      label_dislikes: "Ce que vous n’aimez pas ? (séparé par des virgules)",
      placeholder_dislikes: "ex. champignons, crevettes",
      select_one: "Sélectionner",
      get_recipes: "Voir les recettes",
      chef_corner: "Coin du chef",
      chef_corner_hint: "Connectez-vous pour suivre vos plats terminés. En attendant, profitez d’une vidéo en cuisine raffinée.",
      completed_dishes: "Plats terminés",
      your_matches: "Vos correspondances",
      results_hint: "Remplissez le sondage pour voir des recettes.",

      back: "Retour",
      footer_feedback: "Laisser un avis",
      footer_contact: "Contact",
      footer_rights: "© 2025 Cook It Up. Tous droits réservés.",

      login_subtitle: "Connectez-vous pour enregistrer votre progression.",
      login_title: "Se connecter",
      login_desc: "Utilisez votre nom d’utilisateur pour personnaliser.",
      username: "Nom d’utilisateur",
      password: "Mot de passe",
      remember_me: "Se souvenir de moi",
      not_a_member: "Pas encore membre ?",
      sign_up: "S’inscrire",

      signup_subtitle: "Créer un compte (démo UI).",
      signup_title: "S’inscrire",
      signup_desc: "Saisissez vos informations pour commencer.",
      name: "Nom",
      phone_number: "Numéro de téléphone",
      email_address: "Adresse e-mail",
      confirm_password: "Confirmer le mot de passe",
      already_have_account: "Vous avez déjà un compte ?",

      account_subtitle: "Gérez votre compte et déconnectez-vous.",
      account_title: "Votre compte",
      account_settings: "Paramètres",
      account_preferences: "Préférences",
      account_subscriptions: "Abonnements",
      sign_out: "Se déconnecter",
      account_settings_desc: "Sécurité et paramètres de base (démo).",
      account_preferences_desc: "Préférences culinaires (démo).",
      account_subscriptions_desc: "Facturation et abonnements (démo).",

      recipe_subtitle: "Cochez les ingrédients et cuisinez en confiance.",
      ingredients: "Ingrédients",
      ingredients_hint: "Cochez au fur et à mesure.",
      i_have_all: "J’ai tout",

      steps_subtitle: "Suivez les étapes et cuisinez le plat.",
      cooking_steps: "Étapes de cuisine",
      cooked_it_up: "Vous l’avez réussi",

      login_err_missing: "Veuillez saisir le nom d’utilisateur et le mot de passe.",
      login_ok_redirect: "Connecté (démo). Redirection...",
      signup_err_fields: "Veuillez remplir tous les champs.",
      signup_err_mismatch: "Les mots de passe ne correspondent pas.",
      signup_ok_redirect: "Compte créé (démo). Redirection vers connexion...",
      signup_flash_created: "Compte créé (démo). Veuillez vous connecter.",
      signed_out: "Déconnecté.",

      recipe_missing_id_title: "ID de recette manquant",
      recipe_missing_id_hint: "Revenez et choisissez un plat.",
      recipe_loading: "Chargement de la recette...",
      recipe_ingredients_checklist: "Checklist des ingrédients",
      recipe_tip: "Astuce : cochez les ingrédients en les rassemblant.",
      recipe_could_not_load: "Impossible de charger la recette",
      recipe_no_ingredients: "Aucun ingrédient trouvé.",

      steps_missing_id_title: "ID de recette manquant",
      steps_missing_id_hint: "Revenez et choisissez un plat.",
      steps_loading: "Chargement des étapes...",
      steps_could_not_load: "Impossible de charger les étapes",
      steps_no_steps: "Aucune étape pour ce plat.",
      steps_all_done: "Toutes les étapes sont terminées.",
      steps_check_box: "Cochez la case pour continuer.",
      ingredient_count_one: "1 ingrédient",
      ingredient_count_many: "{n} ingrédients",
      step_of: "Étape {current} sur {total}",
      completed_of: "Terminé {done}/{total}"
    }
  };

  let currentLang = "en";

  function getLang() {
    try {
      const saved = localStorage.getItem(STORAGE_LANG);
      if (saved && I18N[saved]) return saved;
    } catch {
      // ignore
    }
    return "en";
  }

  function setLang(lang) {
    currentLang = I18N[lang] ? lang : "en";
    try {
      localStorage.setItem(STORAGE_LANG, currentLang);
    } catch {
      // ignore
    }
    try {
      document.documentElement.lang = currentLang;
    } catch {
      // ignore
    }
  }

  function formatTemplate(str, vars) {
    if (!vars) return str;
    let out = String(str);
    for (const [k, v] of Object.entries(vars)) {
      out = out.replaceAll(`{${k}}`, String(v));
    }
    return out;
  }

  function t(key, vars) {
    const dict = I18N[currentLang] || I18N.en;
    const raw = dict[key] || (I18N.en && I18N.en[key]) || key;
    return formatTemplate(raw, vars);
  }

  function applyTranslations(root = document) {
    const nodes = root.querySelectorAll("[data-i18n]");
    for (const n of nodes) {
      const key = n.getAttribute("data-i18n");
      if (!key) continue;
      n.textContent = t(key);
    }

    const placeholderNodes = root.querySelectorAll("[data-i18n-placeholder]");
    for (const n of placeholderNodes) {
      const key = n.getAttribute("data-i18n-placeholder");
      if (!key) continue;
      n.setAttribute("placeholder", t(key));
    }
  }

  function initLangSelect(selectEl) {
    if (!selectEl) return;
    selectEl.value = currentLang;
    selectEl.addEventListener("change", () => {
      setLang(String(selectEl.value || "en"));
      applyTranslations();
    });
  }

  function initPage() {
    currentLang = getLang();
    setLang(currentLang);
    initLangSelect(document.getElementById("langSelect"));
    applyTranslations();
  }

  window.CookItUpI18n = {
    I18N,
    STORAGE_LANG,
    getLang,
    setLang,
    t,
    applyTranslations,
    initPage
  };

  window.addEventListener("storage", (e) => {
    if (!e || e.key !== STORAGE_LANG) return;
    initPage();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => initPage());
  } else {
    initPage();
  }
})();
