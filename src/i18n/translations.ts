import type { ActivityLevel, DeficitTier, EquipmentType, Language, MuscleGroup, SetTag } from '../types';

export interface Translations {
  appName: string;
  nav: {
    dashboard: string;
    workout: string;
    routines: string;
    library: string;
    nutrition: string;
    history: string;
    tools: string;
  };
  common: {
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    add: string;
    close: string;
    search: string;
    all: string;
    today: string;
    restDay: string;
    active: string;
    start: string;
    finish: string;
    confirm: string;
    reset: string;
    apply: string;
    reps: string;
    sets: string;
    weight: string;
    volume: string;
    duration: string;
    minutes: string;
    kcal: string;
    grams: string;
    ml: string;
    hoursAgo: string;
    ready: string;
    noData: string;
    offlineBanner: string;
    installApp: string;
    installIOS: string;
    iosGuideTitle: string;
    iosGuideStep1: string;
    iosGuideStep2: string;
  };
  muscles: Record<MuscleGroup, string>;
  equipment: Record<EquipmentType, string>;
  setTags: Record<SetTag, { short: string; label: string }>;
  weekdays: [string, string, string, string, string, string, string];
  dashboard: {
    todaysPlan: string;
    startWorkout: string;
    resumeWorkout: string;
    quickEmptyWorkout: string;
    streak: string;
    days: string;
    monthlyConsistency: string;
    sessionsThisMonth: string;
    muscleRecovery: string;
    fatigued: string;
    recovering: string;
    recovered: string;
    frontView: string;
    backView: string;
    tapMuscleHint: string;
    dailyNutrition: string;
    remaining: string;
    consumed: string;
    burned: string;
    waterIntake: string;
    waterGoal: string;
    recentPRs: string;
    noPRsYet: string;
    quickTools: string;
    openPlateCalc: string;
    openCalories: string;
  };
  workout: {
    activeSession: string;
    noActiveWorkout: string;
    pickSplitToStart: string;
    finishWorkout: string;
    discardWorkout: string;
    wakeLockOn: string;
    wakeLockOff: string;
    previous: string;
    est1RM: string;
    prBadge: string;
    addSet: string;
    addExercise: string;
    swapExercise: string;
    formGuide: string;
    startPos: string;
    endPos: string;
    restTimer: string;
    skipRest: string;
    pause: string;
    resume: string;
    intensity: string;
    low: string;
    moderate: string;
    high: string;
    sessionComplete: string;
    totalVolume: string;
    completedSets: string;
    prsAchieved: string;
    estBurned: string;
    saveToHistory: string;
    smartSwapTitle: string;
    smartSwapSubtitle: string;
    selectReplacement: string;
    noAlternatives: string;
  };
  routines: {
    title: string;
    subtitle: string;
    activeSplit: string;
    setAsActive: string;
    createCustom: string;
    editSplit: string;
    deleteSplit: string;
    splitName: string;
    daysPerWeek: string;
    dayName: string;
    weeklySchedule: string;
    targetSets: string;
    targetReps: string;
    restSec: string;
    moveUp: string;
    moveDown: string;
    startThisDay: string;
    addExerciseToDay: string;
    builderTitle: string;
    saveRoutine: string;
    builtIn: string;
    custom: string;
    exercisesCount: string;
  };
  library: {
    title: string;
    searchPlaceholder: string;
    addCustomExercise: string;
    exerciseName: string;
    primaryMuscle: string;
    equipmentType: string;
    cue1: string;
    cue2: string;
    uploadPhoto: string;
    photoHint: string;
    formCues: string;
    secondary: string;
    customTag: string;
    resultsCount: string;
  };
  nutrition: {
    title: string;
    calculatorTitle: string;
    gender: string;
    male: string;
    female: string;
    age: string;
    heightCm: string;
    weightKg: string;
    activityLevel: string;
    activities: Record<ActivityLevel, string>;
    bmr: string;
    tdee: string;
    tiers: Record<DeficitTier, { title: string; subtitle: string }>;
    protein: string;
    carbs: string;
    fat: string;
    dailyTrackerTitle: string;
    target: string;
    foodName: string;
    caloriesInput: string;
    proteinOptional: string;
    logMeal: string;
    todaysMeals: string;
    noMealsToday: string;
    bodyWeightTitle: string;
    logWeight: string;
    rawWeight: string;
    movingAvg7d: string;
    recentEntries: string;
  };
  history: {
    title: string;
    monthlyCalendar: string;
    activityHeatmap: string;
    planned: string;
    completed: string;
    rest: string;
    searchHistory: string;
    workoutLog: string;
    noSessions: string;
    setsCompleted: string;
    deleteSession: string;
  };
  tools: {
    title: string;
    plateCalcTitle: string;
    targetWeight: string;
    barWeight: string;
    perSide: string;
    achievable: string;
    remainderNote: string;
    emptyBar: string;
    settingsTitle: string;
    language: string;
    theme: string;
    dark: string;
    light: string;
    weightUnit: string;
    ultraLite: string;
    ultraLiteDesc: string;
    wakeLock: string;
    wakeLockDesc: string;
    defaultRest: string;
    timerSound: string;
    backupTitle: string;
    backupDesc: string;
    exportJson: string;
    importJson: string;
    importSuccess: string;
    importError: string;
    exportSuccess: string;
    pwaSectionTitle: string;
    pwaInstalled: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appName: 'IronLite',
    nav: {
      dashboard: 'Home',
      workout: 'Train',
      routines: 'Splits',
      library: 'Exercises',
      nutrition: 'Calories',
      history: 'Schedule',
      tools: 'Tools',
    },
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      add: 'Add',
      close: 'Close',
      search: 'Search',
      all: 'All',
      today: 'Today',
      restDay: 'Rest Day',
      active: 'Active',
      start: 'Start',
      finish: 'Finish',
      confirm: 'Confirm',
      reset: 'Reset',
      apply: 'Apply',
      reps: 'Reps',
      sets: 'Sets',
      weight: 'Weight',
      volume: 'Volume',
      duration: 'Duration',
      minutes: 'min',
      kcal: 'kcal',
      grams: 'g',
      ml: 'ml',
      hoursAgo: 'h ago',
      ready: 'Ready',
      noData: 'No data yet',
      offlineBanner: 'Offline mode — all data saved locally',
      installApp: 'Install App',
      installIOS: 'Install on iOS',
      iosGuideTitle: 'Add IronLite to Home Screen',
      iosGuideStep1: '1. Tap the Share button in Safari.',
      iosGuideStep2: '2. Scroll down and tap Add to Home Screen.',
    },
    muscles: {
      chest: 'Chest',
      back: 'Back',
      shoulders: 'Shoulders',
      biceps: 'Biceps',
      triceps: 'Triceps',
      quads: 'Quads',
      hamstrings: 'Hamstrings',
      glutes: 'Glutes',
      calves: 'Calves',
      abs: 'Abs / Core',
      forearms: 'Forearms',
      cardio: 'Cardio',
    },
    equipment: {
      barbell: 'Barbell',
      dumbbell: 'Dumbbell',
      machine: 'Machine',
      cable: 'Cable',
      bodyweight: 'Bodyweight',
      kettlebell: 'Kettlebell',
    },
    setTags: {
      N: { short: 'N', label: 'Normal' },
      W: { short: 'W', label: 'Warm-up' },
      D: { short: 'D', label: 'Drop Set' },
      F: { short: 'F', label: 'Failure' },
    },
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    dashboard: {
      todaysPlan: "Today's Scheduled Session",
      startWorkout: 'Start Workout',
      resumeWorkout: 'Resume Active Workout',
      quickEmptyWorkout: 'Quick Freestyle Session',
      streak: 'Streak',
      days: 'days',
      monthlyConsistency: 'Monthly Consistency',
      sessionsThisMonth: 'sessions completed',
      muscleRecovery: 'Muscle Recovery Map',
      fatigued: '0–24h Fatigued',
      recovering: '24–48h Recovering',
      recovered: '48h+ Recovered',
      frontView: 'Front',
      backView: 'Back',
      tapMuscleHint: 'Tap a muscle group to inspect recovery status',
      dailyNutrition: 'Daily Calorie Balance',
      remaining: 'Remaining',
      consumed: 'Eaten',
      burned: 'Gym Burn',
      waterIntake: 'Daily Hydration',
      waterGoal: 'Goal',
      recentPRs: 'Best Lifts (Est. 1RM)',
      noPRsYet: 'Complete a workout to track 1RM records.',
      quickTools: 'Pro Utilities',
      openPlateCalc: 'Barbell Plate Calc',
      openCalories: 'Calorie Targets',
    },
    workout: {
      activeSession: 'Active Workout',
      noActiveWorkout: 'No active session running',
      pickSplitToStart: 'Choose a workout day from your active split or start a freestyle session.',
      finishWorkout: 'Finish',
      discardWorkout: 'Discard',
      wakeLockOn: 'Screen Awake: On',
      wakeLockOff: 'Screen Awake: Off',
      previous: 'Prev',
      est1RM: 'Est. 1RM',
      prBadge: 'PR',
      addSet: 'Add Set',
      addExercise: 'Add Exercise',
      swapExercise: 'Swap',
      formGuide: 'Form',
      startPos: 'Start',
      endPos: 'End',
      restTimer: 'Rest Timer',
      skipRest: 'Skip',
      pause: 'Pause',
      resume: 'Resume',
      intensity: 'Session Intensity',
      low: 'Light',
      moderate: 'Moderate',
      high: 'Hard',
      sessionComplete: 'Workout Summary',
      totalVolume: 'Working Volume',
      completedSets: 'Working Sets',
      prsAchieved: 'New PRs',
      estBurned: 'Est. Burn',
      saveToHistory: 'Save Workout',
      smartSwapTitle: 'Smart Exercise Swap',
      smartSwapSubtitle: 'Biomechanical matches targeting the same primary muscle',
      selectReplacement: 'Replace',
      noAlternatives: 'No alternative exercises found for this muscle group.',
    },
    routines: {
      title: 'Workout Splits & Builder',
      subtitle: 'Edit pre-built systems or build custom weekly routines.',
      activeSplit: 'Active Split',
      setAsActive: 'Set Active',
      createCustom: 'New Custom Routine',
      editSplit: 'Edit Split',
      deleteSplit: 'Delete Split',
      splitName: 'Routine Name',
      daysPerWeek: 'Training Days / Week',
      dayName: 'Day Name',
      weeklySchedule: 'Weekly Schedule',
      targetSets: 'Sets',
      targetReps: 'Reps',
      restSec: 'Rest (s)',
      moveUp: 'Move Up',
      moveDown: 'Move Down',
      startThisDay: 'Train Day',
      addExerciseToDay: 'Add Exercise',
      builderTitle: 'Custom Routine Builder',
      saveRoutine: 'Save Routine',
      builtIn: 'Pre-Built',
      custom: 'Custom',
      exercisesCount: 'exercises',
    },
    library: {
      title: 'Exercise Library',
      searchPlaceholder: 'Search exercise, muscle, or equipment...',
      addCustomExercise: 'Add Custom',
      exerciseName: 'Exercise Name',
      primaryMuscle: 'Primary Muscle',
      equipmentType: 'Equipment',
      cue1: 'Form Cue 1 (Setup)',
      cue2: 'Form Cue 2 (Execution)',
      uploadPhoto: 'Attach Local Photo (Optional)',
      photoHint: 'Auto-compressed to tiny JPEG for offline storage.',
      formCues: 'Form Cues',
      secondary: 'Secondary',
      customTag: 'Custom',
      resultsCount: 'exercises',
    },
    nutrition: {
      title: 'Calories & Body Weight',
      calculatorTitle: 'Mifflin-St Jeor Calculator',
      gender: 'Gender',
      male: 'Male',
      female: 'Female',
      age: 'Age',
      heightCm: 'Height (cm)',
      weightKg: 'Weight (kg)',
      activityLevel: 'Activity Level',
      activities: {
        sedentary: 'Sedentary (Desk job)',
        light: 'Light (1–3 days/wk)',
        moderate: 'Moderate (3–5 days/wk)',
        active: 'Active (6–7 days/wk)',
        very_active: 'Athlete (2x/day)',
      },
      bmr: 'BMR (Basal)',
      tdee: 'TDEE (Maintenance)',
      tiers: {
        maintenance: { title: 'Maintenance', subtitle: '0 kcal' },
        mild: { title: 'Mild Loss', subtitle: '-250 kcal/day' },
        moderate: { title: 'Moderate Loss', subtitle: '-500 kcal/day' },
        aggressive: { title: 'Aggressive Loss', subtitle: '-750 kcal/day' },
      },
      protein: 'Protein',
      carbs: 'Carbs',
      fat: 'Fat',
      dailyTrackerTitle: 'Daily Calorie & Burn Tracker',
      target: 'Target',
      foodName: 'Meal or food name',
      caloriesInput: 'Calories (kcal)',
      proteinOptional: 'Protein (g, opt)',
      logMeal: 'Add Entry',
      todaysMeals: "Today's Food Log",
      noMealsToday: 'No meals logged today yet.',
      bodyWeightTitle: 'Body Weight & 7-Day Trend',
      logWeight: 'Log Weight',
      rawWeight: 'Daily',
      movingAvg7d: '7-Day Avg',
      recentEntries: 'Recent Weigh-Ins',
    },
    history: {
      title: 'Schedule & History',
      monthlyCalendar: 'Monthly Training Calendar',
      activityHeatmap: '12-Week Activity Heatmap',
      planned: 'Planned',
      completed: 'Completed',
      rest: 'Rest',
      searchHistory: 'Search workouts or exercises...',
      workoutLog: 'Workout History',
      noSessions: 'No logged workouts match your search.',
      setsCompleted: 'sets',
      deleteSession: 'Delete session',
    },
    tools: {
      title: 'Tools & Settings',
      plateCalcTitle: 'Barbell Plate Calculator',
      targetWeight: 'Target Weight',
      barWeight: 'Bar Weight',
      perSide: 'Plates Per Side',
      achievable: 'Total Loaded',
      remainderNote: 'Unmatched remainder',
      emptyBar: 'Empty bar only — no plates needed.',
      settingsTitle: 'App Preferences',
      language: 'Language',
      theme: 'Appearance',
      dark: 'Dark (OLED)',
      light: 'Light',
      weightUnit: 'Weight Unit',
      ultraLite: 'Ultra-Lite / Reduce Motion',
      ultraLiteDesc: 'Disables all transitions for maximum battery & Nokia C10 speed.',
      wakeLock: 'Keep Screen Awake in Workout',
      wakeLockDesc: 'Uses Screen Wake Lock API during active gym sessions.',
      defaultRest: 'Default Rest Timer (sec)',
      timerSound: 'Rest Timer Audio & Vibrate Cue',
      backupTitle: '1-Click Data Backup & Restore',
      backupDesc: 'Export or restore all splits, history, weights, meals, and settings as JSON.',
      exportJson: 'Export Backup (.json)',
      importJson: 'Import Backup (.json)',
      importSuccess: 'Backup restored successfully.',
      importError: 'Invalid backup file format.',
      exportSuccess: 'Backup file downloaded.',
      pwaSectionTitle: 'Offline App Installation',
      pwaInstalled: 'Installed and running in standalone offline mode.',
    },
  },

  ar: {
    appName: 'آيرون لايت',
    nav: {
      dashboard: 'الرئيسية',
      workout: 'التمرين',
      routines: 'الجداول',
      library: 'التمارين',
      nutrition: 'السعرات',
      history: 'السجل',
      tools: 'الأدوات',
    },
    common: {
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      edit: 'تعديل',
      add: 'إضافة',
      close: 'إغلاق',
      search: 'بحث',
      all: 'الكل',
      today: 'اليوم',
      restDay: 'يوم راحة',
      active: 'نشط',
      start: 'ابدأ',
      finish: 'إنهاء',
      confirm: 'تأكيد',
      reset: 'إعادة ضبط',
      apply: 'تطبيق',
      reps: 'تكرار',
      sets: 'مجموعات',
      weight: 'الوزن',
      volume: 'الحجم',
      duration: 'المدة',
      minutes: 'دقيقة',
      kcal: 'سعرة',
      grams: 'غ',
      ml: 'مل',
      hoursAgo: 'س مضت',
      ready: 'جاهز',
      noData: 'لا توجد بيانات بعد',
      offlineBanner: 'وضع عدم الاتصال — جميع البيانات محفوظة محلياً',
      installApp: 'تثبيت التطبيق',
      installIOS: 'تثبيت على iOS',
      iosGuideTitle: 'إضافة آيرون لايت إلى الشاشة الرئيسية',
      iosGuideStep1: '١. اضغط على زر المشاركة في متصفح Safari.',
      iosGuideStep2: '٢. مرّر للأسفل واضغط على إضافة إلى الشاشة الرئيسية.',
    },
    muscles: {
      chest: 'الصدر',
      back: 'الظهر',
      shoulders: 'الأكتاف',
      biceps: 'البايسبس',
      triceps: 'الترايسبس',
      quads: 'الفخذ الأمامي',
      hamstrings: 'الفخذ الخلفي',
      glutes: 'الأرداف',
      calves: 'السمانة',
      abs: 'البطن والجذع',
      forearms: 'الساعد',
      cardio: 'كارديو',
    },
    equipment: {
      barbell: 'بار',
      dumbbell: 'دمبل',
      machine: 'جهاز',
      cable: 'كابل',
      bodyweight: 'وزن الجسم',
      kettlebell: 'كيتل بيل',
    },
    setTags: {
      N: { short: 'ع', label: 'عادي' },
      W: { short: 'ت', label: 'إحماء' },
      D: { short: 'د', label: 'دروب سيت' },
      F: { short: 'ف', label: 'فشل عضلي' },
    },
    weekdays: ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'],
    dashboard: {
      todaysPlan: 'تمرين اليوم المجدول',
      startWorkout: 'ابدأ التمرين',
      resumeWorkout: 'متابعة التمرين النشط',
      quickEmptyWorkout: 'تمرين حر سريع',
      streak: 'سلسلة الالتزام',
      days: 'أيام',
      monthlyConsistency: 'الالتزام الشهري',
      sessionsThisMonth: 'تمارين مكتملة',
      muscleRecovery: 'خريطة استشفاء العضلات',
      fatigued: '٠–٢٤س مُجهد',
      recovering: '٢٤–٤٨س يتعافى',
      recovered: '+٤٨س متعافي',
      frontView: 'الأمام',
      backView: 'الخلف',
      tapMuscleHint: 'اضغط على أي عضلة لمعرفة حالة الاستشفاء',
      dailyNutrition: 'ميزان السعرات اليومي',
      remaining: 'المتبقي',
      consumed: 'المستهلك',
      burned: 'حرق التمرين',
      waterIntake: 'شرب الماء اليومي',
      waterGoal: 'الهدف',
      recentPRs: 'أفضل الأرقام (تقدير 1RM)',
      noPRsYet: 'أكمل تمريناً لتسجيل أرقامك القياسية.',
      quickTools: 'أدوات سريعة',
      openPlateCalc: 'حاسبة أوزان البار',
      openCalories: 'أهداف السعرات',
    },
    workout: {
      activeSession: 'تمرين نشط',
      noActiveWorkout: 'لا يوجد تمرين نشط حالياً',
      pickSplitToStart: 'اختر يوم تمرين من جدولك النشط أو ابدأ تمريناً حراً.',
      finishWorkout: 'إنهاء',
      discardWorkout: 'إلغاء',
      wakeLockOn: 'الشاشة نشطة: مفعّل',
      wakeLockOff: 'الشاشة نشطة: متوقف',
      previous: 'السابق',
      est1RM: 'تقدير 1RM',
      prBadge: 'رقم قياسي',
      addSet: 'إضافة مجموعة',
      addExercise: 'إضافة تمرين',
      swapExercise: 'استبدال',
      formGuide: 'الأداء',
      startPos: 'البداية',
      endPos: 'النهاية',
      restTimer: 'مؤقت الراحة',
      skipRest: 'تخطي',
      pause: 'إيقاف',
      resume: 'متابعة',
      intensity: 'شدة التمرين',
      low: 'خفيف',
      moderate: 'متوسط',
      high: 'عالي',
      sessionComplete: 'ملخص التمرين',
      totalVolume: 'إجمالي الحجم',
      completedSets: 'مجموعات العمل',
      prsAchieved: 'أرقام قياسية جديدة',
      estBurned: 'الحرق التقديري',
      saveToHistory: 'حفظ في السجل',
      smartSwapTitle: 'الاستبدال الذكي للتمرين',
      smartSwapSubtitle: 'أفضل البدائل الميكانيكية لنفس العضلة المستهدفة',
      selectReplacement: 'اختر بديل',
      noAlternatives: 'لا توجد بدائل متاحة لهذه العضلة.',
    },
    routines: {
      title: 'أنظمة التمرين وبناء الجداول',
      subtitle: 'عدّل الأنظمة الجاهزة أو أنشئ جدولك الأسبوعي الخاص.',
      activeSplit: 'الجدول النشط',
      setAsActive: 'تفعيل الجدول',
      createCustom: 'إنشاء جدول مخصص',
      editSplit: 'تعديل الجدول',
      deleteSplit: 'حذف الجدول',
      splitName: 'اسم الجدول',
      daysPerWeek: 'أيام التمرين / الأسبوع',
      dayName: 'اسم اليوم',
      weeklySchedule: 'التوزيع الأسبوعي',
      targetSets: 'مجموعات',
      targetReps: 'تكرارات',
      restSec: 'راحة (ث)',
      moveUp: 'أعلى',
      moveDown: 'أسفل',
      startThisDay: 'ابدأ اليوم',
      addExerciseToDay: 'إضافة تمرين',
      builderTitle: 'منشئ الجداول المخصصة',
      saveRoutine: 'حفظ الجدول',
      builtIn: 'جاهز',
      custom: 'مخصص',
      exercisesCount: 'تمارين',
    },
    library: {
      title: 'مكتبة التمارين',
      searchPlaceholder: 'ابحث باسم التمرين أو العضلة أو الأداة...',
      addCustomExercise: 'تمرين مخصص',
      exerciseName: 'اسم التمرين',
      primaryMuscle: 'العضلة الأساسية',
      equipmentType: 'الأداة',
      cue1: 'توجيه الأداء ١ (الوضعية)',
      cue2: 'توجيه الأداء ٢ (الحركة)',
      uploadPhoto: 'إرفاق صورة محلية (اختياري)',
      photoHint: 'يتم ضغط الصورة تلقائياً لحفظ مساحة الهاتف.',
      formCues: 'إرشادات الأداء الصحيح',
      secondary: 'ثانوية',
      customTag: 'مخصص',
      resultsCount: 'تمرين',
    },
    nutrition: {
      title: 'السعرات والوزن',
      calculatorTitle: 'حاسبة ميفلين-سانت جيور',
      gender: 'الجنس',
      male: 'ذكر',
      female: 'أنثى',
      age: 'العمر',
      heightCm: 'الطول (سم)',
      weightKg: 'الوزن (كجم)',
      activityLevel: 'مستوى النشاط',
      activities: {
        sedentary: 'خامل (عمل مكتبي)',
        light: 'خفيف (١–٣ أيام/أسبوع)',
        moderate: 'متوسط (٣–٥ أيام/أسبوع)',
        active: 'نشيط (٦–٧ أيام/أسبوع)',
        very_active: 'رياضي محترف (مرتين يومياً)',
      },
      bmr: 'معدل الأيض الأساسي (BMR)',
      tdee: 'سعرات الثبات (TDEE)',
      tiers: {
        maintenance: { title: 'ثبات الوزن', subtitle: '0 سعرة' },
        mild: { title: 'خسارة خفيفة', subtitle: '-250 سعرة/يوم' },
        moderate: { title: 'خسارة متوسطة', subtitle: '-500 سعرة/يوم' },
        aggressive: { title: 'خسارة سريعة', subtitle: '-750 سعرة/يوم' },
      },
      protein: 'بروتين',
      carbs: 'كربوهيدرات',
      fat: 'دهون',
      dailyTrackerTitle: 'متتبع السعرات والحرق اليومي',
      target: 'الهدف',
      foodName: 'اسم الوجبة أو الطعام',
      caloriesInput: 'السعرات (kcal)',
      proteinOptional: 'البروتين (غ، اختياري)',
      logMeal: 'إضافة وجبة',
      todaysMeals: 'وجبات اليوم',
      noMealsToday: 'لم تسجل أي وجبة اليوم بعد.',
      bodyWeightTitle: 'سجل الوزن والمتوسط المتحرك ٧ أيام',
      logWeight: 'تسجيل الوزن',
      rawWeight: 'الوزن اليومي',
      movingAvg7d: 'متوسط ٧ أيام',
      recentEntries: 'آخر القياسات',
    },
    history: {
      title: 'الجدول وسجل التمارين',
      monthlyCalendar: 'تقويم الالتزام الشهري',
      activityHeatmap: 'خريطة النشاط (١٢ أسبوعاً)',
      planned: 'مجدول',
      completed: 'مكتمل',
      rest: 'راحة',
      searchHistory: 'ابحث في سجل التمارين...',
      workoutLog: 'سجل التمارين السابقة',
      noSessions: 'لا توجد تمارين مسجلة تطابق البحث.',
      setsCompleted: 'مجموعات',
      deleteSession: 'حذف الجلسة',
    },
    tools: {
      title: 'الأدوات والإعدادات',
      plateCalcTitle: 'حاسبة أقراص البار',
      targetWeight: 'الوزن المطلوب',
      barWeight: 'وزن البار',
      perSide: 'الأقراص لكل جهة',
      achievable: 'الإجمالي الفعلي',
      remainderNote: 'الفرق المتبقي',
      emptyBar: 'البار فارغ فقط — لا حاجة لأقراص.',
      settingsTitle: 'تفضيلات التطبيق',
      language: 'اللغة',
      theme: 'المظهر',
      dark: 'داكن (OLED)',
      light: 'فاتح',
      weightUnit: 'وحدة الوزن',
      ultraLite: 'الوضع فائق الخفة / تقليل الحركة',
      ultraLiteDesc: 'يعطّل الحركات لأقصى سرعة وحفظ البطارية على الأجهزة الاقتصادية.',
      wakeLock: 'إبقاء الشاشة مضاءة أثناء التمرين',
      wakeLockDesc: 'يستخدم ميزة Wake Lock لمنع قفل الشاشة في النادي.',
      defaultRest: 'مؤقت الراحة الافتراضي (ثانية)',
      timerSound: 'تنبيه الصوت والاهتزاز لمؤقت الراحة',
      backupTitle: 'النسخ الاحتياطي والاستعادة بنقرة واحدة',
      backupDesc: 'صدّر أو استعد جميع الجداول والسجل والأوزان والسعرات كملف JSON.',
      exportJson: 'تصدير نسخة احتياطية (.json)',
      importJson: 'استيراد نسخة احتياطية (.json)',
      importSuccess: 'تمت استعادة البيانات بنجاح.',
      importError: 'صيغة ملف النسخة الاحتياطية غير صالحة.',
      exportSuccess: 'تم تحميل ملف النسخة الاحتياطية.',
      pwaSectionTitle: 'تثبيت التطبيق للعمل دون إنترنت',
      pwaInstalled: 'التطبيق مثبت ويعمل بوضع عدم الاتصال الكامل.',
    },
  },

  ja: {
    appName: 'アイアンライト',
    nav: {
      dashboard: 'ホーム',
      workout: 'トレ記録',
      routines: '分割メニュー',
      library: '種目一覧',
      nutrition: 'カロリー',
      history: '履歴',
      tools: 'ツール',
    },
    common: {
      save: '保存',
      cancel: 'キャンセル',
      delete: '削除',
      edit: '編集',
      add: '追加',
      close: '閉じる',
      search: '検索',
      all: 'すべて',
      today: '今日',
      restDay: '休養日',
      active: '使用中',
      start: '開始',
      finish: '完了',
      confirm: '確定',
      reset: 'リセット',
      apply: '適用',
      reps: 'レップ',
      sets: 'セット',
      weight: '重量',
      volume: '総負荷量',
      duration: '時間',
      minutes: '分',
      kcal: 'kcal',
      grams: 'g',
      ml: 'ml',
      hoursAgo: '時間前',
      ready: '回復済',
      noData: 'データがありません',
      offlineBanner: 'オフラインモード — データは端末内に保存されます',
      installApp: 'アプリをインストール',
      installIOS: 'iOSに追加',
      iosGuideTitle: 'ホーム画面にアイアンライトを追加',
      iosGuideStep1: '1. Safariの「共有」ボタンをタップします。',
      iosGuideStep2: '2. 下にスクロールして「ホーム画面に追加」を選択します。',
    },
    muscles: {
      chest: '胸',
      back: '背中',
      shoulders: '肩',
      biceps: '上腕二頭筋',
      triceps: '上腕三頭筋',
      quads: '大腿四頭筋',
      hamstrings: 'ハムストリングス',
      glutes: '臀筋',
      calves: 'カーフ',
      abs: '腹筋・体幹',
      forearms: '前腕',
      cardio: '有酸素',
    },
    equipment: {
      barbell: 'バーベル',
      dumbbell: 'ダンベル',
      machine: 'マシン',
      cable: 'ケーブル',
      bodyweight: '自重',
      kettlebell: 'ケトルベル',
    },
    setTags: {
      N: { short: 'N', label: '通常' },
      W: { short: 'W', label: 'アップ' },
      D: { short: 'D', label: 'ドロップ' },
      F: { short: 'F', label: '限界' },
    },
    weekdays: ['日', '月', '火', '水', '木', '金', '土'],
    dashboard: {
      todaysPlan: '今日の予定メニュー',
      startWorkout: 'トレーニング開始',
      resumeWorkout: '記録中のトレを再開',
      quickEmptyWorkout: 'フリーメニューで開始',
      streak: '継続ストリーク',
      days: '日',
      monthlyConsistency: '今月の達成率',
      sessionsThisMonth: '回完了',
      muscleRecovery: '部位別リカバリーマップ',
      fatigued: '0–24h 疲労中',
      recovering: '24–48h 回復中',
      recovered: '48h+ 回復済',
      frontView: '前面',
      backView: '背面',
      tapMuscleHint: '部位をタップして回復状況を確認',
      dailyNutrition: '今日のカロリー収支',
      remaining: '残り',
      consumed: '摂取',
      burned: 'トレ消費',
      waterIntake: '水分補給',
      waterGoal: '目標',
      recentPRs: '自己ベスト (推定1RM)',
      noPRsYet: 'ワークアウトを完了すると推定1RMが記録されます。',
      quickTools: 'トレーニングツール',
      openPlateCalc: 'プレート計算機',
      openCalories: 'カロリー目標',
    },
    workout: {
      activeSession: 'ワークアウト実施中',
      noActiveWorkout: '進行中のワークアウトはありません',
      pickSplitToStart: '分割メニューから部位を選ぶか、フリーメニューを開始してください。',
      finishWorkout: '完了',
      discardWorkout: '破棄',
      wakeLockOn: '画面スリープ防止: ON',
      wakeLockOff: '画面スリープ防止: OFF',
      previous: '前回',
      est1RM: '推定1RM',
      prBadge: 'PR更新',
      addSet: 'セット追加',
      addExercise: '種目を追加',
      swapExercise: '種目変更',
      formGuide: 'フォーム',
      startPos: '開始姿勢',
      endPos: 'フィニッシュ',
      restTimer: 'インターバルタイマー',
      skipRest: 'スキップ',
      pause: '一時停止',
      resume: '再開',
      intensity: 'トレーニング強度',
      low: '軽め',
      moderate: '標準',
      high: '高強度',
      sessionComplete: 'トレーニング結果',
      totalVolume: '合計ボリューム',
      completedSets: '本番セット数',
      prsAchieved: 'PR更新数',
      estBurned: '推定消費カロリー',
      saveToHistory: '履歴に保存',
      smartSwapTitle: 'スマート種目スワップ',
      smartSwapSubtitle: '同じ主動筋を刺激する最適な代替種目',
      selectReplacement: '入れ替える',
      noAlternatives: 'この部位の代替種目が見つかりません。',
    },
    routines: {
      title: '分割法・カスタムルーティン',
      subtitle: '定番スプリットの編集や、自分専用の週間メニュー作成ができます。',
      activeSplit: '現在のメニュー',
      setAsActive: 'これを使う',
      createCustom: '新規メニュー作成',
      editSplit: '編集',
      deleteSplit: '削除',
      splitName: 'メニュー名',
      daysPerWeek: '週のトレーニング日数',
      dayName: '日の名前',
      weeklySchedule: '週間スケジュール',
      targetSets: 'セット数',
      targetReps: '目標レップ',
      restSec: '休憩(秒)',
      moveUp: '上へ',
      moveDown: '下へ',
      startThisDay: 'この日を実施',
      addExerciseToDay: '種目追加',
      builderTitle: 'カスタムルーティン作成',
      saveRoutine: 'メニューを保存',
      builtIn: 'プリセット',
      custom: 'カスタム',
      exercisesCount: '種目',
    },
    library: {
      title: '種目データベース',
      searchPlaceholder: '種目名・部位・器具で検索...',
      addCustomExercise: 'オリジナル種目',
      exerciseName: '種目名',
      primaryMuscle: '主動筋',
      equipmentType: '器具',
      cue1: 'フォームポイント1（セットアップ）',
      cue2: 'フォームポイント2（動作）',
      uploadPhoto: '端末の写真を追加（任意）',
      photoHint: 'オフライン保存のため軽量JPEGに自動圧縮します。',
      formCues: 'フォームのコツ',
      secondary: '協働筋',
      customTag: 'カスタム',
      resultsCount: '種目',
    },
    nutrition: {
      title: 'カロリー計算・体重管理',
      calculatorTitle: 'ミフリン・セントジョール計算機',
      gender: '性別',
      male: '男性',
      female: '女性',
      age: '年齢',
      heightCm: '身長 (cm)',
      weightKg: '体重 (kg)',
      activityLevel: '活動レベル',
      activities: {
        sedentary: '低い（デスクワーク中心）',
        light: 'やや低い（週1〜3回運動）',
        moderate: '普通（週3〜5回運動）',
        active: '高い（週6〜7回運動）',
        very_active: '非常に高い（アスリート）',
      },
      bmr: '基礎代謝 (BMR)',
      tdee: '維持カロリー (TDEE)',
      tiers: {
        maintenance: { title: '体重維持', subtitle: '0 kcal' },
        mild: { title: '緩やか減量', subtitle: '-250 kcal/日' },
        moderate: { title: '標準減量', subtitle: '-500 kcal/日' },
        aggressive: { title: '集中減量', subtitle: '-750 kcal/日' },
      },
      protein: 'タンパク質',
      carbs: '炭水化物',
      fat: '脂質',
      dailyTrackerTitle: '1日の摂取・消費トラッカー',
      target: '目標',
      foodName: '食事・食品名',
      caloriesInput: 'カロリー (kcal)',
      proteinOptional: 'タンパク質 (g・任意)',
      logMeal: '記録する',
      todaysMeals: '今日の食事記録',
      noMealsToday: '今日の食事はまだ記録されていません。',
      bodyWeightTitle: '体重記録・7日間移動平均',
      logWeight: '体重を記録',
      rawWeight: '実測値',
      movingAvg7d: '7日平均',
      recentEntries: '最近の記録',
    },
    history: {
      title: 'スケジュール・履歴',
      monthlyCalendar: '月間トレーニングカレンダー',
      activityHeatmap: '12週間アクティビティ',
      planned: '予定',
      completed: '完了',
      rest: '休養',
      searchHistory: 'メニューや種目名で履歴を検索...',
      workoutLog: 'トレーニング履歴',
      noSessions: '該当する履歴がありません。',
      setsCompleted: 'セット',
      deleteSession: '履歴を削除',
    },
    tools: {
      title: 'ツール・設定',
      plateCalcTitle: 'バーベルプレート計算機',
      targetWeight: '目標重量',
      barWeight: 'バー重量',
      perSide: '片側のプレート構成',
      achievable: '実際の合計重量',
      remainderNote: '不足端数',
      emptyBar: 'バーのみ — プレートは不要です。',
      settingsTitle: 'アプリ設定',
      language: '言語',
      theme: 'テーマ',
      dark: 'ダーク (OLED)',
      light: 'ライト',
      weightUnit: '重量単位',
      ultraLite: '超軽量・モーション軽減モード',
      ultraLiteDesc: 'アニメーションを停止し、低スペック端末でも軽快に動作します。',
      wakeLock: 'ワークアウト中は画面を常時点灯',
      wakeLockDesc: 'Wake Lock APIでトレーニング中の自動スリープを防ぎます。',
      defaultRest: 'デフォルト休憩時間（秒）',
      timerSound: 'タイマー終了時の音・バイブ通知',
      backupTitle: 'ワンクリック バックアップ・復元',
      backupDesc: 'メニュー、履歴、体重、食事、設定を1つのJSONファイルに保存・復元します。',
      exportJson: 'JSONエクスポート',
      importJson: 'JSONインポート',
      importSuccess: 'バックアップを復元しました。',
      importError: '無効なバックアップファイルです。',
      exportSuccess: 'バックアップを保存しました。',
      pwaSectionTitle: 'オフラインPWAインストール',
      pwaInstalled: 'インストール済み・スタンドアロンモードで実行中です。',
    },
  },
};
