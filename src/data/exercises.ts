import type { Exercise } from '../types';

export const FREE_EXERCISE_DB_BASE =
  'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises';

export function getExerciseImageUrl(slug: string, frame: 0 | 1): string {
  return `${FREE_EXERCISE_DB_BASE}/${slug}/${frame}.jpg`;
}

export const BUILTIN_EXERCISES: Exercise[] = [
  // ===================== CHEST =====================
  {
    id: 'barbell_bench_press',
    name: { en: 'Barbell Bench Press', ar: 'بنش برس بالبار', ja: 'バーベルベンチプレス' },
    primaryMuscle: 'chest',
    secondaryMuscles: ['triceps', 'shoulders'],
    equipment: 'barbell',
    pattern: 'push_horizontal',
    imageSlug: 'Barbell_Bench_Press_-_Medium_Grip',
    cues: {
      en: [
        'Retract shoulder blades into the bench with feet planted firmly.',
        'Lower bar under control to mid-chest, then press upward locking elbows softly.',
      ],
      ar: [
        'ثبّت لوحي الكتف للخلف على البنش مع ثبات القدمين على الأرض.',
        'أنزل البار ببطء نحو منتصف الصدر ثم ادفع للأعلى بتحكم كامل.',
      ],
      ja: [
        '肩甲骨を寄せてベンチに固定し、両足を床にしっかり踏ん張る。',
        '胸の中央へコントロールして下ろし、力強く押し上げる。',
      ],
    },
  },
  {
    id: 'dumbbell_bench_press',
    name: { en: 'Dumbbell Bench Press', ar: 'بنش برس بالدمبل', ja: 'ダンベルベンチプレス' },
    primaryMuscle: 'chest',
    secondaryMuscles: ['triceps', 'shoulders'],
    equipment: 'dumbbell',
    pattern: 'push_horizontal',
    imageSlug: 'Dumbbell_Bench_Press',
    cues: {
      en: [
        'Keep elbows at a 45-degree angle from torso, wrists stacked over elbows.',
        'Lower dumbbells to chest level for a full stretch, press together without clanging.',
      ],
      ar: [
        'حافظ على زاوية المرفق ٤٥ درجة عن الجذع مع استقامة المعصمين.',
        'أنزل الدمبل بمحاذاة الصدر لتمدد كامل ثم ادفع للأعلى بثبات.',
      ],
      ja: [
        '脇を約45度に開き、手首を肘の真上に保つ。',
        '胸の横まで深く下ろしてストレッチさせ、弧を描くように押し上げる。',
      ],
    },
  },
  {
    id: 'machine_chest_press',
    name: { en: 'Machine Chest Press', ar: 'ضغط صدر على الجهاز', ja: 'チェストプレスマシン' },
    primaryMuscle: 'chest',
    secondaryMuscles: ['triceps', 'shoulders'],
    equipment: 'machine',
    pattern: 'push_horizontal',
    imageSlug: 'Machine_Bench_Press',
    cues: {
      en: [
        'Adjust seat so handles align with mid-chest and keep upper back pinned.',
        'Press forward smoothly without shrugging shoulders, pause briefly, return slowly.',
      ],
      ar: [
        'اضبط المقعد بحيث تحاذي المقابض منتصف الصدر مع تثبيت الظهر.',
        'ادفع للأمام بسلاسة دون رفع الأكتاف ثم عُد ببطء.',
      ],
      ja: [
        'グリップが胸の中央にくるようシートの高さを調整し背中を密着させる。',
        '肩をすくめずに押し出し、ゆっくりと元の位置へ戻す。',
      ],
    },
  },
  {
    id: 'incline_dumbbell_press',
    name: { en: 'Incline Dumbbell Press', ar: 'ضغط صدر علوي بالدمبل', ja: 'インクラインダンベルプレス' },
    primaryMuscle: 'chest',
    secondaryMuscles: ['shoulders', 'triceps'],
    equipment: 'dumbbell',
    pattern: 'push_incline',
    imageSlug: 'Incline_Dumbbell_Press',
    cues: {
      en: [
        'Set bench to 30 degrees and drive upper chest up toward the ceiling.',
        'Lower dumbbells beside upper pecs and press in a slight inward arc.',
      ],
      ar: [
        'اضبط ميلان البنش على ٣٠ درجة وارفع أعلى الصدر قليلاً.',
        'أنزل الدمبل بجانب أعلى الصدر وادفع للأعلى بقوس خفيف.',
      ],
      ja: [
        'ベンチを30度に設定し、胸の上部を張る。',
        '上部胸筋の横まで下ろし、内側へ軽く絞りながら押し上げる。',
      ],
    },
  },
  {
    id: 'incline_barbell_press',
    name: { en: 'Incline Barbell Press', ar: 'ضغط صدر علوي بالبار', ja: 'インクラインバーベルプレス' },
    primaryMuscle: 'chest',
    secondaryMuscles: ['shoulders', 'triceps'],
    equipment: 'barbell',
    pattern: 'push_incline',
    imageSlug: 'Barbell_Incline_Bench_Press_-_Medium_Grip',
    cues: {
      en: [
        'Grip bar slightly wider than shoulders on a 30-degree incline bench.',
        'Touch upper chest just below collarbones, then drive bar straight up.',
      ],
      ar: [
        'أمسك البار بأعرض قليلاً من عرض الكتفين على بنش مائل ٣٠ درجة.',
        'المس أعلى الصدر أسفل الترقوة ثم ادفع البار للأعلى بثبات.',
      ],
      ja: [
        '肩幅よりやや広く握り、30度ベンチに肩甲骨を固定する。',
        '鎖骨のすぐ下へコントロールして下ろし、真っ直ぐ押し上げる。',
      ],
    },
  },
  {
    id: 'cable_chest_fly',
    name: { en: 'Cable Crossover Fly', ar: 'تفتيح صدر بالكابل', ja: 'ケーブルクロスオーバー' },
    primaryMuscle: 'chest',
    secondaryMuscles: ['shoulders'],
    equipment: 'cable',
    pattern: 'fly_chest',
    imageSlug: 'Cable_Crossover',
    cues: {
      en: [
        'Take a staggered stance, lean slightly forward, keep a soft bend in elbows.',
        'Sweep hands together in front of chest and squeeze pecs for 1 full second.',
      ],
      ar: [
        'قف بخطوة متقدمة وميلان خفيف للأمام مع انثناء بسيط في المرفقين.',
        'اجمع المقابض أمام الصدر واعصر العضلة لمدة ثانية كاملة.',
      ],
      ja: [
        '足を前後に開いて軽く前傾し、肘をわずかに曲げた状態を固定する。',
        '胸の前で弧を描くように閉じ、1秒間しっかり収縮させる。',
      ],
    },
  },
  {
    id: 'pec_deck_fly',
    name: { en: 'Pec Deck Machine Fly', ar: 'تفتيح صدر على جهاز الفراشة', ja: 'ペックデックフライ' },
    primaryMuscle: 'chest',
    secondaryMuscles: ['shoulders'],
    equipment: 'machine',
    pattern: 'fly_chest',
    imageSlug: 'Butterfly',
    cues: {
      en: [
        'Keep chest lifted and shoulders depressed against the back pad.',
        'Bring arms together leading with elbows, return until a gentle chest stretch.',
      ],
      ar: [
        'حافظ على ارتفاع الصدر وخفض الأكتاف مع ثبات الظهر على المسند.',
        'اجمع الذراعين بقيادة المرفقين ثم عُد ببطء حتى تمدد الصدر.',
      ],
      ja: [
        '胸を張り、肩を下げたまま背もたれに密着させる。',
        '肘から内側に閉じるイメージで寄せ、胸が伸びる位置まで戻す。',
      ],
    },
  },
  {
    id: 'push_ups',
    name: { en: 'Push-Ups', ar: 'تمرين الضغط', ja: 'プッシュアップ（腕立て伏せ）' },
    primaryMuscle: 'chest',
    secondaryMuscles: ['triceps', 'shoulders', 'abs'],
    equipment: 'bodyweight',
    pattern: 'push_horizontal',
    imageSlug: 'Pushups',
    cues: {
      en: [
        'Keep body in a rigid straight line from head to heels with core braced.',
        'Lower chest close to floor with elbows tucked ~45°, then push back up.',
      ],
      ar: [
        'حافظ على استقامة الجسم بالكامل من الرأس للقدمين مع شد البطن.',
        'أنزل الصدر قرب الأرض بزاوية مرفق ٤٥ درجة ثم ادفع للأعلى.',
      ],
      ja: [
        '頭からかかとまで一直線を保ち、体幹に力を入れる。',
        '脇を45度に締めて胸が床に近づくまで下ろし、力強く押し返す。',
      ],
    },
  },
  {
    id: 'chest_dips',
    name: { en: 'Chest Dips', ar: 'تغطيس للصدر على المتوازي', ja: 'ディップス（胸狙い）' },
    primaryMuscle: 'chest',
    secondaryMuscles: ['triceps', 'shoulders'],
    equipment: 'bodyweight',
    pattern: 'push_horizontal',
    imageSlug: 'Dips_-_Chest_Version',
    cues: {
      en: [
        'Lean torso forward 20–30 degrees and let elbows flare slightly outward.',
        'Lower until upper arms are parallel to floor, press back without shrugging.',
      ],
      ar: [
        'مِل بالجذع للأمام ٢٠ إلى ٣٠ درجة مع فتح المرفقين قليلاً.',
        'انزل حتى يوازي الذراع الأرض ثم ادفع للأعلى دون رفع الكتفين.',
      ],
      ja: [
        '上体を20〜30度前傾させ、肘をわずかに外へ開く。',
        '上腕が床と平行になるまで下ろし、肩をすくめずに押し上げる。',
      ],
    },
  },

  // ===================== BACK =====================
  {
    id: 'lat_pulldown',
    name: { en: 'Lat Pulldown', ar: 'سحب عالي للظهر بالكابل', ja: 'ラットプルダウン' },
    primaryMuscle: 'back',
    secondaryMuscles: ['biceps', 'forearms'],
    equipment: 'cable',
    pattern: 'pull_vertical',
    imageSlug: 'Wide-Grip_Lat_Pulldown',
    cues: {
      en: [
        'Lock thighs under pad, grip bar outside shoulder width, lift chest slightly.',
        'Drive elbows down toward hips until bar reaches upper chest; control the stretch.',
      ],
      ar: [
        'ثبّت الفخذين أسفل المسند وأمسك البار بأعرض من الكتفين مع رفع الصدر.',
        'اسحب المرفقين نحو الخصر حتى يصل البار لأعلى الصدر ثم عُد ببطء.',
      ],
      ja: [
        '太ももをパッドに固定し、肩幅より広く握って胸を軽く張る。',
        '肘を腰へ引き下ろす意識で上部胸まで引き、ゆっくり戻す。',
      ],
    },
  },
  {
    id: 'pull_ups',
    name: { en: 'Pull-Ups', ar: 'العقلة بوزن الجسم', ja: '懸垂（チンニング）' },
    primaryMuscle: 'back',
    secondaryMuscles: ['biceps', 'forearms'],
    equipment: 'bodyweight',
    pattern: 'pull_vertical',
    imageSlug: 'Pullups',
    cues: {
      en: [
        'Start from a dead hang, depress shoulder blades before bending elbows.',
        'Pull chest toward bar until chin clears, then lower with full control.',
      ],
      ar: [
        'ابدأ من التعلق الكامل واخفض لوحي الكتف قبل ثني المرفقين.',
        'اسحب الصدر نحو العقلة حتى يتجاوز الذقن البار ثم انزل ببطء.',
      ],
      ja: [
        'ぶら下がった状態から肩甲骨を下に落として動作を始める。',
        '胸をバーに近づけるように引き上げ、反動を使わず下ろす。',
      ],
    },
  },
  {
    id: 'barbell_bent_over_row',
    name: { en: 'Barbell Bent-Over Row', ar: 'تجديف بالبار من الانحناء', ja: 'ベントオーバーバーベルロウ' },
    primaryMuscle: 'back',
    secondaryMuscles: ['biceps', 'forearms', 'hamstrings'],
    equipment: 'barbell',
    pattern: 'pull_horizontal',
    imageSlug: 'Bent_Over_Barbell_Row',
    cues: {
      en: [
        'Hinge hips back ~45 degrees with flat lower back and braced abs.',
        'Row bar into lower ribs/navel, squeeze shoulder blades, lower smoothly.',
      ],
      ar: [
        'انحنِ من الحوض بزاوية ٤٥ درجة مع استقامة أسفل الظهر وشد الجذع.',
        'اسحب البار نحو أسفل البطن واعصر لوحي الكتف ثم أنزله بتحكم.',
      ],
      ja: [
        '背中を真っ直ぐ保ったまま股関節から約45度前傾する。',
        'バーをおへそ付近へ引き上げ、肩甲骨を寄せてからゆっくり下ろす。',
      ],
    },
  },
  {
    id: 'seated_cable_row',
    name: { en: 'Seated Cable Row', ar: 'تجديف جالس بالكابل', ja: 'シーテッドケーブルロウ' },
    primaryMuscle: 'back',
    secondaryMuscles: ['biceps', 'forearms'],
    equipment: 'cable',
    pattern: 'pull_horizontal',
    imageSlug: 'Seated_Cable_Rows',
    cues: {
      en: [
        'Sit upright with slight knee bend and neutral spine—avoid excessive rocking.',
        'Pull handle to lower abdomen leading with elbows, squeezing mid-back.',
      ],
      ar: [
        'اجلس باستقامة مع ثني خفيف للركبتين وتجنب التأرجح للخلف.',
        'اسحب المقبض نحو أسفل البطن بقيادة المرفقين مع عصر وسط الظهر.',
      ],
      ja: [
        '背筋を伸ばして座り、上体を大きく揺らさないように構える。',
        '肘を後ろへ引く意識でみぞおち下へ引き、背中中央を収縮させる。',
      ],
    },
  },
  {
    id: 'one_arm_dumbbell_row',
    name: { en: 'One-Arm Dumbbell Row', ar: 'تجديف بالدمبل بيد واحدة', ja: 'ワンハンドダンベルロウ' },
    primaryMuscle: 'back',
    secondaryMuscles: ['biceps', 'forearms'],
    equipment: 'dumbbell',
    pattern: 'pull_horizontal',
    imageSlug: 'One-Arm_Dumbbell_Row',
    cues: {
      en: [
        'Brace one hand and knee on a bench with a flat, level torso.',
        'Pull dumbbell toward hip pocket—not straight up to shoulder—and lower slowly.',
      ],
      ar: [
        'اسند يداً وركبة على البنش مع الحفاظ على استقامة الظهر.',
        'اسحب الدمبل نحو الخصر وليس نحو الكتف ثم أنزله بتحكم.',
      ],
      ja: [
        'ベンチに片手・片膝をつき、背中を床と平行に保つ。',
        '肩ではなく腰ポケットへ向かって引き上げ、ゆっくり伸ばす。',
      ],
    },
  },
  {
    id: 'machine_chest_supported_row',
    name: { en: 'Chest-Supported Machine Row', ar: 'تجديف على الجهاز بمسند صدر', ja: 'マシンシーテッドロウ' },
    primaryMuscle: 'back',
    secondaryMuscles: ['biceps', 'shoulders'],
    equipment: 'machine',
    pattern: 'pull_horizontal',
    imageSlug: 'Leverage_Iso_Row',
    cues: {
      en: [
        'Keep sternum firmly pressed into the chest pad throughout every rep.',
        'Drive elbows back and pause briefly at peak back contraction.',
      ],
      ar: [
        'أبقِ الصدر ملاصقاً تماماً للمسند طوال التمرين.',
        'اسحب المرفقين للخلف وتوقف لحظة عند أقصى انقباض للظهر.',
      ],
      ja: [
        '動作中は胸をパッドに密着させたまま離さない。',
        '肘を後方へ引き切り、トップで一瞬止めてから戻す。',
      ],
    },
  },
  {
    id: 'barbell_deadlift',
    name: { en: 'Conventional Deadlift', ar: 'رفعة ميتة بالبار (ديدليفت)', ja: 'デッドリフト' },
    primaryMuscle: 'back',
    secondaryMuscles: ['hamstrings', 'glutes', 'forearms'],
    equipment: 'barbell',
    pattern: 'hinge',
    imageSlug: 'Barbell_Deadlift',
    cues: {
      en: [
        'Stand with bar over mid-foot, brace lats and core tightly before lifting.',
        'Push floor away with legs, lock out hips smoothly without hyperextending.',
      ],
      ar: [
        'قف بحيث يكون البار فوق منتصف القدم واشدد الظهر والجذع قبل الرفع.',
        'ادفع الأرض بقدميك وارفع البار ملاصقاً للساقين حتى استقامة الحوض.',
      ],
      ja: [
        '足の真ん中の真上にバーを置き、広背筋と体幹を固めて構える。',
        '床を足で押し込むように立ち上がり、腰を反りすぎずにロックアウト。',
      ],
    },
  },
  {
    id: 'straight_arm_pulldown',
    name: { en: 'Straight-Arm Cable Pulldown', ar: 'سحب كابل بذراعين مستقيمتين', ja: 'ストレートアームプルダウン' },
    primaryMuscle: 'back',
    secondaryMuscles: ['triceps', 'abs'],
    equipment: 'cable',
    pattern: 'pull_vertical',
    imageSlug: 'Straight-Arm_Pulldown',
    cues: {
      en: [
        'Hinge slightly at hips with arms almost straight and lats stretched overhead.',
        'Sweep bar down to thighs in an arc, squeezing lats without bending elbows.',
      ],
      ar: [
        'انحنِ قليلاً من الحوض مع استقامة الذراعين تقريباً وتمدد عضلات المجنص.',
        'اسحب البار بقوس نحو الفخذين مع عصر الظهر دون ثني المرفقين.',
      ],
      ja: [
        '軽く前傾して腕をほぼ伸ばし、広背筋を十分にストレッチさせる。',
        '肘を曲げずに弧を描くように太ももへ引き下げて収縮させる。',
      ],
    },
  },

  // ===================== SHOULDERS =====================
  {
    id: 'overhead_barbell_press',
    name: { en: 'Overhead Barbell Press', ar: 'ضغط أكتاف بالبار واقف', ja: 'オーバーヘッドプレス' },
    primaryMuscle: 'shoulders',
    secondaryMuscles: ['triceps', 'abs'],
    equipment: 'barbell',
    pattern: 'push_vertical',
    imageSlug: 'Standing_Military_Press',
    cues: {
      en: [
        'Squeeze glutes and brace abs, bar resting across front delts with stacked wrists.',
        'Press straight overhead clearing chin, finish with bar balanced over mid-foot.',
      ],
      ar: [
        'شد الأرداف والبطن وضع البار على الأكتاف الأمامية مع استقامة المعصمين.',
        'ادفع البار عمودياً للأعلى حتى يستقر فوق الرأس بتوازن كامل.',
      ],
      ja: [
        '尻と腹筋を締め、バーを鎖骨上に乗せて手首を真っ直ぐ保つ。',
        '顎を引いて頭上へ真っ直ぐ押し上げ、足の真上でバランスを取る。',
      ],
    },
  },
  {
    id: 'dumbbell_shoulder_press',
    name: { en: 'Seated Dumbbell Shoulder Press', ar: 'ضغط أكتاف بالدمبل جالس', ja: 'ダンベルショルダープレス' },
    primaryMuscle: 'shoulders',
    secondaryMuscles: ['triceps'],
    equipment: 'dumbbell',
    pattern: 'push_vertical',
    imageSlug: 'Dumbbell_Shoulder_Press',
    cues: {
      en: [
        'Sit tall with elbows slightly in front of torso (scapular plane).',
        'Press dumbbells overhead smoothly and lower to ear level with control.',
      ],
      ar: [
        'اجلس باستقامة مع تقديم المرفقين قليلاً للأمام لحماية المفصل.',
        'ادفع الدمبل للأعلى بسلاسة ثم أنزله لمستوى الأذن بتحكم.',
      ],
      ja: [
        '背筋を伸ばして座り、肘をやや前方（肩甲骨面）に構える。',
        '頭上へ滑らかに押し上げ、耳の高さまでコントロールして下ろす。',
      ],
    },
  },
  {
    id: 'machine_shoulder_press',
    name: { en: 'Machine Shoulder Press', ar: 'ضغط أكتاف على الجهاز', ja: 'ショルダープレスマシン' },
    primaryMuscle: 'shoulders',
    secondaryMuscles: ['triceps'],
    equipment: 'machine',
    pattern: 'push_vertical',
    imageSlug: 'Leverage_Shoulder_Press',
    cues: {
      en: [
        'Adjust seat so handles start near shoulder height with back flat on pad.',
        'Press up without slamming the stack on the way down.',
      ],
      ar: [
        'اضبط المقعد لتبدأ المقابض عند مستوى الأكتاف مع إسناد الظهر بالكامل.',
        'ادفع للأعلى بسلاسة وتحكم بالنزول دون ارتطام الأوزان.',
      ],
      ja: [
        'グリップが肩の高さにくるようシートを調整し背中を密着させる。',
        '勢いをつけずに押し上げ、ウェイトを落とさずゆっくり戻す。',
      ],
    },
  },
  {
    id: 'dumbbell_lateral_raise',
    name: { en: 'Dumbbell Lateral Raise', ar: 'رفرفة جانبية بالدمبل', ja: 'サイドレイズ（ダンベル）' },
    primaryMuscle: 'shoulders',
    secondaryMuscles: [],
    equipment: 'dumbbell',
    pattern: 'lateral_raise',
    imageSlug: 'Side_Lateral_Raise',
    cues: {
      en: [
        'Stand tall with slight forward lean; lead outward with elbows, not hands.',
        'Raise to shoulder height keeping traps relaxed, lower slowly.',
      ],
      ar: [
        'قف باستقامة مع ميلان خفيف للأمام وارفع بقيادة المرفقين لا اليدين.',
        'ارفع حتى مستوى الكتف دون شد الرقبة وأنزل الوزن ببطء.',
      ],
      ja: [
        '軽く前傾し、手ではなく肘を外側へ遠くに伸ばす意識で構える。',
        '僧帽筋に力が入らないよう肩の高さまで上げ、ゆっくり下ろす。',
      ],
    },
  },
  {
    id: 'cable_lateral_raise',
    name: { en: 'Cable Lateral Raise', ar: 'رفرفة جانبية بالكابل', ja: 'ケーブルサイドレイズ' },
    primaryMuscle: 'shoulders',
    secondaryMuscles: [],
    equipment: 'cable',
    pattern: 'lateral_raise',
    imageSlug: 'Cable_Seated_Lateral_Raise',
    cues: {
      en: [
        'Set pulley at wrist height and stand sideways for constant side-delt tension.',
        'Sweep arm out to shoulder level smoothly and resist the cable back down.',
      ],
      ar: [
        'اضبط البكرة بمستوى المعصم وقف جانبياً لشد مستمر على الكتف الجانبي.',
        'ارفع الذراع للخارج حتى مستوى الكتف وقاوم سحب الكابل عند النزول.',
      ],
      ja: [
        'プーリーを低い位置に設定し、横向きに立って一定の負荷を保つ。',
        '腕を肩の高さまで滑らかに上げ、戻す際も負荷を抜かない。',
      ],
    },
  },
  {
    id: 'cable_face_pull',
    name: { en: 'Cable Face Pull', ar: 'سحب الحبل للوجه للكتف الخلفي', ja: 'フェイスプル' },
    primaryMuscle: 'shoulders',
    secondaryMuscles: ['back'],
    equipment: 'cable',
    pattern: 'rear_delt',
    imageSlug: 'Face_Pull',
    cues: {
      en: [
        'Use rope at upper-chest height with thumbs pointing back toward your face.',
        'Pull rope apart toward forehead/ears while externally rotating shoulders.',
      ],
      ar: [
        'ثبّت الحبل بمستوى أعلى الصدر مع توجيه الإبهامين نحو الوجه.',
        'اسحب الحبل مع تفريقه نحو الجبهة والأذنين لعصر الكتف الخلفي.',
      ],
      ja: [
        'ロープを顔の高さに設定し、親指が後ろを向くように握る。',
        '顔へ向かって引きながらロープを左右に広げ、肩を外旋させる。',
      ],
    },
  },
  {
    id: 'reverse_pec_deck',
    name: { en: 'Reverse Pec Deck Fly', ar: 'تفتيح كتف خلفي على الجهاز', ja: 'リアデルトフライマシン' },
    primaryMuscle: 'shoulders',
    secondaryMuscles: ['back'],
    equipment: 'machine',
    pattern: 'rear_delt',
    imageSlug: 'Reverse_Machine_Flyes',
    cues: {
      en: [
        'Face the pad with chest pressed firmly and shoulders kept down.',
        'Sweep arms wide to the sides using rear delts, avoiding trap shrugging.',
      ],
      ar: [
        'اجلس مواجهاً للمسند مع إبقاء الصدر ثابتاً والكتفين للأسفل.',
        'افتح الذراعين للخلف بالتركيز على الكتف الخلفي دون رفع الترابيس.',
      ],
      ja: [
        '胸をパッドに当て、肩を下げてハンドルを軽く握る。',
        '三角筋後部で腕を後方へ大きく広げ、ゆっくり戻す。',
      ],
    },
  },
  {
    id: 'kettlebell_overhead_press',
    name: { en: 'Kettlebell Overhead Press', ar: 'ضغط أكتاف بالكيتل بيل', ja: 'ケトルベルプレス' },
    primaryMuscle: 'shoulders',
    secondaryMuscles: ['triceps', 'abs'],
    equipment: 'kettlebell',
    pattern: 'push_vertical',
    imageSlug: 'One-Arm_Kettlebell_Military_Press_To_The_Side',
    cues: {
      en: [
        'Rack kettlebell cleanly on forearm with straight wrist and tight core.',
        'Press directly overhead keeping ribs down, lower cleanly back to rack.',
      ],
      ar: [
        'ثبّت الكيتل بيل على الساعد بمعصم مستقيم وجذع مشدود.',
        'ادفع للأعلى مباشرة دون تقوس الظهر ثم عُد ببطء لوضعية البداية.',
      ],
      ja: [
        '手首を真っ直ぐ保ち、前腕に沿わせてラックポジションを作る。',
        '肋骨が開かないよう体幹を締めて頭上へ押し上げる。',
      ],
    },
  },

  // ===================== BICEPS =====================
  {
    id: 'barbell_bicep_curl',
    name: { en: 'Barbell Bicep Curl', ar: 'مرجحة بايسبس بالبار', ja: 'バーベルカール' },
    primaryMuscle: 'biceps',
    secondaryMuscles: ['forearms'],
    equipment: 'barbell',
    pattern: 'curl',
    imageSlug: 'Barbell_Curl',
    cues: {
      en: [
        'Pin elbows lightly to your sides and stand upright without swinging hips.',
        'Curl bar toward shoulders, squeeze biceps hard, lower in 2–3 seconds.',
      ],
      ar: [
        'ثبّت المرفقين بجانب الجسم وقف باستقامة دون تأرجح الظهر.',
        'ارفع البار نحو الأكتاف واعصر البايسبس ثم أنزله خلال ثانيتين إلى ثلاث.',
      ],
      ja: [
        '肘を体側に固定し、反動を使わず真っ直ぐ立つ。',
        '肩へ向かって巻き上げ、トップで収縮させてから2〜3秒で下ろす。',
      ],
    },
  },
  {
    id: 'dumbbell_bicep_curl',
    name: { en: 'Alternating Dumbbell Curl', ar: 'مرجحة بايسبس بالدمبل بالتناوب', ja: 'ダンベルカール' },
    primaryMuscle: 'biceps',
    secondaryMuscles: ['forearms'],
    equipment: 'dumbbell',
    pattern: 'curl',
    imageSlug: 'Dumbbell_Alternate_Bicep_Curl',
    cues: {
      en: [
        'Start neutral and supinate wrist (pinky up) as you curl upward.',
        'Keep upper arm stationary and lower all the way to full stretch.',
      ],
      ar: [
        'ابدأ بقبضة محايدة ولف المعصم للأعلى أثناء رفع الدمبل.',
        'حافظ على ثبات العضد وأنزل الدمبل حتى التمدد الكامل.',
      ],
      ja: [
        '上げながら手首を外側へ返し（回外）、小指側を高く意識する。',
        '上腕を動かさず、下まで完全に伸ばし切る。',
      ],
    },
  },
  {
    id: 'dumbbell_hammer_curl',
    name: { en: 'Dumbbell Hammer Curl', ar: 'مرجحة شاكوش بالدمبل (هامر)', ja: 'ハンマーカール' },
    primaryMuscle: 'biceps',
    secondaryMuscles: ['forearms'],
    equipment: 'dumbbell',
    pattern: 'curl',
    imageSlug: 'Hammer_Curls',
    cues: {
      en: [
        'Hold dumbbells with palms facing each other (neutral thumbs-up grip).',
        'Curl straight up toward front shoulder without swinging elbows forward.',
      ],
      ar: [
        'أمسك الدمبل بقبضة متقابلة مع توجيه الإبهام للأعلى طوال الحركة.',
        'ارفع نحو الكتف الأمامي مع تثبيت المرفقين بجانب الجذع.',
      ],
      ja: [
        '手のひらを向かい合わせたニュートラルグリップを保つ。',
        '肘が前に出ないよう固定し、前腕と二頭筋で真っ直ぐ引き上げる。',
      ],
    },
  },
  {
    id: 'cable_bicep_curl',
    name: { en: 'Cable Bicep Curl', ar: 'مرجحة بايسبس بالكابل', ja: 'ケーブルカール' },
    primaryMuscle: 'biceps',
    secondaryMuscles: ['forearms'],
    equipment: 'cable',
    pattern: 'curl',
    imageSlug: 'Cable_Hammer_Curls_-_Rope_Attachment',
    cues: {
      en: [
        'Step one pace back from low pulley to keep tension even at the bottom.',
        'Curl bar smoothly keeping elbows tucked, pause at peak squeeze.',
      ],
      ar: [
        'تراجع خطوة صغيرة عن البكرة السفلية للحفاظ على الشد في البداية.',
        'اسحب المقبض للأعلى مع تثبيت المرفقين وتوقف لحظة بالأعلى.',
      ],
      ja: [
        '低いプーリーから半歩下がり、ボトムでも負荷が抜けないようにする。',
        '肘を固定したまま巻き上げ、トップでしっかり絞り込む。',
      ],
    },
  },
  {
    id: 'preacher_curl_machine',
    name: { en: 'Preacher Curl Machine', ar: 'بايسبس على جهاز الارتكاز', ja: 'プリチャーカールマシン' },
    primaryMuscle: 'biceps',
    secondaryMuscles: ['forearms'],
    equipment: 'machine',
    pattern: 'curl',
    imageSlug: 'Machine_Preacher_Curls',
    cues: {
      en: [
        'Rest back of upper arms flat on pad with armpits snug over the top edge.',
        'Curl smoothly without lifting elbows off pad; lower slowly without hyperextending.',
      ],
      ar: [
        'ضع خلف الذراعين بالكامل على المسند مع ثبات الإبطين عند الحافة العليا.',
        'ارفع بسلاسة دون رفع المرفقين وأنزل ببطء بتحكم.',
      ],
      ja: [
        '脇をパッドの上端に密着させ、上腕裏を完全に預ける。',
        '肘を浮かさず巻き上げ、関節を伸ばし切らない位置で切り返す。',
      ],
    },
  },

  // ===================== TRICEPS =====================
  {
    id: 'cable_tricep_pushdown',
    name: { en: 'Cable Tricep Pushdown', ar: 'دفع كابل للترايسبس للأسفل', ja: 'ケーブルプレスダウン' },
    primaryMuscle: 'triceps',
    secondaryMuscles: [],
    equipment: 'cable',
    pattern: 'tricep_extension',
    imageSlug: 'Triceps_Pushdown_-_Rope_Attachment',
    cues: {
      en: [
        'Lock elbows into your ribs with torso angled slightly forward.',
        'Extend forearms fully downward and spread rope ends slightly at bottom.',
      ],
      ar: [
        'ثبّت المرفقين بجانب الأضلاع مع ميلان خفيف للجذع للأمام.',
        'افرد الساعدين للأسفل بالكامل وافصل طرفي الحبل في النهاية.',
      ],
      ja: [
        '肘を脇腹に固定し、上体をわずかに前傾させる。',
        '前腕をしっかり伸ばし切り、最下部でロープを軽く外へ開く。',
      ],
    },
  },
  {
    id: 'skull_crushers',
    name: { en: 'Barbell Skull Crushers', ar: 'ترايسبس نائم بالبار (سكال كراشر)', ja: 'ライイングトライセプスエクステンション' },
    primaryMuscle: 'triceps',
    secondaryMuscles: [],
    equipment: 'barbell',
    pattern: 'tricep_extension',
    imageSlug: 'EZ-Bar_Skullcrusher',
    cues: {
      en: [
        'Angle upper arms slightly behind vertical to keep triceps loaded at lockout.',
        'Lower bar toward hairline/behind head under control, then extend elbows cleanly.',
      ],
      ar: [
        'أمِل الذراعين قليلاً للخلف للحفاظ على الشد طوال التمرين.',
        'أنزل البار ببطء نحو الجبهة أو خلف الرأس ثم افرد المرفقين بثبات.',
      ],
      ja: [
        '上腕を垂直よりやや頭側へ傾け、負荷が抜けない角度を保つ。',
        'おでこ〜頭頂部付近へコントロールして下ろし、肘を伸ばす。',
      ],
    },
  },
  {
    id: 'overhead_dumbbell_tricep',
    name: { en: 'Overhead Dumbbell Extension', ar: 'مد ترايسبس فوق الرأس بالدمبل', ja: 'オーバーヘッドトライセプスエクステンション' },
    primaryMuscle: 'triceps',
    secondaryMuscles: [],
    equipment: 'dumbbell',
    pattern: 'tricep_extension',
    imageSlug: 'Standing_Dumbbell_Triceps_Extension',
    cues: {
      en: [
        'Hold dumbbell overhead with elbows pointed forward and close to head.',
        'Lower behind head for a deep long-head stretch, then extend smoothly.',
      ],
      ar: [
        'ارفع الدمبل فوق الرأس مع إبقاء المرفقين قريبين من الرأس.',
        'أنزله خلف الرأس لتمدد عميق للرأس الطويل ثم افرد للأعلى.',
      ],
      ja: [
        '肘をなるべく頭の近くに保ち、ダンベルを頭上で構える。',
        '頭の後ろへ深く下ろして三頭筋長頭を伸ばし、真上へ押し上げる。',
      ],
    },
  },
  {
    id: 'overhead_cable_tricep',
    name: { en: 'Overhead Cable Tricep Extension', ar: 'مد ترايسبس بالكابل فوق الرأس', ja: 'ケーブルオーバーヘッドエクステンション' },
    primaryMuscle: 'triceps',
    secondaryMuscles: [],
    equipment: 'cable',
    pattern: 'tricep_extension',
    imageSlug: 'Cable_Rope_Overhead_Triceps_Extension',
    cues: {
      en: [
        'Face away from cable stack in a split stance, elbows high and steady.',
        'Extend arms forward and upward to full contraction, control the return.',
      ],
      ar: [
        'أدر ظهرك للجهاز بخطوة متقدمة مع رفع المرفقين وتثبيتهما.',
        'افرد الذراعين للأمام والأعلى حتى الانقباض الكامل ثم عُد ببطء.',
      ],
      ja: [
        'マシンに背を向けて足を前後に開き、肘の位置を高く固定する。',
        '斜め前方へしっかり伸ばし切り、ゆっくりストレッチ位置へ戻す。',
      ],
    },
  },
  {
    id: 'bench_tricep_dips',
    name: { en: 'Tricep Bench Dips', ar: 'تغطيس للترايسبس على البنش', ja: 'ベンチディップス' },
    primaryMuscle: 'triceps',
    secondaryMuscles: ['shoulders', 'chest'],
    equipment: 'bodyweight',
    pattern: 'tricep_extension',
    imageSlug: 'Bench_Dips',
    cues: {
      en: [
        'Place hands shoulder-width on bench edge, keep hips close to bench.',
        'Lower until elbows reach 90 degrees, push up focusing on triceps lockout.',
      ],
      ar: [
        'ضع اليدين بعرض الكتفين على حافة البنش مع إبقاء الظهر قريباً منه.',
        'انزل حتى زاوية ٩٠ درجة للمرفق ثم ادفع للأعلى بقوة الترايسبس.',
      ],
      ja: [
        'ベンチの端に肩幅で手をつき、腰をベンチに沿わせるように保つ。',
        '肘が90度になるまで下ろし、三頭筋で押し上げる。',
      ],
    },
  },

  // ===================== QUADS =====================
  {
    id: 'barbell_back_squat',
    name: { en: 'Barbell Back Squat', ar: 'سكوات خلفي بالبار', ja: 'バーベルスクワット' },
    primaryMuscle: 'quads',
    secondaryMuscles: ['glutes', 'hamstrings', 'abs'],
    equipment: 'barbell',
    pattern: 'squat',
    imageSlug: 'Barbell_Full_Squat',
    cues: {
      en: [
        'Brace core 360°, sit between heels keeping knees tracking over toes.',
        'Hit at least parallel depth with neutral spine, then drive straight up.',
      ],
      ar: [
        'اشدد الجذع بالكامل وانزل بين القدمين مع توجيه الركبتين بمحاذاة الأصابع.',
        'انزل حتى موازاة الفخذين للأرض باستقامة الظهر ثم ادفع للأعلى بقوة.',
      ],
      ja: [
        '体幹に腹圧をかけ、膝をつま先と同じ方向へ開きながらしゃがむ。',
        '太ももが床と平行以上になるまで下ろし、力強く立ち上がる。',
      ],
    },
  },
  {
    id: 'leg_press_machine',
    name: { en: '45° Leg Press Machine', ar: 'دفع أرجل على الجهاز (ليج برس)', ja: 'レッグプレス' },
    primaryMuscle: 'quads',
    secondaryMuscles: ['glutes', 'hamstrings'],
    equipment: 'machine',
    pattern: 'squat',
    imageSlug: 'Leg_Press',
    cues: {
      en: [
        'Keep lower back and hips glued to the pad—never let tailbone curl up.',
        'Lower sled deeply under control and press through whole foot without locking knees.',
      ],
      ar: [
        'أبقِ أسفل الظهر والحوض ملاصقين تماماً للمسند دون ارتفاعهما.',
        'أنزل الوزن بعمق وبطء ثم ادفع بكامل القدم دون قفل الركبتين بالكامل.',
      ],
      ja: [
        '腰とお尻がシートから浮かないようにしっかり固定する。',
        '深くコントロールして下ろし、膝を完全にロックせず押し上げる。',
      ],
    },
  },
  {
    id: 'goblet_squat',
    name: { en: 'Dumbbell Goblet Squat', ar: 'سكوات الكأس بالدمبل', ja: 'ゴブレットスクワット' },
    primaryMuscle: 'quads',
    secondaryMuscles: ['glutes', 'abs'],
    equipment: 'dumbbell',
    pattern: 'squat',
    imageSlug: 'Goblet_Squat',
    cues: {
      en: [
        'Hold dumbbell vertically against chest with elbows tucked down.',
        'Squat straight down between knees keeping chest proud, stand tall.',
      ],
      ar: [
        'احمل الدمبل عمودياً أمام الصدر مع توجيه المرفقين للأسفل.',
        'انزل بين الركبتين مع إبقاء الصدر مرفوعاً ثم قف باستقامة.',
      ],
      ja: [
        'ダンベルを胸の前で縦に抱え、肘を下に収める。',
        '胸を張ったまま深くしゃがみ込み、かかと重心で立ち上がる。',
      ],
    },
  },
  {
    id: 'bulgarian_split_squat',
    name: { en: 'Bulgarian Split Squat', ar: 'سكوات بلغاري بالدمبل', ja: 'ブルガリアンスクワット' },
    primaryMuscle: 'quads',
    secondaryMuscles: ['glutes', 'hamstrings'],
    equipment: 'dumbbell',
    pattern: 'lunge',
    imageSlug: 'Split_Squat_with_Dumbbells',
    cues: {
      en: [
        'Rest back laces lightly on bench; keep 80%+ of weight on the front foot.',
        'Drop back knee down and slightly back, drive up through front mid-foot.',
      ],
      ar: [
        'ضع مشط القدم الخلفية بخفة على البنش ووزّع أغلب الوزن على القدم الأمامية.',
        'أنزل الركبة الخلفية للأسفل ثم ادفع بقوة من القدم الأمامية.',
      ],
      ja: [
        '後ろ足の甲をベンチに軽く乗せ、前足に8割以上の体重をかける。',
        '後ろの膝を真下へ落とし、前足裏全体で床を押して立ち上がる。',
      ],
    },
  },
  {
    id: 'leg_extension_machine',
    name: { en: 'Leg Extension Machine', ar: 'مد الفخذ الأمامي على الجهاز', ja: 'レッグエクステンション' },
    primaryMuscle: 'quads',
    secondaryMuscles: [],
    equipment: 'machine',
    pattern: 'leg_extension',
    imageSlug: 'Leg_Extensions',
    cues: {
      en: [
        'Align knee joint with machine pivot and grip side handles firmly.',
        'Extend legs smoothly, pause 1 second at top quad squeeze, lower slowly.',
      ],
      ar: [
        'حاذِ مفصل الركبة مع محور الجهاز وأمسك المقابض الجانبية بقوة.',
        'افرد الساقين بسلاسة وتوقف ثانية في الأعلى ثم أنزل ببطء.',
      ],
      ja: [
        '膝関節とマシンの回転軸を合わせ、サイドハンドルをしっかり握る。',
        '滑らかに膝を伸ばしてトップで1秒止め、ゆっくり下ろす。',
      ],
    },
  },
  {
    id: 'walking_lunges',
    name: { en: 'Dumbbell Walking Lunges', ar: 'طعن أمامي بالدمبل (لانجز)', ja: 'ダンベルウォーキングランジ' },
    primaryMuscle: 'quads',
    secondaryMuscles: ['glutes', 'hamstrings'],
    equipment: 'dumbbell',
    pattern: 'lunge',
    imageSlug: 'Dumbbell_Lunges',
    cues: {
      en: [
        'Step forward smoothly keeping torso tall and hips square.',
        'Touch back knee gently toward floor and drive forward into next stride.',
      ],
      ar: [
        'تقدم خطوة للأمام مع إبقاء الجذع مستقيماً وتوازن الحوض.',
        'قرّب الركبة الخلفية من الأرض برفق ثم ادفع للأمام للخطوة التالية.',
      ],
      ja: [
        '上体を真っ直ぐ保ったまま大きく一歩前へ踏み出す。',
        '後ろ膝を床近くまで下ろし、前足で力強く押し出して次の一歩へ。',
      ],
    },
  },

  // ===================== HAMSTRINGS =====================
  {
    id: 'romanian_deadlift',
    name: { en: 'Romanian Deadlift (RDL)', ar: 'ديدليفت روماني بالبار', ja: 'ルーマニアンデッドリフト' },
    primaryMuscle: 'hamstrings',
    secondaryMuscles: ['glutes', 'back'],
    equipment: 'barbell',
    pattern: 'hinge',
    imageSlug: 'Romanian_Deadlift',
    cues: {
      en: [
        'Soften knees slightly and push hips straight back keeping bar against thighs.',
        'Stop when hips stop moving back (mid-shin stretch), drive hips forward.',
      ],
      ar: [
        'اثنِ الركبتين قليلاً وادفع الحوض للخلف مع إبقاء البار ملاصقاً للفخذين.',
        'انزل حتى تشعر بتمدد عميق في الخلفيات ثم ادفع الحوض للأمام.',
      ],
      ja: [
        '膝をわずかに曲げたまま、バーを太ももに沿わせてお尻を後ろへ引く。',
        'ハムストリングスが強く伸びる位置で切り返し、股関節を前へ押し出す。',
      ],
    },
  },
  {
    id: 'dumbbell_rdl',
    name: { en: 'Dumbbell Romanian Deadlift', ar: 'ديدليفت روماني بالدمبل', ja: 'ダンベルルーマニアンデッドリフト' },
    primaryMuscle: 'hamstrings',
    secondaryMuscles: ['glutes', 'back'],
    equipment: 'dumbbell',
    pattern: 'hinge',
    imageSlug: 'Stiff-Legged_Dumbbell_Deadlift',
    cues: {
      en: [
        'Keep dumbbells grazing front of legs and shoulder blades pulled down.',
        'Hinge hips back with flat spine, squeeze glutes & hamstrings to stand.',
      ],
      ar: [
        'أبقِ الدمبل قريباً من الساقين مع شد لوحي الكتف للأسفل.',
        'ادفع الحوض للخلف بظهر مستقيم ثم ارجع للأعلى بعصر الخلفيات والأرداف.',
      ],
      ja: [
        'ダンベルを脚の近くに沿わせ、肩を落として背中を真っ直ぐ保つ。',
        '股関節から折り畳むように下ろし、ハムストリングスで引き上げる。',
      ],
    },
  },
  {
    id: 'lying_leg_curl',
    name: { en: 'Lying Leg Curl Machine', ar: 'ثني الساق نائم للخلفيات', ja: 'ライイングレッグカール' },
    primaryMuscle: 'hamstrings',
    secondaryMuscles: ['calves'],
    equipment: 'machine',
    pattern: 'leg_curl',
    imageSlug: 'Lying_Leg_Curls',
    cues: {
      en: [
        'Press hips firmly down into the bench so lower back never arches.',
        'Curl ankle pad smoothly toward glutes and lower slowly to full stretch.',
      ],
      ar: [
        'ثبّت الحوض بقوة على البنش لمنع تقوس أسفل الظهر.',
        'اسحب المسند نحو الأرداف بسلاسة ثم أنزله ببطء حتى التمدد.',
      ],
      ja: [
        '腰が浮かないよう、骨盤をベンチに強く押し付けて固定する。',
        'かかとをお尻へ滑らかに引き寄せ、ゆっくり元の位置へ戻す。',
      ],
    },
  },
  {
    id: 'seated_leg_curl',
    name: { en: 'Seated Leg Curl Machine', ar: 'ثني الساق جالس للخلفيات', ja: 'シーテッドレッグカール' },
    primaryMuscle: 'hamstrings',
    secondaryMuscles: ['calves'],
    equipment: 'machine',
    pattern: 'leg_curl',
    imageSlug: 'Seated_Leg_Curl',
    cues: {
      en: [
        'Lock lap pad tightly across thighs to stabilize hips completely.',
        'Drive heels back underneath the seat and hold peak contraction briefly.',
      ],
      ar: [
        'ثبّت مسند الفخذ بإحكام لمنع حركة الحوض أثناء التمرين.',
        'اسحب الكعبين للخلف أسفل المقعد وتوقف لحظة عند أقصى انقباض.',
      ],
      ja: [
        '太ももパッドをしっかり下げて骨盤を完全に固定する。',
        'シートの下へかかとを引き込み、収縮位置で一瞬キープする。',
      ],
    },
  },
  {
    id: 'kettlebell_swing',
    name: { en: 'Kettlebell Swing', ar: 'مرجحة الكيتل بيل', ja: 'ケトルベルスイング' },
    primaryMuscle: 'hamstrings',
    secondaryMuscles: ['glutes', 'back', 'cardio'],
    equipment: 'kettlebell',
    pattern: 'hinge',
    imageSlug: 'One-Arm_Kettlebell_Swings',
    cues: {
      en: [
        'Hike kettlebell high between thighs—this is a hip hinge, not a squat.',
        'Snap hips explosively forward to float bell to chest height with loose arms.',
      ],
      ar: [
        'مرجح الكيتل بيل بين الفخذين بحركة ثني الحوض وليس سكوات.',
        'ادفع الحوض للأمام بانفجار ليرتفع الوزن لمستوى الصدر بذراعين مسترخيتين.',
      ],
      ja: [
        'スクワットではなく股関節のヒンジ動作でケトルベルを後ろへ振り込む。',
        '股関節を鋭く伸ばす力で胸の高さまで自然に振り上げる。',
      ],
    },
  },

  // ===================== GLUTES =====================
  {
    id: 'barbell_hip_thrust',
    name: { en: 'Barbell Hip Thrust', ar: 'دفع الحوض بالبار (هيب ثرست)', ja: 'バーベルヒップスラスト' },
    primaryMuscle: 'glutes',
    secondaryMuscles: ['hamstrings', 'quads'],
    equipment: 'barbell',
    pattern: 'hip_thrust',
    imageSlug: 'Barbell_Hip_Thrust',
    cues: {
      en: [
        'Rest upper back across bench edge with shins vertical at top of lift.',
        'Drive through heels, tuck chin slightly, squeeze glutes hard at lockout.',
      ],
      ar: [
        'اسند أعلى الظهر على حافة البنش واجعل الساقين عموديتين في الأعلى.',
        'ادفع من الكعبين واعصر عضلات الأرداف بقوة عند القمة.',
      ],
      ja: [
        '肩甲骨の下をベンチに預け、トップでスネが床と垂直になる足幅を取る。',
        '顎を軽く引いてかかとで押し上げ、トップでお尻を強く締める。',
      ],
    },
  },
  {
    id: 'cable_glute_kickback',
    name: { en: 'Cable Glute Kickback', ar: 'ركلة خلفية للأرداف بالكابل', ja: 'ケーブルグルートキックバック' },
    primaryMuscle: 'glutes',
    secondaryMuscles: ['hamstrings'],
    equipment: 'cable',
    pattern: 'hip_thrust',
    imageSlug: 'Glute_Kickback',
    cues: {
      en: [
        'Attach ankle strap to low pulley, brace core so lower back stays still.',
        'Extend leg straight back squeezing glute without arching lumbar spine.',
      ],
      ar: [
        'ثبّت حزام الكاحل بالبكرة السفلية وشد البطن لثبات أسفل الظهر.',
        'ادفع الساق للخلف مع عصر الأرداف دون تقوس الظهر.',
      ],
      ja: [
        'アンクルストラップを低い位置につけ、腰が反らないよう体幹を固める。',
        '脚を後方へ伸ばしてお尻を収縮させ、ゆっくり戻す。',
      ],
    },
  },
  {
    id: 'glute_bridge_bodyweight',
    name: { en: 'Single-Leg Glute Bridge', ar: 'جسر الأرداف بساق واحدة', ja: 'シングルレッグヒップリフト' },
    primaryMuscle: 'glutes',
    secondaryMuscles: ['hamstrings', 'abs'],
    equipment: 'bodyweight',
    pattern: 'hip_thrust',
    imageSlug: 'Single_Leg_Glute_Bridge',
    cues: {
      en: [
        'Lie flat with one foot planted near glutes and opposite leg elevated.',
        'Drive planted heel into floor until torso and thigh form a straight line.',
      ],
      ar: [
        'استلقِ على الأرض مع تثبيت قدم قرب الأرداف ورفع الساق الأخرى.',
        'ادفع الكعب للأرض حتى يصبح الجذع والفخذ على خط مستقيم.',
      ],
      ja: [
        '仰向けになり片足を立て、反対の脚を浮かせる。',
        '立てた足のかかとで床を押し、肩から膝まで一直線になるまで上げる。',
      ],
    },
  },

  // ===================== CALVES =====================
  {
    id: 'standing_calf_raise',
    name: { en: 'Standing Calf Raise', ar: 'رفع السمانة واقف', ja: 'スタンディングカーフレイズ' },
    primaryMuscle: 'calves',
    secondaryMuscles: [],
    equipment: 'machine',
    pattern: 'calf',
    imageSlug: 'Standing_Calf_Raises',
    cues: {
      en: [
        'Drop heels fully at the bottom for a 1-second stretch—no bouncing.',
        'Rise all the way onto big toe ball and pause briefly at the top.',
      ],
      ar: [
        'أنزل الكعبين بالكامل في الأسفل لتمدد ثانية كاملة دون ارتداد.',
        'ارتفع بالكامل على مشط القدم وتوقف لحظة في الأعلى.',
      ],
      ja: [
        'ボトムでかかとを深く落とし、反動を使わず1秒ストレッチさせる。',
        '親指の付け根で高く押し上げ、トップで一瞬止める。',
      ],
    },
  },
  {
    id: 'seated_calf_raise',
    name: { en: 'Seated Calf Raise', ar: 'رفع السمانة جالس', ja: 'シーテッドカーフレイズ' },
    primaryMuscle: 'calves',
    secondaryMuscles: [],
    equipment: 'machine',
    pattern: 'calf',
    imageSlug: 'Seated_Calf_Raise',
    cues: {
      en: [
        'Position pad just above knees with balls of feet firmly on footrest.',
        'Use full range of motion with slow 2-second lowering to target soleus.',
      ],
      ar: [
        'ضع المسند فوق الركبتين مباشرة وثبّت مشط القدم على القاعدة.',
        'تحرك بمدى حركي كامل ونزول بطيء لمدة ثانيتين.',
      ],
      ja: [
        'パッドを膝のすぐ上に合わせ、足先をプレートにしっかり乗せる。',
        'ヒラメ筋を意識し、2秒かけて下ろすフルレンジで行う。',
      ],
    },
  },
  {
    id: 'single_leg_dumbbell_calf',
    name: { en: 'Single-Leg Dumbbell Calf Raise', ar: 'رفع سمانة بالدمبل بساق واحدة', ja: '片脚ダンベルカーフレイズ' },
    primaryMuscle: 'calves',
    secondaryMuscles: [],
    equipment: 'dumbbell',
    pattern: 'calf',
    imageSlug: 'Dumbbell_Seated_One-Leg_Calf_Raise',
    cues: {
      en: [
        'Hold dumbbell in working-side hand and steady yourself with free hand.',
        'Full bottom stretch to maximum plantar flexion on every single rep.',
      ],
      ar: [
        'احمل الدمبل بيد الساق العاملة وتوازن باليد الأخرى.',
        'حقق تمدداً كاملاً بالأسفل ثم ارفع لأقصى ارتفاع في كل تكرار.',
      ],
      ja: [
        '鍛える側と同じ手にダンベルを持ち、反対の手で体を支える。',
        '1レップごとに深いストレッチから最大収縮まで丁寧に動かす。',
      ],
    },
  },

  // ===================== ABS / CORE =====================
  {
    id: 'cable_crunch',
    name: { en: 'Kneeling Cable Crunch', ar: 'طحن البطن بالكابل راكعاً', ja: 'ケーブルクランチ' },
    primaryMuscle: 'abs',
    secondaryMuscles: [],
    equipment: 'cable',
    pattern: 'core',
    imageSlug: 'Cable_Crunch',
    cues: {
      en: [
        'Hold rope beside ears and lock hips stationary—do not sit back onto heels.',
        'Curl ribs down toward pelvis rounding the spine to crunch abs hard.',
      ],
      ar: [
        'ثبّت الحبل بجانب الأذنين وأبقِ الحوض ثابتاً دون الجلوس على الكعبين.',
        'قرّب الأضلاع نحو الحوض بتقويس الظهر لعصر عضلات البطن.',
      ],
      ja: [
        'ロープを耳の横に固定し、お尻を後ろに引かないよう腰を固定する。',
        'みぞおちを骨盤へ丸め込むように腹直筋を強く収縮させる。',
      ],
    },
  },
  {
    id: 'hanging_leg_raise',
    name: { en: 'Hanging Leg Raise', ar: 'رفع الأرجل معلقاً للبطن', ja: 'ハンギングレッグレイズ' },
    primaryMuscle: 'abs',
    secondaryMuscles: ['forearms'],
    equipment: 'bodyweight',
    pattern: 'core',
    imageSlug: 'Hanging_Leg_Raise',
    cues: {
      en: [
        'Hang smoothly without swinging; curl pelvis upward as legs rise.',
        'Lower legs slowly under full abdominal control.',
      ],
      ar: [
        'تعلّق بثبات دون تأرجح ولف الحوض للأعلى عند رفع الساقين.',
        'أنزل الساقين ببطء تحت سيطرة عضلات البطن.',
      ],
      ja: [
        '反動で揺れないよう体幹を安定させ、骨盤を丸めながら脚を上げる。',
        '腹筋でブレーキをかけながらゆっくり脚を下ろす。',
      ],
    },
  },
  {
    id: 'plank_hold',
    name: { en: 'Forearm Plank', ar: 'بلانك على الساعدين', ja: 'プランク' },
    primaryMuscle: 'abs',
    secondaryMuscles: ['shoulders', 'glutes'],
    equipment: 'bodyweight',
    pattern: 'core',
    imageSlug: 'Plank',
    cues: {
      en: [
        'Elbows directly under shoulders, squeeze glutes and pull elbows toward toes.',
        'Keep hips level without sagging; breathe steadily through braced core.',
      ],
      ar: [
        'ضع المرفقين أسفل الكتفين مباشرة واشدد الأرداف والبطن بقوة.',
        'حافظ على استقامة الحوض دون هبوط مع تنفس منتظم.',
      ],
      ja: [
        '肩の真下に肘を置き、お尻と腹筋に力を入れて一直線を保つ。',
        '腰が反らないように維持し、呼吸を止めずにキープする。',
      ],
    },
  },
  {
    id: 'ab_wheel_rollout',
    name: { en: 'Ab Wheel Rollout', ar: 'عجلة البطن (أب ويل)', ja: 'アブローラー（腹筋ローラー）' },
    primaryMuscle: 'abs',
    secondaryMuscles: ['back', 'shoulders'],
    equipment: 'bodyweight',
    pattern: 'core',
    imageSlug: 'Ab_Roller',
    cues: {
      en: [
        'Tuck pelvis slightly (hollow body) before rolling forward.',
        'Extend only as far as your lower back stays neutral, then pull back with abs.',
      ],
      ar: [
        'ضم الحوض قليلاً للداخل قبل التدحرج للأمام لحماية أسفل الظهر.',
        'تمدد للحد الذي يحافظ على استقامة الظهر ثم اسحب بقوة البطن.',
      ],
      ja: [
        '腰をわずかに丸めて（ドローイン）から前方へ転がし始める。',
        '腰が反る手前で止め、腹筋の力で引き戻す。',
      ],
    },
  },

  // ===================== FOREARMS =====================
  {
    id: 'barbell_wrist_curl',
    name: { en: 'Barbell Wrist Curl', ar: 'ثني المعصم بالبار للساعد', ja: 'バーベルリストカール' },
    primaryMuscle: 'forearms',
    secondaryMuscles: [],
    equipment: 'barbell',
    pattern: 'forearm',
    imageSlug: 'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench',
    cues: {
      en: [
        'Rest forearms flat across a bench with wrists extending just past edge.',
        'Let bar roll smoothly toward fingertips, then curl wrists up forcefully.',
      ],
      ar: [
        'ثبّت الساعدين على البنش مع إخراج المعصمين خارج الحافة.',
        'دع البار يتدحرج نحو الأصابع ثم اثنِ المعصمين للأعلى بقوة.',
      ],
      ja: [
        '前腕をベンチに乗せ、手首だけを端から出す。',
        '指先まで転がして伸ばし、手首を力強く巻き上げる。',
      ],
    },
  },
  {
    id: 'dumbbell_farmers_walk',
    name: { en: 'Dumbbell Farmer Walk', ar: 'مشية المزارع بالدمبل للقبضة', ja: 'ファーマーズウォーク' },
    primaryMuscle: 'forearms',
    secondaryMuscles: ['back', 'abs', 'quads'],
    equipment: 'dumbbell',
    pattern: 'forearm',
    imageSlug: 'Farmers_Walk',
    cues: {
      en: [
        'Stand tall with shoulders packed back and down, gripping heavy weights tightly.',
        'Take short, brisk, controlled steps without leaning side to side.',
      ],
      ar: [
        'قف باستقامة مع سحب الأكتاف للخلف والأسفل وإمساك الأوزان بقوة.',
        'سر بخطوات قصيرة سريعة ومتوازنة دون تمايل جانبي.',
      ],
      ja: [
        '胸を張って肩を落とし、重いダンベルを強く握りしめる。',
        '体が左右にブレないよう、短く安定した歩幅で歩く。',
      ],
    },
  },
  {
    id: 'reverse_barbell_curl',
    name: { en: 'Reverse-Grip Barbell Curl', ar: 'مرجحة بالبار بقبضة معكوسة', ja: 'リバースバーベルカール' },
    primaryMuscle: 'forearms',
    secondaryMuscles: ['biceps'],
    equipment: 'barbell',
    pattern: 'forearm',
    imageSlug: 'Reverse_Barbell_Curl',
    cues: {
      en: [
        'Grip bar with palms facing down (pronated) at shoulder width.',
        'Curl smoothly keeping wrists flat and elbows pinned to torso.',
      ],
      ar: [
        'أمسك البار بقبضة علوية (راحة اليد للأسفل) بعرض الكتفين.',
        'ارفع بسلاسة مع استقامة المعصمين وتثبيت المرفقين.',
      ],
      ja: [
        '肩幅でオーバーグリップ（手のひら下向き）にバーを握る。',
        '手首を真っ直ぐ保ち、肘を固定して前腕と腕橈骨筋で巻き上げる。',
      ],
    },
  },

  // ===================== CARDIO =====================
  {
    id: 'treadmill_incline_walk',
    name: { en: 'Incline Treadmill Walk', ar: 'مشي مائل على السير', ja: 'インクラインウォーキング' },
    primaryMuscle: 'cardio',
    secondaryMuscles: ['calves', 'glutes'],
    equipment: 'machine',
    pattern: 'cardio',
    imageSlug: 'Walking_Treadmill',
    cues: {
      en: [
        'Set incline 8–12% at brisk pace without holding onto the handrails.',
        'Maintain upright posture and steady nasal/rhythmic breathing.',
      ],
      ar: [
        'اضبط الميلان ٨–١٢٪ بسرعة نشطة دون الإمساك بمقابض الجهاز.',
        'حافظ على استقامة القامة وتنفس منتظم طوال الجلسة.',
      ],
      ja: [
        '傾斜8〜12%に設定し、手すりを持たずに早歩きを維持する。',
        '背筋を伸ばし、一定の呼吸リズムを保って歩く。',
      ],
    },
  },
  {
    id: 'stationary_bike',
    name: { en: 'Stationary Bike', ar: 'الدراجة الثابتة', ja: 'エアロバイク' },
    primaryMuscle: 'cardio',
    secondaryMuscles: ['quads', 'calves'],
    equipment: 'machine',
    pattern: 'cardio',
    imageSlug: 'Bicycling_Stationary',
    cues: {
      en: [
        'Adjust seat height so knee has a slight 10–15° bend at bottom of pedal stroke.',
        'Maintain steady cadence (75–90 RPM) at moderate resistance.',
      ],
      ar: [
        'اضبط ارتفاع المقعد بحيث تبقى الركبة مثنية قليلاً في أسفل الدورة.',
        'حافظ على إيقاع ثابت (٧٥–٩٠ دورة/دقيقة) بمقاومة متوسطة.',
      ],
      ja: [
        'ペダル最下点で膝が軽く曲がる高さにサドルを調整する。',
        '適度な負荷で75〜90回転の安定したケイデンスを保つ。',
      ],
    },
  },
  {
    id: 'jump_rope',
    name: { en: 'Jump Rope', ar: 'نط الحبل', ja: '縄跳び（ジャンプロープ）' },
    primaryMuscle: 'cardio',
    secondaryMuscles: ['calves', 'shoulders'],
    equipment: 'bodyweight',
    pattern: 'cardio',
    imageSlug: 'Rope_Jumping',
    cues: {
      en: [
        'Jump just 2–3 cm off the ground landing softly on balls of feet.',
        'Keep elbows close to ribs and spin rope cleanly from the wrists.',
      ],
      ar: [
        'اقفز ٢–٣ سم فقط عن الأرض مع الهبوط الخفيف على مقدمة القدمين.',
        'أبقِ المرفقين قريبين من الجذع وأدر الحبل من المعصمين فقط.',
      ],
      ja: [
        'つま先で着地し、床から2〜3cmだけ軽く跳ぶ。',
        '脇を締めて手首のスナップだけでロープを回す。',
      ],
    },
  },
];
