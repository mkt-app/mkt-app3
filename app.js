const pages = [
 {id:"home",name:"ホーム",icon:"⌂",title:"おかえりなさい！"},
 {id:"chat",name:"おしゃべり",icon:"☁",title:"えびふりゅうと相談"},
 {id:"ideas",name:"アイデア箱",icon:"✧",title:"アイデア箱"},
 {id:"projects",name:"プロジェクト",icon:"▣",title:"プロジェクト"},
 {id:"calendar",name:"カレンダー",icon:"▦",title:"カレンダー"},
 {id:"todos",name:"ToDo",icon:"✓",title:"やることリスト"},
 {id:"album",name:"完成アルバム",icon:"▧",title:"完成アルバム"},
 {id:"settings",name:"設定",icon:"⚙",title:"設定"}
];
const nav=document.querySelector("#nav"), screen=document.querySelector("#screen"), title=document.querySelector("#page-title");
const dateText=new Intl.DateTimeFormat("ja-JP",{dateStyle:"long",weekday:"short"}).format(new Date());
document.querySelector("#today").textContent=dateText;
document.querySelector("#intro-date").textContent=dateText;
document.querySelector("#start-button").addEventListener("click",()=>{
 document.querySelector("#intro-screen").hidden=true;
 document.querySelector("#app-content").hidden=false;
 go("home");
});
function go(id){const p=pages.find(x=>x.id===id)||pages[0];title.textContent=p.title;nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.id===id));render(id)}
pages.forEach(p=>{const b=document.createElement("button");b.dataset.id=p.id;b.innerHTML=`<span class="ico">${p.icon}</span>${p.name}`;b.onclick=()=>go(p.id);nav.append(b)});
const panel=(heading,body)=>`<section class="panel"><h3 class="section-title">${heading}</h3>${body}</section>`;
const empty=(msg)=>`<div class="empty">${msg}</div>`;
function render(id){
 const views={
 home:`
 <section class="welcome"><div><span class="tag">TODAY'S CREATIVE BASE</span><h2>今日も、できるところから。</h2><p>おかえりなさい！<br>今日はどんな創作を進めよう？ まずは小さな一歩で大丈夫だよ〜。</p><button class="btn" onclick="go('chat')">えびふりゅうに相談する</button></div><img class="mascot" src="assets/ebifuryu-original.jpeg" alt="えびふりゅう"></section>
 <div class="grid2">${panel("今日の予定",empty("予定はまだ登録されていないよ。"))}${panel("今日のToDo",empty("今日やることは、ここに並ぶよ。"))}</div>
 ${panel("進行中のプロジェクト",empty("プロジェクトを登録すると、ここで進み具合を確認できるよ。"))}
 <div class="grid3"><div class="tile"><span class="emoji">🌱</span><strong>小さく始めよう</strong><p>作業を細かく分けて、無理なく進める。</p></div><div class="tile"><span class="emoji">💡</span><strong>思いつきを保存</strong><p>ひらめきはアイデア箱に避難させよう。</p></div><div class="tile"><span class="emoji">🏆</span><strong>完成を残そう</strong><p>できた作品はアルバムに記録。</p></div></div>`,
 chat:`${panel("チャット",`<div class="chatbox" id="chatlog"><div class="bubble">おかえりなさい〜！ 相談したいことや、頭の中のごちゃごちゃをそのまま話してね。</div></div><form class="chatrow" id="chatform"><input class="field" id="chatinput" placeholder="相談したいことを書く…" autocomplete="off"><button class="btn" style="margin:0">送信</button></form><p class="muted">※この画面は現在デザイン確認用。AIとの自動会話機能はまだ接続されていないよ。</p>`)}`,
 ideas:`${panel("ひらめきを書き留める",`<label class="label">アイデア</label><textarea class="field" rows="4" placeholder="思いついたことを自由に書いてね"></textarea><label class="label">カテゴリー</label><select class="field"><option>未定</option><option>音楽</option><option>イラスト</option><option>小説</option><option>演技</option><option>告知</option><option>アプリ</option><option>ゲーム実況</option></select><button class="btn" onclick="alert('保存機能はデータベース接続後に有効になるよ')">アイデアを保存</button>`) }${panel("保存したアイデア",empty("保存したアイデアがここに表示されるよ。"))}`,
 projects:`${panel("プロジェクトを登録",`<label class="label">プロジェクト名</label><input class="field" placeholder="例：オリジナル曲を完成させる"><label class="label">カテゴリー</label><select class="field"><option>音楽</option><option>イラスト</option><option>小説</option><option>演技</option><option>告知</option><option>アプリ</option><option>ゲーム実況</option></select><label class="label">メモ（任意）</label><textarea class="field" rows="3" placeholder="目的や完成イメージなど"></textarea><button class="btn" onclick="alert('登録機能はデータベース接続後に有効になるよ')">プロジェクトを登録</button>`) }${panel("進行中",empty("まだプロジェクトは登録されていないよ。"))}`,
 calendar:`${panel("予定の見通し",`<p class="muted">学校・締切・ライブ・スタジオ・作業予定などをまとめる場所。</p><div class="grid2"><div class="tile"><strong>月表示</strong><p>月全体の予定を見渡す</p></div><div class="tile"><strong>週・日表示</strong><p>日ごとの予定を確認する</p></div></div>`) }${panel("カレンダー",empty("カレンダー機能は次の実装段階で追加するよ。"))}`,
 todos:`${panel("ToDoの見通し",`<div class="grid3"><div class="tile"><strong>今日</strong><p>今日取り組むこと</p></div><div class="tile"><strong>今週</strong><p>今週進めたいこと</p></div><div class="tile"><strong>すべて</strong><p>全プロジェクトのToDo</p></div></div>`) }${panel("タスク一覧",empty("タスクを登録すると、ここで優先順位や進捗を管理できるよ。"))}`,
 album:`${panel("完成した作品",`<p class="muted">完成したプロジェクトを、画像・動画・音声・文章と一緒に残していこう。</p>`) }${panel("アルバム",empty("完成した作品はまだありません。最初の完成が楽しみだね。"))}`,
 settings:`${panel("基本設定",`<label class="label">表示する名前</label><input class="field" placeholder="アプリ内で呼ばれたい名前"><label class="label">部屋名</label><input class="field" placeholder="ログインに使う部屋名"><p class="muted">部屋名・パスワードによるアカウント機能は、認証の安全設計を確認してから接続するよ。</p>`) }${panel("管理項目",`<div class="task">カテゴリー設定 <span class="tag">準備中</span></div><div class="task">ワークフローテンプレート <span class="tag">準備中</span></div><div class="task">学校カレンダー <span class="tag">準備中</span></div><div class="task">通知設定 <span class="tag">準備中</span></div><div class="task">データのバックアップ・書き出し <span class="tag">準備中</span></div>`) }`
 };
 screen.innerHTML=views[id]||views.home;
 screen.querySelectorAll(".mascot").forEach(img=>{img.title="えびふりゅうとお話";img.addEventListener("click",()=>go("chat"))});
 nav.querySelectorAll(".brand img").forEach(img=>{img.title="えびふりゅうとお話";img.addEventListener("click",()=>go("chat"))});
 const form=document.querySelector("#chatform");if(form)form.onsubmit=e=>{e.preventDefault();const input=document.querySelector("#chatinput");if(!input.value.trim())return;const b=document.createElement("div");b.className="bubble me";b.textContent=input.value;document.querySelector("#chatlog").append(b);input.value="";};
}
go("home");

// サイドバーのえびふりゅうを押すとチャットへ移動
document.querySelector(".brand img").addEventListener("click",()=>go("chat"));
