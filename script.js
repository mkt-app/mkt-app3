// File: script.js
class EbifuryuApp {
    constructor() {
        this.userName = localStorage.getItem('ebifuryu_username') || "ユーザー";
        this.historyLog = [];
        this.init();
    }

    init() {
        // 日付の設定
        const dateOptions = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' };
        const todayStr = new Date().toLocaleDateString('ja-JP', dateOptions);
        document.getElementById('start-date').innerText = todayStr;

        // 設定画面の初期値
        document.getElementById('username').value = this.userName;
        
        // チャットの初期化
        this.initChat();
    }

    // 画面切り替え
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(`screen-${screenId}`).classList.add('active');

        // チャット画面表示時は一番下までスクロール
        if (screenId === 'chat') {
            this.scrollToBottom();
        }

        // 履歴管理（戻るボタン用）簡易実装
        if (screenId !== 'start' && screenId !== 'home') {
            this.lastScreen = screenId;
        }
    }

    goBack() {
        this.showScreen('chat'); // 基本的にチャットに戻る設計
    }

    // チャット関連
    initChat() {
        this.addMsg(`${this.userName}、今日もよろしくね〜。何を話すふりゅ？`, 'ai');
        this.setChoices([
            { text: "計画の相談をしたい", action: () => this.handleChoice("計画の相談をしたい", "plan") },
            { text: "アイデアやタスクを登録したい", action: () => this.handleChoice("アイデアやタスクを登録したい", "register") },
            { text: "やる気が出ない…", action: () => this.handleChoice("やる気が出ない…", "motivation") }
        ]);
    }

    addMsg(text, sender) {
        const history = document.getElementById('chat-history');
        const msgDiv = document.createElement('div');
        msgDiv.className = `msg ${sender}`;
        msgDiv.innerText = text;
        history.appendChild(msgDiv);
        this.scrollToBottom();
    }

    setChoices(choices) {
        const container = document.getElementById('chat-choices');
        container.innerHTML = '';
        choices.forEach(choice => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.innerText = choice.text;
            btn.onclick = choice.action;
            container.appendChild(btn);
        });
    }

    handleChoice(userText, type) {
        this.addMsg(userText, 'user');
        
        setTimeout(() => {
            if (type === 'plan') {
                this.addMsg("今のプロジェクトの作業を小さく分解するふりゅ？それとも締切の調整をするふりゅ？", 'ai');
                this.setChoices([
                    { text: "作業を分解して！", action: () => this.handleChoice("作業を分解して！", "breakdown") },
                    { text: "締切を確認したい", action: () => this.handleChoice("締切を確認したい", "deadline") },
                    { text: "最初に戻る", action: () => this.resetChatChoices() }
                ]);
            } else if (type === 'register') {
                this.addMsg("アイデアとプロジェクト、どっちを登録するふりゅ？", 'ai');
                this.setChoices([
                    { text: "アイデア", action: () => { this.showScreen('idea'); this.resetChatChoices(); } },
                    { text: "プロジェクト", action: () => { this.showScreen('project'); this.resetChatChoices(); } },
                    { text: "予定", action: () => { this.showScreen('calendar'); this.resetChatChoices(); } }
                ]);
            } else if (type === 'motivation') {
                this.addMsg("えらい！アプリを開いただけで今日の目標の半分は達成ふりゅ！無理せず、まずは1分だけ机に座ってみるふりゅ？", 'ai');
                this.setChoices([
                    { text: "やってみる", action: () => this.handleChoice("やってみる", "try") },
                    { text: "今日は休む", action: () => this.handleChoice("今日は休む", "rest") }
                ]);
            } else if (type === 'breakdown') {
                this.addMsg("作業を小さくするふりゅ！例えば「イラスト完成」なら「資料集め」「ラフ１」「ラフ２」みたいに分けるふりゅ。詳しい内容は上の「詳しく相談」からAIに聞いてみるふりゅ！", 'ai');
                this.resetChatChoices();
            } else {
                this.addMsg("わかったふりゅ！いつでも相談に乗るふりゅ〜", 'ai');
                this.resetChatChoices();
            }
        }, 600);
    }

    resetChatChoices() {
        this.setChoices([
            { text: "計画の相談をしたい", action: () => this.handleChoice("計画の相談をしたい", "plan") },
            { text: "アイデアやタスクを登録したい", action: () => this.handleChoice("アイデアやタスクを登録したい", "register") },
            { text: "やる気が出ない…", action: () => this.handleChoice("やる気が出ない…", "motivation") }
        ]);
    }

    scrollToBottom() {
        const history = document.getElementById('chat-history');
        history.scrollTop = history.scrollHeight;
    }

    // 詳しく相談（AI APIへのコピー用テキスト生成）
    copyConsultText() {
        const template = `【アシスタントAIへの相談】\n現在の進捗：[プロジェクト名]の[工程]で悩んでいます。\n相談内容：作業の細分化とスケジュールの提案をお願いします。\n#えびふりゅうマネージャー`;
        
        navigator.clipboard.writeText(template).then(() => {
            this.addMsg("ふりゅ！クリップボードに相談用の文章をコピーしたふりゅ。これをAIのサイトにペーストして尋ねにいこ〜", "system");
        }).catch(err => {
            this.addMsg("コピーに失敗しちゃったみたいふりゅ…ごめんね。", "system");
        });
    }

    // 設定保存
    saveSettings() {
        const nameInput = document.getElementById('username').value;
        if(nameInput.trim() !== "") {
            this.userName = nameInput;
            localStorage.setItem('ebifuryu_username', this.userName);
            alert("設定を保存したふりゅ！");
        }
    }
}

// アプリケーション起動
const app = new EbifuryuApp();