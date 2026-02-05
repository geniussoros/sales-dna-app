import React, { useState } from 'react';
import { Target, Users, Shield, BookOpen, ChevronRight, RefreshCw, Briefcase, TrendingUp, AlertTriangle, Lightbulb } from 'lucide-react';

// --- 資料設定區：題目與結果邏輯 ---

const questions = [
  {
    id: 1,
    question: "當股市單日大跌 500 點，一片慘綠時，你的第一個念頭是？",
    options: [
      { text: "危機就是轉機！馬上撈出高資產客戶名單，打電話叫他們進場抄底。", type: "D" },
      { text: "趕快整理一份詳細的市場分析報告，用數據安撫客戶這只是技術性修正。", type: "C" },
      { text: "擔心客戶受傷，主動發訊息關心他們的心情，聽聽他們的抱怨。", type: "S" },
      { text: "在群組發一些幽默的梗圖或正能量語錄，讓大家氣氛不要這麼低迷。", type: "I" }
    ]
  },
  {
    id: 2,
    question: "公司推出一檔新的「結構型商品 (FCN)」，配息高但結構複雜，你會怎麼推？",
    options: [
      { text: "強調「高配息」和「熱銷」，用興奮的語氣感染客戶，讓他們覺得不買可惜。", type: "I" },
      { text: "先研究好所有條款，只推薦給適合的客戶，並詳細解釋 KI/KO 風險。", type: "C" },
      { text: "鎖定幾位熟客，跟他們說這檔很多人買，如果不喜歡風險我們就看別的。", type: "S" },
      { text: "直接找那幾個賭性堅強的大戶，跟他們說這檔獲利機會高，要在額度滿前搶進。", type: "D" }
    ]
  },
  {
    id: 3,
    question: "客戶說：「別家券商的手續費比你們低，我要轉戶。」你會？",
    options: [
      { text: "直接問：「低多少？如果我能爭取到一樣的，你就留下來嗎？」", type: "D" },
      { text: "拿出對帳單和服務紀錄，理性分析我們的研究報告價值遠高於那些手續費差價。", type: "C" },
      { text: "動之以情：「王大哥，我們配合這麼久了，我的服務您最清楚，差一點點別走啦。」", type: "S" },
      { text: "試著轉移焦點：「哎呀別談錢傷感情，對了，上次說的那檔飆股你有跟到嗎？」", type: "I" }
    ]
  },
  {
    id: 4,
    question: "推銷「分紅保單」或「儲蓄險」時，你最常使用的必殺技是？",
    options: [
      { text: "恐懼行銷：「萬一發生什麼事，家人怎麼辦？」強調風險規避。", type: "C" },
      { text: "願景行銷：「想像一下退休後環遊世界的生活...」強調美好未來。", type: "I" },
      { text: "權威行銷：「這是現在業界CP值最高的，錯過就沒了。」強調結果與效率。", type: "D" },
      { text: "情感行銷：「這張保單能給家人一份安心的承諾。」強調愛與責任。", type: "S" }
    ]
  },
  {
    id: 5,
    question: "你的年度業績目標還差 20% 才能達標，剩最後一個月，你會？",
    options: [
      { text: "拼了！發起瘋狂拜訪模式，逼自己每天一定要談成幾筆，不管大小。", type: "D" },
      { text: "舉辦一場熱鬧的客戶說明會，要把氣氛炒熱，一次收割多張訂單。", type: "I" },
      { text: "盤點手上的既有客戶，看看誰還有閒置資金，溫和地詢問加碼意願。", type: "S" },
      { text: "冷靜分析差距，計算出最有效率的達標路徑，精準鎖定幾個高勝率目標。", type: "C" }
    ]
  },
  {
    id: 6,
    question: "遇到一位從頭到尾都不說話、面無表情的客戶，你會？",
    options: [
      { text: "更加賣力地表演，講笑話、比手畫腳，試圖逗笑他打破沉默。", type: "I" },
      { text: "既然他不說話，我就直接切入重點，快速講完商品重點，問他要不要。", type: "D" },
      { text: "放慢語速，溫柔地詢問：「是不是我有哪裡沒說清楚？您可以隨時打斷我。」", type: "S" },
      { text: "暫停推銷，拿出紙筆或圖表，用書面資料引導他聚焦，減少人際壓迫感。", type: "C" }
    ]
  },
  {
    id: 7,
    question: "面對繁瑣的行政流程（如開戶對保、KYC表格、洗錢防制），你的態度是？",
    options: [
      { text: "超級討厭，覺得浪費時間，常因漏填資料被後台退件，甚至想請助理代填。", type: "I" },
      { text: "這是保護自己和客戶的必要程序，我會仔細檢查每一個勾選項目，確保零失誤。", type: "C" },
      { text: "雖然覺得麻煩，但為了不造成後台同事困擾，我會乖乖按規定填好。", type: "S" },
      { text: "只要能讓業績過關，怎麼填最快就怎麼填，細節不重要。", type: "D" }
    ]
  },
  {
    id: 8,
    question: "終於要簽約了（Closing），客戶拿著筆還在猶豫，你會？",
    options: [
      { text: "「這裡簽名，身分證給我印一下，我們趕快送件。」", type: "D" },
      { text: "「沒關係您再考慮一下，我們喝杯茶，不急。」", type: "S" },
      { text: "「我們再確認一次條款，您看這邊...確保您都了解權益。」", type: "C" },
      { text: "「恭喜您做了一個超棒的決定！這絕對會賺錢！」", type: "I" }
    ]
  }
];

const resultsData = {
  D: {
    title: "開路先鋒 (Dominance)",
    animal: "🦁",
    animalName: "獅子型",
    icon: <Target className="w-6 h-6" />,
    color: "bg-red-50 border-red-200 text-red-800",
    desc: "你是天生的狩獵者，目標導向，講求效率。對於推廣新戶或搶佔市場有極高的熱情。",
    strengths: ["行動力強", "不怕被拒絕", "結單速度快"],
    weaknesses: ["缺乏耐心", "容易忽略行政細節", "較少同理心"],
    products: "期貨、選擇權、FCN、熱門飆股",
    advice: "「快狠準」是你的雙面刃。在追求業績的同時，請特別留意以下三點：\n\n1. 耐心傾聽：面對猶豫不決的客戶，別急著打斷或強勢引導。有時候「贏了爭論，卻輸了訂單」。多花 3 分鐘聽完客戶的擔憂，展現同理心，反而能建立更長久的信任。\n\n2. 重視細節：KYC 與行政流程不是阻礙，而是保護你與客戶的「安全氣囊」。建議每天預留固定時段處理文書，避免因填錯單而流失即將到手的獎金。\n\n3. 放慢語速：面對 S 型或 C 型的保守客戶，你的快節奏會造成壓力。試著將語速放慢 20%，給予對方思考空間，成交率會顯著提升。"
  },
  I: {
    title: "超級公關 (Influence)",
    animal: "🦚",
    animalName: "孔雀型",
    icon: <Users className="w-6 h-6" />,
    color: "bg-yellow-50 border-yellow-200 text-yellow-800",
    desc: "你是團隊的氣氛製造者，口才極佳，擅長用故事打動客戶。你能將生硬的金融商品講得栩栩如生。",
    strengths: ["感染力強", "社交能力佳", "適合辦說明會"],
    weaknesses: ["情緒化", "容易過度承諾", "忘記售後追蹤"],
    products: "話題性ETF (AI/電動車)、熱門基金、投資型保單",
    advice: "你的熱情無人能敵，但長期關係建立在「信任」之上。建議你從以下方向優化：\n\n1. 承諾管理：在氣氛熱絡時，最容易發生「過度承諾」的狀況。請養成習慣，答應客戶的事情（如寄送報告、回電）當下立刻記入行事曆，並確保 100% 執行。\n\n2. 數據佐證：你的故事很迷人，但若能加上精準的數據支撐，專業度將會翻倍。推銷前，強迫自己背下 3 個關鍵數據（如報酬率、波動度），別只靠感覺賣商品。\n\n3. 情緒隔離：業績起伏是常態，別讓心情影響工作。建立一套「情緒重置儀式」，保持穩定的輸出，才能成為真正的頂尖業務。"
  },
  S: {
    title: "信任管家 (Steadiness)",
    animal: "🐨",
    animalName: "無尾熊型",
    icon: <Shield className="w-6 h-6" />,
    color: "bg-green-50 border-green-200 text-green-800",
    desc: "你是客戶最信賴的夥伴，誠懇且有耐心。你不喜歡強迫推銷，但客戶黏著度極高，適合經營長遠關係。",
    strengths: ["忠誠度高", "客戶流失率低", "擅長傾聽"],
    weaknesses: ["害怕衝突", "不敢開口締結(Closing)", "抗壓性較弱"],
    products: "儲蓄險、分紅保單、債券、定期定額",
    advice: "大家喜歡找你，是因為你讓人很放心。但做業務有時候要稍微「雞婆」一點，試試看這樣改：\n\n1. 勇敢問一句「要不要」：介紹完商品，如果氣氛不錯，就直接問：「王大哥，那如果沒問題，我們今天先幫您把額度卡下來？」其實客戶常常只是在等你這句話，你不問，他就回家想一想，想著想著就沒了。\n\n2. 主動去「敲」舊朋友：不要覺得打電話是打擾。每週挑 3 個熟客，打去問這季配息收到了沒？最近股市跌有沒有受傷？你的關心，對他們來說是很窩心的，不是騷擾。\n\n3. 被拒絕別走心：客人說「再看看」，通常只是當下沒錢或沒心情，絕對不是在針對你。你就笑笑說「沒問題」，過一個月有新商品再賴他，保持平常心就好。"
  },
  C: {
    title: "專業顧問 (Compliance)",
    animal: "🦉",
    animalName: "貓頭鷹型",
    icon: <BookOpen className="w-6 h-6" />,
    color: "bg-blue-50 border-blue-200 text-blue-800",
    desc: "你是數據的大師，邏輯嚴謹，凡事講求證據。高資產客戶(醫生、企業主)特別喜歡你的專業與客觀。",
    strengths: ["邏輯清晰", "合規性強", "適合複雜規劃"],
    weaknesses: ["過於嚴肅", "猶豫不決", "解說太過艱深"],
    products: "結構型商品(FCN)、稅務規劃、家族傳承、債券",
    advice: "你真的很專業，什麼線圖數據都難不倒你，但有時候講太深，客人會「霧煞煞」(聽不懂)。試著換個方式講：\n\n1. 講「白話文」：客人不想聽什麼「標準差」或「乖離率」，他們只想知道「這能不能買」。試著把複雜的商品講簡單點，例如把 FCN 講成「會生利息的定存」，用生活例子打比方，客人聽懂了才敢下單。\n\n2. 別等 100% 完美才出手：你是不是常覺得還有風險，不敢大力推？其實市場永遠都有風險。只要你有 8 成把握，就很有價值了。要有自信一點，你的專業判斷已經贏過外面那些名嘴了。\n\n3. 電腦慢點開，先聊幾句：不要一見面就急著開線圖上課。先花 5 分鐘聊聊最近去哪玩、小孩多大了。跟客人有說有笑，氣氛對了，你後面講什麼專業建議，他們都會買單。"
  }
};

// --- 組件 ---

export default function SalesDiscApp() {
  const [step, setStep] = useState('welcome'); // welcome, quiz, calculating, result
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState({ D: 0, I: 0, S: 0, C: 0 });
  const [finalResult, setFinalResult] = useState(null);

  const handleStart = () => {
    setStep('quiz');
    setCurrentQuestionIndex(0);
    setScores({ D: 0, I: 0, S: 0, C: 0 });
  };

  const handleAnswer = (type) => {
    const newScores = { ...scores, [type]: scores[type] + 1 };
    setScores(newScores);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setStep('calculating');
      // Find the highest score
      const maxScore = Math.max(...Object.values(newScores));
      const resultType = Object.keys(newScores).find(key => newScores[key] === maxScore);

      // Simulate calculation delay for effect
      setTimeout(() => {
        setFinalResult(resultType);
        setStep('result');
      }, 1500);
    }
  };

  const restartQuiz = () => {
    setStep('welcome');
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden min-h-[600px] flex flex-col">

        {/* Header */}
        <div className="bg-slate-900 p-4 text-center">
          <h1 className="text-white text-lg font-bold flex items-center justify-center gap-2">
            <Briefcase className="w-5 h-5" />
            證券業務王牌基因檢測
          </h1>
          <p className="text-slate-400 text-xs mt-1">找出你的銷售原廠設定</p>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 flex flex-col">

          {/* 1. Welcome Screen */}
          {step === 'welcome' && (
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
              <div className="bg-blue-100 p-4 rounded-full">
                <TrendingUp className="w-16 h-16 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">你是哪種證券業務？</h2>
                <p className="text-slate-600 leading-relaxed">
                  面對股市波動、推銷FCN、或是經營高資產客戶，每個人的風格都不同。<br /><br />
                  花 3 分鐘完成測驗，立即獲得專屬的銷售風格分析與成長建議。
                </p>
              </div>
              <button
                onClick={handleStart}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
              >
                開始測驗 <ChevronRight />
              </button>
            </div>
          )}

          {/* 2. Quiz Screen */}
          {step === 'quiz' && (
            <div className="flex-1 flex flex-col">
              {/* Progress Bar */}
              <div className="w-full bg-slate-200 rounded-full h-2 mb-6">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                ></div>
              </div>

              {/* Question */}
              <div className="mb-6">
                <span className="text-blue-600 text-sm font-bold tracking-wider">
                  QUESTION {currentQuestionIndex + 1} / {questions.length}
                </span>
                <h3 className="text-xl font-bold mt-2 text-slate-900">
                  {questions[currentQuestionIndex].question}
                </h3>
              </div>

              {/* Options */}
              <div className="space-y-3 mt-auto">
                {questions[currentQuestionIndex].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option.type)}
                    className="w-full text-left p-4 border-2 border-slate-100 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all active:scale-98 text-slate-700 font-medium text-sm leading-relaxed"
                  >
                    {option.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 3. Calculating Screen */}
          {step === 'calculating' && (
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
              <RefreshCw className="w-12 h-12 text-blue-600 animate-spin" />
              <p className="text-lg font-medium text-slate-600">正在分析您的銷售基因...</p>
            </div>
          )}

          {/* 4. Result Screen */}
          {step === 'result' && finalResult && (
            <div className="flex-1 flex flex-col overflow-y-auto animate-fade-in">
              {/* Result Header */}
              <div className={`p-6 rounded-2xl mb-6 text-center border-2 ${resultsData[finalResult].color.replace('bg-', 'bg-opacity-20 ')}`}>

                {/* Animal Display */}
                <div className="flex flex-col items-center justify-center mb-4">
                  <div className="w-24 h-24 bg-white rounded-full shadow-md flex items-center justify-center text-6xl mb-2 ring-4 ring-white ring-opacity-50">
                    {resultsData[finalResult].animal}
                  </div>
                  <div className="inline-block px-3 py-1 bg-white bg-opacity-60 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700">
                    {resultsData[finalResult].animalName}
                  </div>
                </div>

                <h2 className="text-2xl font-bold mb-1">{resultsData[finalResult].title}</h2>
                <div className="text-sm font-mono opacity-75 mb-4">TYPE: {finalResult}</div>
                <p className="text-sm opacity-90 leading-relaxed">
                  {resultsData[finalResult].desc}
                </p>
              </div>

              {/* Detailed Breakdown */}
              <div className="space-y-6">

                {/* Strengths & Weaknesses */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                    <h4 className="text-xs font-bold text-green-700 uppercase mb-2 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> 優勢
                    </h4>
                    <ul className="text-xs text-green-900 space-y-1">
                      {resultsData[finalResult].strengths.map((s, i) => <li key={i}>• {s}</li>)}
                    </ul>
                  </div>
                  <div className="bg-red-50 p-3 rounded-lg border border-red-100">
                    <h4 className="text-xs font-bold text-red-700 uppercase mb-2 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> 弱點
                    </h4>
                    <ul className="text-xs text-red-900 space-y-1">
                      {resultsData[finalResult].weaknesses.map((w, i) => <li key={i}>• {w}</li>)}
                    </ul>
                  </div>
                </div>

                {/* Sales Strategy (Public) */}
                <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                  <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                    <Target className="w-4 h-4 text-blue-600" />
                    適合您的主打商品
                  </h3>
                  <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
                    {resultsData[finalResult].products}
                  </p>
                </div>

                {/* Personal Advice (Replaced Manager Note) */}
                <div className="bg-slate-800 text-slate-200 p-4 rounded-xl shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Briefcase className="w-24 h-24" />
                  </div>
                  <h3 className="font-bold text-white mb-2 flex items-center gap-2 text-sm border-b border-slate-600 pb-2">
                    <Lightbulb className="w-4 h-4 text-yellow-400" />
                    個人成長與改進策略
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300 whitespace-pre-line">
                    {resultsData[finalResult].advice}
                  </p>
                </div>

                <button
                  onClick={restartQuiz}
                  className="w-full bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-3 rounded-xl transition-colors mt-4 text-sm"
                >
                  重新測驗 / 下一位同事
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}