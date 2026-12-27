"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));

app.use(express.urlencoded({ extended: true }));


let swallows = [
    {id: 1,name: "山野太一",number: "26",position: "ピッチャー",profile: "今季のヤクルトで一番希望の持てた選手。石川雅規以来11年振りとなる左腕の二桁勝利を達成。武器はスライダーで今季三冠王を取った佐藤輝明選手が変化球ランキングで一位につけるほどのキレと変化量を持つ。神宮でこの成績を残せる選手はなかなか出てこないと思うので来季もこれ以上の成績を期待したい。",image :"yamano.jpg"},
    {id: 2,name: "古賀優大",number: "2",position: "キャッチャー",profile: "ヤクルトの正捕手にして選手会長。かなりの強肩で盗塁阻止率が5割の年もある。またバッティングも良く、長打は少ないが打率は高い。打球速度はNPBの中でもかなり速い方なのだが角度がつかないので、そこさえ改善できれば二桁HRも夢じゃない。ヤクルトにしては怪我が少ない稀有な選手なので来季もチームを引っ張って欲しい。",image :"koga.jpg"},
    {id: 3,name: "オスナ",number: "13",position: "ファースト",profile: "いろいろな事故が重なり出場試合数を大きく減らした。その事故の影響によりフォームの変更を余儀なくされたため、打率・HRともに来日後最低の数字となった。シーズン終盤ではフォームが固まってきたのか9月のOPSは例年通りぐらいになっているので、契約最終年となる来季はキャリアハイを残してほしい。",image :"osuna.jpg"},
    {id: 4,name: "内山壮真",number: "3",position: "セカンド",profile: "才能あふれる若手。捕手としてプロ入りしたが、昨シーズンは外野、今季は戦場を内野に移し、セカンドで88試合出場した。バッティングが良く、主に外野で出場した昨シーズンは、規定到達・OPS.712を記録した。今季は慣れないポジションといいうこともあり好守に精細を欠いたが、打席の内容自体はよく、守備も不安定ながら範囲はあるので来季の活躍に期待したい。",image :"uchiyama.jpeg"},
    {id: 5,name: "武岡龍世",number: "60",position: "サード",profile: "三塁に加え二遊間も守れるユーティリティプレイヤー。守備・走塁が武器の選手だがシーズン前半はバッティングでも輝きを見せた。元々パンチ力のある打撃や格上相手に強いなど面白い特性のあるサブ選手という感じだったが、シーズン前半の打撃ができればまだ固定されていないサードのスタメンになれる。今のスワローズのウィークポイントであるサードを埋めて欲しい。",image :"takeoka.jpeg"},
    {id: 6,name: "長岡秀樹",number: "7",position: "ショート",profile: "最多安打・ゴールデングラブ獲得経験のある攻守に秀でている選手。最近は膝の怪我の影響や疲労で守備範囲はかなり狭まっているが、ハンドリングは華麗で肩も強い。25歳ながらベテランの貫禄があり、ヤクルトの精神的支柱になっている。ショートの特性上仕方ないがフル出場するとパフォーマンスが落ちてくるので、1年戦える体力があれば最多安打・ゴールデングラブの同時受賞も夢じゃないだろう。",image :"nagaoka.jpg"},
    {id: 7,name: "ドミンゴ・サンタナ",number: "25",position: "レフト",profile: "打撃最強外国人。昨シーズンは怪我によりシーズンの半分を欠場していたが今年はほぼフルで1軍にいた。リハビリ明けなため調子は良くなさそうだったが、HR 17本・OPS.815という好成績を残した。守備は壊滅的だが来年からはDHが導入されるためその打棒をフルブ発揮してくれるだろう。オスナとともにヤクルトに残ってくれた偉人。",image :"santana.jpeg"},
    {id: 8,name: "岩田幸宏",number: "64",position: "センター",profile: "俺の推し選手。今季39盗塁で盗塁王を獲得したスピードスター。足がめちゃくちゃ早く、2024年では一塁到達速度があの周到右京良織早かった。その俊足を生かしたセンター守備は範囲がめちゃくちゃ広く、打球の判断も良い。ただ球際が弱かったり、落球のなどの大ポカをたまにやらかす。バッティングも長打こそないがバットに当てるのが上手く粘って四球を選んだり、俊足をいかした内野安打ができる。広角に打ち分けられるので選球眼ともう少しパワーがあればバッティング系のタイトルも狙える。来季は最高出塁率・盗塁王・ゴールデングラブをとってほしい。",image :"iwata.webp"},
    {id: 9,name: "増田珠",number: "63",position: "ライト",profile: "今季のヤクルトを代表する選手。オールスターにも出場し、最終的にリーグ２位の打率を残した。ソフトバンクから戦力外で移籍してきた苦労人で、明るいキャラや直向きな姿勢がこのような結果をもたらしたと思っている。年々成長を遂げているため来年は3割15本90打点ぐらいの成績をとってほしい。",image :"masuda.webp"},
    {id: 10,name: "山田哲人",number: "1",position: "ファースト",profile: "頼れる燕のキャプテン。今季は怪我でほぼ欠場でシーズン終盤までリハビリが続いた。出場試合数30ながら本塁打2、打率.268と近年下降気味の成績の中では希望の持てる成績となった。主戦場はセカンドからファーストとなり、体の負担も軽減されるため来季の復活に期待したい。",image :"ymada.jpeg"},
];

// ヤクルトスワローズ紹介システム

// Create画面
app.get("/swallows/create", (req, res) => {
  res.redirect("/public/swallows_new.html");
});

// Read 一覧表示
app.get("/swallows", (req, res) => {
  res.render("swallows", { data: swallows });
});

// Create 新規登録
app.post("/swallows", (req, res) => {
  const id = swallows.length + 1;

  swallows.push({
    id: id,
    name: req.body.name,
    number: req.body.number,
    position: req.body.position,
    profile: req.body.profile,
    image: req.body.image
  });

  res.render("swallows", { data: swallows });
});

// Update 編集画面
app.get("/swallows/edit/:number", (req, res) => {
  const number = req.params.number;
  const data = swallows[number];

  res.render("swallows_edit", {
    number: number,
    data: data
  });
});

// Update 更新処理
app.post("/swallows/update/:number", (req, res) => {
  const number = req.params.number;

  swallows[number].name = req.body.name;
  swallows[number].number = req.body.number;
  swallows[number].position = req.body.position;
  swallows[number].profile = req.body.profile;
  swallows[number].image = req.body.image;

  res.redirect("/swallows/" + number);
});

// Delete 削除
app.get("/swallows/delete/:number", (req, res) => {
  swallows.splice(req.params.number, 1);
  res.redirect("/swallows");
});

// Read 詳細表示
app.get("/swallows/:number", (req, res) => {
  const number = req.params.number;
  const detail = swallows[number];

  res.render("swallows_detail", {
    id: number,
    data: detail
  });
});


// CUTIE STREET メンバー紹介システム

let idols = [
  {
    id: 1,
    name: "古澤里紗",
    image: "hurusawa.jpeg",
    color: "黄色",
    birthday: "2000年11月8日",
    centerSong: "かわいいさがしてくれますか,ぷりきゅきゅ（韓国語版）,I Amai Me Mind（ユニット曲）",
    profile: "愛称はふーりー。明るくあざといキャラでキューストのオシャレ番長。最年長でありしっかりしてる一面もある。"
  },
  {
    id: 2,
    name: "佐野愛花",
    image: "sano.jpeg",
    color: "赤色",
    birthday: "2000年11月26日",
    centerSong: "キューにストップできません！,キュートなキューたい（韓国語版）,Crush on you（ユニット曲）",
    profile: "天真爛漫で常に笑顔。顔が小さすぎてスタイルがバグっている。ダンスが上手でかわいらしい顔立ちだがかっこいいのもできる。"
  },
  {
    id: 3,
    name: "板倉可奈",
    image: "itakura.jpeg",
    color: "ミントグリーン",
    birthday: "2001年11月11日",
    centerSong: "ラブトレ,Error404♡,Crush on you（ユニット曲）",
    profile: "俺の推しでダンスを始めるきっかけになった人。アイドルというよりアナウンサーのような美人な顔立ち。ダンスがめちゃくちゃ上手く、それだけで何回がバズっている。バチバチに決めてる時はめっちゃかっこいいが普段はかわいいのが沼。"
  },
  {
    id: 4,
    name: "増田彩乃",
    image: "masuda.jpeg",
    color: "青色",
    birthday: "2003年5月26日",
    centerSong: "ちきゅーめいくあっぷ計画,かわいいだけじやだめですか？（韓国語版）,Crush on you（ユニット曲）",
    profile: "顔面プリクラ。顔が整いすぎてる。歌もダンスも上手で欠点がない。きゅーすとのおふざけ担当。"
  },
  {
    id: 5,
    name: "川本笑瑠",
    image: "kawamoto.jpeg",
    color: "オレンジ色",
    birthday: "2002年4月22日",
    centerSong: "ひたむきシンデレラ,キュートなキューたい,I Amai Me Mind（ユニット曲）",
    profile: "川本と呼ぶとおこる。きゅーすと最低身長であり、明るくおしゃべり。自分の事を太陽だと思ってる。"
  },
  {
    id: 6,
    name: "梅田みゆ",
    image: "umeda.jpeg",
    color: "水色",
    birthday: "2004年9月13日",
    centerSong: "ゆめみるプリマドンナ,ご褒美しよっ！,I Amai Me Mind（ユニット曲）",
    profile: "しごできベイビー。キャラとしてはバブみのある感じだか、真面目な性格できちんとやる。お姉さん化計画進行中。"
  },
  {
    id: 7,
    name: "真鍋凪咲",
    image: "manabe.jpeg",
    color: "紫色",
    birthday: "2004年6月28日",
    centerSong: "ぷりきゅきゅ,PARTY TIME,Crush on you（ユニット曲）",
    profile: "愛称はなべちゃん。きゅーすと最高身長でかっこいい顔立ちのメロい人。ダンスも上手いが歌がめちゃくちゃ上手く、メロさの塊。"
  },
  {
    id: 8,
    name: "桜庭遥花",
    image: "sakuraba.jpeg",
    color: "ピンク色",
    birthday: "2006年1月29日",
    centerSong: "かわいいだけじゃだめですか？,ナイスだね,Crush on you（ユニット曲）",
    profile: "愛称はぱるたん。多分1番人気のある人。日プのオーディションで有名になりきゅーすとで花開いた。ふわふわで女の子らしさ全開のキャラで男女共に人気。"
  },
];

// Create画面
app.get("/idol/create", (req, res) => {
  res.redirect("/public/idol_new.html");
});

// Read 一覧表示
app.get("/idol", (req, res) => {
  res.render("idol", { data: idols });
});

// Create 新規登録
app.post("/idol", (req, res) => {
  const id = idols.length + 1;

  idols.push({
    id: id,
    name: req.body.name,
    image: req.body.image,
    color: req.body.color,
    birthday: req.body.birthday,
    centerSong: req.body.centerSong,
    profile: req.body.profile
  });

  res.render("idol", { data: idols });
});

// Update 編集画面
app.get("/idol/edit/:number", (req, res) => {
  const number = req.params.number;
  const data = idols[number];

  res.render("idol_edit", {
    number: number,
    data: data
  });
});

// Update 更新処理
app.post("/idol/update/:number", (req, res) => {
  const number = req.params.number;

  idols[number].name = req.body.name;
  idols[number].image = req.body.image;
  idols[number].color = req.body.color;
  idols[number].birthday = req.body.birthday;
  idols[number].centerSong = req.body.centerSong;
  idols[number].profile = req.body.profile;

  res.redirect("/idol/" + number);
});

// Delete 削除
app.get("/idol/delete/:number", (req, res) => {
  idols.splice(req.params.number, 1);
  res.redirect("/idol");
});

// Read 詳細表示
app.get("/idol/:number", (req, res) => {
  const number = req.params.number;
  const detail = idols[number];

  res.render("idol_detail", {
    id: number,
    data: detail
  });
});


//おぼんでごはん紹介システム
let menus = [
  { id: 1, name: "麦富士豚のすりおろし野菜ソース", category: "お肉の定食", price: 1580, description: " 揚げ時間が長いこと以外面倒じゃないのでどんどん頼んでほしい。" },
  { id: 2, name: "鶏の南蛮揚げ 味噌タルタル", category: "お肉の定食", price: 1480, description: "下揚げしてるときなら一分で揚がるし作るの楽な神メニュー。下揚げなしでもそんなに面倒じゃない。" },
  { id: 3, name: "国産豚肉雪国育ちの生姜焼き", category: "お肉の定食", price: 1530, description: "1回で多くて2.5回分しか焼けないので大量に来ると殺意沸く。" },
  { id: 4, name: "シビ辛厚揚げと南瓜のマーボー", category: "お肉の定食", price: 1480, description: "あんま出ない故にタレが冷蔵庫の奥にあるのでめんどくさい。地味に温めにも時間かかるのもマイナスポイント。" },
  { id: 5, name: "贅沢！黒毛和牛のすき焼き鍋", category: "お肉の定食", price: 1980, description: "シンプルに作業時間長すぎてコンロを占領する悪魔。" },
  { id: 6, name: "五穀ひじきと豆腐のハンバーグ野菜あん", category: "お肉の定食", price: 1350, description: "作るのが最も簡単と言ってもいい神メニュー。全員これ頼め。" },
  { id: 7, name: "ごろごろ根菜と鶏肉の黒酢ソース", category: "お肉の定食", price: 1480, description: "簡単に見せかけためんどいメニュー。揚げるのはすぐだが盛り付けに時間かかる。" },
  { id: 8, name: "めかじきのはちみつ生姜照り焼きソース", category: "お魚の定食", price: 1620, description: "タレあっためたり盛り付けちょいダルだったりで忙しい時は来ないで欲しいメニュー。" },
  { id: 9, name: "びんちょうまぐろのレアカツ おろしぽん酢", category: "お魚の定食", price: 1620, description: "切るのに慣れればいちばん簡単ですぐ提供できる神メニュー。あとガチで美味い。" },
  { id: 10, name: "ホッケの明太マヨ焼き", category: "お魚の定食", price: 1430, description: "明太マヨを載せるのお盛り付けがめんどいし焼くのに時間かかる上に下焼きほぼ必須。下焼きない時に頼むやつはカスや。" },
  { id: 11, name: "カラスガレイの醤油こうじバター焼き", category: "お魚の定食", price: 1580, description: "焼くのに8分かかる時間浪費野郎。" },
  { id: 12, name: "赤魚の唐揚げ 湯葉あんかけ", category: "お魚の定食", price: 1380, description: "割と簡単。野菜揚げるの忘れがち。" },
  { id: 13, name: "とろサバの唐揚げ 油淋鶏ソース", category: "お魚の定食", price: 1350, description: "簡単で作りやすい。盛り付けのミスもほぼ起こらないのもgood。" },
  { id: 14, name: "サーモンの生姜醤油ソース", category: "熱々！鉄板メニュー", price: 1650, description: "5分焼いて器変えて3分焼くという忙しい時ほどめんどくさいメニュー。こいつが1番作るの忘れやすい。逆に暇な時は1番楽かも。" },
  { id: 15, name: "三元豚かつのみぞれ煮", category: "熱々！鉄板メニュー", price: 1580, description: "常にだるい。あげるのにも時間かかるしタレあっためるのも盛り付けもめんどくさい。" },
  { id: 16, name: "牛肉のスタミナプルコギ風炒め", category: "熱々！鉄板メニュー", price: 1580, description: "俺が出勤してる時だけ異様に出る。鉄板使ったりするのでちょいめんどい。" },
  { id: 17, name: "贅沢！海の幸丼", category: "おぼんdeどんぶり", price: 1530, description: "まかなきでぎり食べれる範囲の値段にしては豪華でコスパがいい。" },
  { id: 18, name: "サーモンといくらのアボカド丼", category: "おぼんdeどんぶり", price: 1380, description: "アボカドの調子次第でめんどさが変わる。" },
  { id: 19, name: "国産牛肩ロースの焼肉丼 とろろ添え", category: "おぼんdeどんぶり", price: 1650, description: "たまにしか出ないが米用意したりするのがめんどうで出て欲しくない。" },
  { id: 20, name: "鶏の南蛮揚げ＋銀鮭の塩麹焼き定食", category: "コンボ定食", price: 1730, description: "2種類用意する時点でめんどくさい。さらに魚を焼くのがめんどい。" },
  { id: 21, name: "国産豚の生姜焼き＋とろサバの唐揚げ油淋鶏ソース定食", category: "コンボ定食", price: 1730, description: "こいつのせいで無限に生姜焼きを焼く羽目になる。2種類用意する時点で面倒くさい。" },
  { id: 22, name: "黒毛和牛のすき焼き鍋うどん", category: "おぼんdeうどん", price: 1780, description: "シンプルに作業時間長すぎてコンロを占領する悪魔。ただのすき焼き鍋より長いため困る。" },
  { id: 23, name: "ごぼうのかき揚げうどん", category: "おぼんdeうどん", price: 1480, description: "かき揚げさえあればうどん出すだけなので楽。" },
  { id: 24, name: "釜揚げしらすの明太うどん", category: "おぼんdeうどん", price: 1430, description: "用意する物が多くてめんどい。" },
  { id: 25, name: "牛肉と茄子のつけうどん", category: "おぼんdeうどん", price: 1430, description: "用意する物が多くてめんどい。" },
  { id: 26, name: "ねばとろつけうどん", category: "おぼんdeうどん", price: 1350, description: "出てるところを見たことがない。作り方を知らないため何も言えない。" },
  { id: 27, name: "おぼんdeおこさまランチ", category: "おぼんdeおこさまセット", price: 890, description: "ハンバーグやからポテを用意しなきゃ行けなくて手間がかかる。" },
  { id: 28, name: "おこさまうどんセット", category: "おぼんdeおこさまセット", price: 820, description: "うどんやからポテを用意しなきゃ行けなくて手間がかかる。" },
  { id: 29, name: "おこさまパンケーキセット", category: "おぼんdeおこさまセット", price: 780, description: "パンケーキやからポテを用意しなきゃ行けなくて手間がかかる。" },
  { id: 30, name: "フライドポテト", category: "おぼんdeおこさまセット", price: 350, description: "揚げるだけなので楽。 " },
  { id: 31, name: "おこさまうどん（単品）※うどんのみ", category: "おぼんdeおこさまセット", price: 460, description: "うどんだけなので楽。" },
  { id: 32, name: "しっとりバスクチーズケーキ", category: "おぼんnoケーキ", price: 780, description: "デザートの中じゃマシな方だけどめんどい。" },
  { id: 33, name: "ミルクアイス on the アップルパイ", category: "おぼんnoケーキ", price: 860, description: "焼かなきゃいけないため手間と時間がかかる。" },
  { id: 34, name: "濃厚抹茶チョコレートテリーヌ", category: "おぼんnoケーキ", price: 780, description: "用意するものが多くめんどくさい。" },
  { id: 35, name: "長崎カステラ いちごソース", category: "おぼんnoケーキ", price: 580, description: "デザートじゃ一番楽だけどデザートの時点でめんどい。" },
  { id: 36, name: "ハーフ2種盛り しっとりバスクチーズケーキ＆濃厚抹茶チョコレートテリーヌ", category: "おぼんnoケーキ", price: 880, description: "用意するものが多すぎるし盛り付けムズい。誰も頼むな。" },
  { id: 37, name: "抹茶わらびもちクリームあんみつ", category: "あんみつと和素材の自家製アイス", price: 580, description: "盛り付けもむずくないので楽。" },
  { id: 38, name: "お芋クリームあんみつ", category: "あんみつと和素材の自家製アイス", price: 580, description: "盛り付けが若干めんどい" },
  { id: 39, name: "北海道牧場のミルクアイス", category: "あんみつと和素材の自家製アイス", price: 380, description: "お皿に載せるだけ。楽。" },
  { id: 40, name: "濃い抹茶アイス", category: "あんみつと和素材の自家製アイス", price: 380, description: "お皿に載せるだけ。楽。" },
  { id: 41, name: "いちごミルクアイス", category: "あんみつと和素材の自家製アイス", price: 380, description: "お皿に載せるだけ。楽。" },
  { id: 42, name: "ブレンドコーヒー", category: "ドリンク", price: 400, description: "注ぐのみ。" },
  { id: 43, name: "アイスコーヒー", category: "ドリンク", price: 400, description: "注ぐのみ。" },
  { id: 44, name: "カフェ・ラテ（ホット・アイス）", category: "ドリンク", price: 450, description: "注ぐのみ。" },
  { id: 45, name: "カフェ・カプチーノ（ホット）", category: "ドリンク", price: 450, description: "注ぐのみ。" },
  { id: 46, name: "カフェ・モカ（ホット・アイス）", category: "ドリンク", price: 450, description: "注ぐのみ。" },
  { id: 47, name: "紅茶（レモン・ミルク）", category: "ドリンク", price: 350, description: "注ぐのみ。" }
];

let categories = [
  { key: "meat", name: "お肉の定食" },
  { key: "fish", name: "お魚の定食" },
  { key: "teppan", name: "熱々！鉄板メニュー" },
  { key: "donburi", name: "おぼんdeどんぶり" },
  { key: "combo", name: "コンボ定食" },
  { key: "udon", name: "おぼんdeうどん" },
  { key: "kids", name: "おぼんdeおこさまセット" },
  { key: "cake", name: "おぼんnoケーキ" },
  { key: "sweets", name: "あんみつと和素材の自家製アイス" },
  { key: "drink", name: "ドリンク" }
];

// カテゴリー一覧
app.get("/menu", (req, res) => {
  res.render("menu", { data: categories });
});

// 新規登録画面
app.get("/menu/create", (req, res) => {
  res.redirect("/public/menu_new.html");
});

// カテゴリー別の商品一覧
app.get("/menu/category/:category", (req, res) => {
  const category = categories.find(row => row.key == req.params.category);
  if (!category) return res.status(404).send("カテゴリーが見つかりません");
  let rows = [];
  for (let i = 0; i < menus.length; i++) {
    if (menus[i].category == category.name) {
      rows.push({ number: i, item: menus[i] });
    }
  }
  res.render("menu_category", { category: category.name, data: rows });
});

// 新規登録
app.post("/menu", (req, res) => {
  const id = menus.length + 1;
  menus.push({
    id: id,
    name: req.body.name,
    category: req.body.category,
    price: Number(req.body.price),
    description: req.body.description
  });
  res.redirect("/menu");
});

// 編集画面
app.get("/menu/edit/:number", (req, res) => {
  const number = req.params.number;
  res.render("menu_edit", { number: number, data: menus[number] });
});

// 更新処理
app.post("/menu/update/:number", (req, res) => {
  const number = req.params.number;
  menus[number].name = req.body.name;
  menus[number].category = req.body.category;
  menus[number].price = Number(req.body.price);
  menus[number].description = req.body.description;
  res.redirect("/menu/" + number);
});

// 削除処理
app.get("/menu/delete/:number", (req, res) => {
  menus.splice(req.params.number, 1);
  res.redirect("/menu");
});

// 商品詳細
app.get("/menu/:number", (req, res) => {
  const number = req.params.number;
  res.render("menu_detail", { id: number, data: menus[number] });
});











let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});



app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number,data: detail} );
});




app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.render('db1', { data: station });
});


app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db2', { data: station });
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));

