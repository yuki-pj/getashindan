const questions = [
    {
        id: 1,
        text: "休日はどのように過ごすのが好きですか？",
        answers: [
            { text: "外に出かけて活発に動く", next: 2 },
            { text: "家でゆっくり、または静かな場所で過ごす", next: 3 },
            { text: "新しい場所や体験を探しに行く", next: 2 }
        ]
    },
    {
        id: 2,
        text: "ファッションにおいて重視することは？",
        answers: [
            { text: "機能性と動きやすさ", next: 4 },
            { text: "個性とインパクト", next: 5 },
            { text: "伝統と格式", next: 4 }
        ]
    },
    {
        id: 3,
        text: "あなた自身の性格を一言で表すと？",
        answers: [
            { text: "忍耐強く、コツコツ努力する", next: 6 },
            { text: "自由奔放でマイペース", next: 5 },
            { text: "協調性があり、和を大切にする", next: 6 }
        ]
    },
    {
        id: 4,
        text: "足元の感覚についてどう思いますか？",
        answers: [
            { text: "地面をしっかり踏みしめたい", result: "result_komageta" },
            { text: "少し不安定でも、バランスを楽しみたい", result: "result_ippon" }
        ]
    },
    {
        id: 5,
        text: "注目を浴びることは好きですか？",
        answers: [
            { text: "はい、目立ってナンボです", result: "result_tengu" },
            { text: "いいえ、さりげないお洒落が好きです", result: "result_komageta" }
        ]
    },
    {
        id: 6,
        text: "健康のために何かしていますか？",
        answers: [
            { text: "はい、姿勢や体幹を意識している", result: "result_ippon" },
            { text: "特に何もしていないが、楽に歩きたい", result: "result_sandal" }
        ]
    }
];

const results = {
    "result_ippon": {
        title: "一本歯下駄（天狗下駄）",
        description: "修験者のようにストイック、かつバランス感覚に優れたあなた。体幹を鍛え、背筋を伸ばして歩く一本歯下駄が、あなたの潜在能力を引き出します。",
        image: "👺"
    },
    "result_komageta": {
        title: "駒下駄（二枚歯）",
        description: "王道にして至高。伝統と格式を重んじつつ、実用性も兼ね備えたあなたには、カランコロンと音を鳴らす二枚歯の駒下駄がぴったりです。",
        image: "👘"
    },
    "result_tengu": {
        title: "高下駄",
        description: "人とは違う視点を持ち、道なき道を行くあなた。高さのある高下駄は、あなたの孤高の精神と強烈な個性を象徴するアイテムとなるでしょう。",
        image: "🏯"
    },
    "result_sandal": {
        title: "下駄サンダル",
        description: "現代のライフスタイルに和の心を柔軟に取り入れるあなた。履き心地と手軽さを重視したモダンな下駄サンダルで、軽やかに街を歩きましょう。",
        image: "🎐"
    }
};
