// アプリケーション状態
const appState = {
    currentQuestionIndex: 0,
    answers: []
};

// 質問データ
const questions = [
    {
        id: 1,
        question: "どんなシーンで履きますか？",
        options: [
            { text: "普段使い", value: "daily" },
            { text: "特別な日（お出かけ・式典）", value: "special" },
            { text: "温泉旅行", value: "onsen" },
            { text: "お祭り・イベント", value: "festival" }
        ]
    },
    {
        id: 2,
        question: "主にどこで使いますか？",
        options: [
            { text: "室内", value: "indoor" },
            { text: "屋外", value: "outdoor" },
            { text: "両方", value: "both" }
        ]
    },
    {
        id: 3,
        question: "重視するポイントは？",
        options: [
            { text: "歩きやすさ・機能性", value: "comfort" },
            { text: "デザイン・見た目", value: "design" },
            { text: "バランス重視", value: "balance" }
        ]
    },
    {
        id: 4,
        question: "好みの色・柄は？",
        options: [
            { text: "ナチュラル（木目調）", value: "natural" },
            { text: "ダーク（黒・焦茶）", value: "dark" },
            { text: "明るい色（赤・青など）", value: "bright" },
            { text: "伝統的な柄", value: "pattern" }
        ]
    },
    {
        id: 5,
        question: "ご予算は？",
        options: [
            { text: "お手頃（〜5,000円）", value: "low" },
            { text: "標準（5,000〜10,000円）", value: "medium" },
            { text: "こだわり（10,000円〜）", value: "high" }
        ]
    }
];

// 下駄データ（スコアリング付き）
const getaProducts = [
    {
        id: 1,
        name: "日常履き下駄",
        description: "軽量で歩きやすく、毎日の生活に寄り添う一足。ちょっとしたお出かけにも気軽に履いていただけます。",
        features: ["軽量", "歩きやすい", "普段使い", "リーズナブル"],
        scores: {
            daily: 10,
            special: 2,
            onsen: 5,
            festival: 3,
            indoor: 8,
            outdoor: 7,
            both: 9,
            comfort: 10,
            design: 5,
            balance: 8,
            natural: 7,
            dark: 5,
            bright: 4,
            pattern: 3,
            low: 10,
            medium: 6,
            high: 2
        }
    },
    {
        id: 2,
        name: "高級桐下駄",
        description: "上質な桐材を使用した、特別な日のための一足。軽さと美しさを兼ね備えた逸品です。",
        features: ["上質", "桐材", "特別な日", "高級感"],
        scores: {
            daily: 3,
            special: 10,
            onsen: 7,
            festival: 5,
            indoor: 7,
            outdoor: 6,
            both: 6,
            comfort: 7,
            design: 10,
            balance: 8,
            natural: 10,
            dark: 5,
            bright: 4,
            pattern: 6,
            low: 1,
            medium: 5,
            high: 10
        }
    },
    {
        id: 3,
        name: "温泉下駄",
        description: "滑りにくく水に強い素材を使用。温泉旅行のお供に最適な機能的な下駄です。",
        features: ["滑り止め", "防水", "温泉向け", "機能的"],
        scores: {
            daily: 5,
            special: 3,
            onsen: 10,
            festival: 2,
            indoor: 9,
            outdoor: 4,
            both: 6,
            comfort: 10,
            design: 4,
            balance: 7,
            natural: 6,
            dark: 7,
            bright: 3,
            pattern: 4,
            low: 4,
            medium: 10,
            high: 5
        }
    },
    {
        id: 4,
        name: "お祭り下駄",
        description: "華やかな柄と心地よい音色が特徴。お祭りやイベントで注目を集める一足です。",
        features: ["華やか", "音が響く", "お祭り", "目立つ"],
        scores: {
            daily: 2,
            special: 7,
            onsen: 3,
            festival: 10,
            indoor: 3,
            outdoor: 10,
            both: 6,
            comfort: 5,
            design: 10,
            balance: 6,
            natural: 2,
            dark: 3,
            bright: 10,
            pattern: 10,
            low: 5,
            medium: 8,
            high: 6
        }
    },
    {
        id: 5,
        name: "モダン下駄",
        description: "洋服にも合わせやすい現代的なデザイン。和と洋の良いとこ取りをした新しいスタイルです。",
        features: ["モダン", "洋服OK", "おしゃれ", "多用途"],
        scores: {
            daily: 9,
            special: 6,
            onsen: 4,
            festival: 5,
            indoor: 6,
            outdoor: 8,
            both: 10,
            comfort: 7,
            design: 8,
            balance: 10,
            natural: 5,
            dark: 10,
            bright: 6,
            pattern: 4,
            low: 3,
            medium: 8,
            high: 7
        }
    }
];

// DOM要素
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const progressFill = document.getElementById('progress-fill');
const resultName = document.getElementById('result-name');
const resultDescription = document.getElementById('result-description');
const resultFeatures = document.getElementById('result-features');

// 初期化
function init() {
    totalQuestionsSpan.textContent = questions.length;
    startBtn.addEventListener('click', startDiagnosis);
    restartBtn.addEventListener('click', restart);
}

// 診断開始
function startDiagnosis() {
    appState.currentQuestionIndex = 0;
    appState.answers = [];
    showScreen(questionScreen);
    showQuestion();
}

// 画面切り替え
function showScreen(screen) {
    const screens = [startScreen, questionScreen, resultScreen];
    screens.forEach(s => s.classList.remove('active'));

    setTimeout(() => {
        screen.classList.add('active');
    }, 100);
}

// 質問表示
function showQuestion() {
    const question = questions[appState.currentQuestionIndex];
    const questionNumber = appState.currentQuestionIndex + 1;

    // プログレスバー更新
    currentQuestionSpan.textContent = questionNumber;
    const progress = (questionNumber / questions.length) * 100;
    progressFill.style.width = `${progress}%`;

    // 質問テキスト
    questionText.textContent = question.question;

    // 選択肢ボタン生成
    optionsContainer.innerHTML = '';
    question.options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option.text;
        button.addEventListener('click', () => selectOption(option.value));
        optionsContainer.appendChild(button);
    });
}

// 選択肢選択
function selectOption(value) {
    appState.answers.push(value);

    if (appState.currentQuestionIndex < questions.length - 1) {
        appState.currentQuestionIndex++;

        // フェードアニメーション
        questionScreen.classList.add('fade-out');
        setTimeout(() => {
            questionScreen.classList.remove('fade-out');
            questionScreen.classList.add('fade-in');
            showQuestion();

            setTimeout(() => {
                questionScreen.classList.remove('fade-in');
            }, 400); // CSS animation matches
        }, 400); // CSS transition matches
    } else {
        // 診断完了
        showResult();
    }
}

// 結果計算
function calculateResult() {
    const scores = {};

    // 各下駄のスコアを計算
    getaProducts.forEach(geta => {
        let totalScore = 0;
        appState.answers.forEach(answer => {
            totalScore += geta.scores[answer] || 0;
        });
        scores[geta.id] = totalScore;
    });

    // 最高スコアの下駄を見つける
    let maxScore = 0;
    let recommendedGeta = getaProducts[0];

    for (const [getaId, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            recommendedGeta = getaProducts.find(g => g.id === parseInt(getaId));
        }
    }

    return recommendedGeta;
}

// 結果表示
function showResult() {
    const recommended = calculateResult();

    // 結果画面に情報を表示
    resultName.textContent = recommended.name;
    resultDescription.textContent = recommended.description;

    // 特徴タグ生成
    resultFeatures.innerHTML = '';
    recommended.features.forEach(feature => {
        const tag = document.createElement('span');
        tag.className = 'feature-tag';
        tag.textContent = feature;
        resultFeatures.appendChild(tag);
    });

    // 画面切り替え
    showScreen(resultScreen);
}

// 再診断
function restart() {
    appState.currentQuestionIndex = 0;
    appState.answers = [];
    showScreen(startScreen);
}

// アプリ起動
init();
