/* ==========================================================================
   GENMU GAMES Official Website Script
   --------------------------------------------------------------------------
   【今後の更新方法】
   1. Steam / Discord / itch.io / PressKit のURLが決まったら、
      下の SITE_CONFIG の "" の中にURLを入れるだけで自動でボタンが有効化されます。
   2. BGM試聴動画を追加する時は、BGM_TRACKS 配列にオブジェクトを1つ足すだけです。
   3. 第2作・第3作を追加する時は、WORKS 配列にオブジェクトを1つ足すだけです。
   ========================================================================== */

const SITE_CONFIG = {
  email: "genmugames.official@gmail.com",
  links: {
    x: "https://x.com/Genmu_Games",
    youtube: "https://www.youtube.com/@Genmu_Games",
    trailer: "#media",
    // ▼ 開設が完了したらここにURLを入力してください（空欄 "" の間は自動で「準備中」表示になります）
    steam: "",
    itch: "https://genmugames.itch.io/pale-vow-v060-playtest",
    discord: "",
    presskit: ""
  }
};

// 公開済みBGM試聴動画リスト（Track #03以降もここに追加するだけで自動反映されます）
const BGM_TRACKS = [
  {
    num: "TRACK #01",
    title: {
      ja: "黄昏の尖塔の下で",
      en: "Beneath a Twilight Spire",
      ko: "황혼의 첨탑 아래에서 (Beneath a Twilight Spire)"
    },
    scene: {
      ja: "タイトル画面 BGM",
      en: "Title Screen Theme",
      ko: "타이틀 화면 BGM"
    },
    url: "https://youtu.be/WBESrcsmMTo"
  },
  {
    num: "TRACK #02",
    title: {
      ja: "蒼白の誓約 〜序章〜",
      en: "The Pale Vow",
      ko: "창백한 서약 ~서장~ (The Pale Vow)"
    },
    scene: {
      ja: "オープニング（プロローグ）BGM",
      en: "Opening / Prologue Theme",
      ko: "오프닝 (프롤로그) BGM"
    },
    url: "https://youtu.be/qhQiaz6Lz6Q"
  },
  {
    num: "TRACK #03",
    title: {
      ja: "夜明けの聖域",
      en: "The Sanctuary at Dawn",
      ko: "새벽의 성역 (The Sanctuary at Dawn)"
    },
    scene: {
      ja: "拠点『希望の街』BGM",
      en: "Town of Hope Theme",
      ko: "거점 '희망의 마을' BGM"
    },
    url: "https://youtu.be/PodabkL-lwk"
  }
];

// 作品一覧データ（第2作以降もここに追加するだけで一覧に反映されます）
const WORKS = [
  {
    id: "pale-vow",
    image: "assets/palevow-kv.jpg",
    status: {
      ja: "無料プレイテスト公開中 / 1st Title",
      en: "Free Playtest Live / 1st Title",
      ko: "무료 플레이테스트 공개 중 / 1st Title"
    },
    title: {
      ja: "蒼白の誓約 〜ただ一つの願い〜",
      en: "Pale Vow: The One Wish",
      ko: "창백한 서약 ~단 하나의 소원~"
    },
    desc: {
      ja: "オート攻撃×回避アクション、スキル＆サポートルーン編成、パッシブ星座盤で挑むダークファンタジー・アクションローグライク × ハクスラ。",
      en: "A dark fantasy action roguelike & hack-and-slash featuring auto-attack with dodge action, skill & support rune builds, and a passive constellation board.",
      ko: "오토 공격×회피 액션, 스킬 및 서포트 룬 편성, 패시브 별자리판으로 도전하는 다크 판타지 액션 로그라이크 × 핵 앤 슬래시."
    },
    link: "#featured"
  },
  {
    id: "next-project",
    image: "",
    status: {
      ja: "企画構想中 / Future Title",
      en: "Concept / Future Title",
      ko: "기획 구상 중 / Future Title"
    },
    title: {
      ja: "Next Project（Coming Soon）",
      en: "Next Project (Coming Soon)",
      ko: "Next Project (Coming Soon)"
    },
    desc: {
      ja: "GENMU GAMES の新たな挑戦も今後こちらで順次公開予定です。最新情報は公式X・YouTubeにてお届けします。",
      en: "Future titles from GENMU GAMES will be announced here. Follow our official X and YouTube for updates.",
      ko: "GENMU GAMES의 새로운 작품도 추후 이곳에서 순차적으로 공개할 예정입니다. 최신 소식은 공식 X 및 YouTube에서 확인하세요."
    },
    link: ""
  }
];

// 3言語翻訳辞書（JP / EN / KR）
const I18N = {
  ja: {
    page_title: "GENMU GAMES（幻夢ゲームズ）| Official Website",
    nav_featured: "最新作",
    nav_media: "動画・BGM",
    nav_works: "作品一覧",
    nav_policy: "方針・ガイドライン",
    nav_contact: "リンク・連絡先",
    hero_eyebrow: "INDIE GAME STUDIO",
    hero_sub: "幻夢ゲームズ",
    hero_tagline: "幻想と手応えが交差する、記憶に残るインディーゲームを。",
    hero_cta_playtest: "▶ 無料プレイテスト版 (itch.io)",
    hero_cta_latest: "最新作を見る",
    featured_heading: "最新開発中タイトル",
    pv_status: "プレイテスト版 第2弾（v0.6.0）無料公開中",
    pv_label: "1ST TITLE",
    pv_title: "蒼白の誓約 〜ただ一つの願い〜",
    pv_subtitle: "Pale Vow: The One Wish",
    spec_genre_label: "ジャンル",
    pv_genre: "ダークファンタジー・アクションローグライク × ハクスラ",
    spec_platform_label: "プラットフォーム",
    pv_platform: "PC（Windows / Steam予定・ゲームパッド対応）",
    spec_lang_label: "対応言語",
    pv_languages: "日本語 / English / 한국어（リアルタイム切替対応）",
    spec_release_label: "リリース予定",
    pv_release: "未定（Windows 64bit 無料プレイテスト版を itch.io で公開中）",
    pv_desc: "滅びの大聖堂と深淵の迷宮を舞台に、たった一つの願いを胸に挑むクォータービュー・アクションローグライク。爽快なオート攻撃と緊張感のある回避アクション、スキルとサポートルーンの組み合わせ、パッシブ星座盤や装備ハクスラで自分だけのビルドを構築し、強大なボスへと立ち向かいます。",
    pv_feat_1: "直感的なオート攻撃 × ジャスト回避「見切り」（KB/マウス・ゲームパッド両対応）",
    pv_feat_2: "全4クラス × 専用＆共通 全56スキル × 32種サポートルーンによるビルド構築",
    pv_feat_3: "24星座パッシブ盤と厳選・霊珠クラフトが楽しいハクスラ装備システム",
    pv_feat_4: "高低差と5大ギミックを備えた立体ダンジョン＆全10曲の専用オリジナルBGM",
    pt_note_title: "無料プレイテスト版 第2弾（v0.6.0-playtest / Windows 64bit）について",
    pt_note_body: "全4クラス・全56スキル・32種ルーン・24星座フル開放で、初級『嘆きの地下墓所（B1F〜B5F）』＋中級『腐蝕の審判殿（B1F〜B10F）』の全15階層を遊べます。※ZIPをすべて展開して起動してください（Windows警告時は「詳細情報」→「実行」）。",
    media_heading: "実機トレーラー ＆ BGM試聴",
    media_lead: "『蒼白の誓約 〜ただ一つの願い〜』の実機ゲームプレイ映像とオリジナルサウンドトラック試聴動画をご覧いただけます。",
    trailer_badge: "OFFICIAL GAMEPLAY TRAILER",
    trailer_title: "実機ゲームプレイ初公開トレーラー（1分05秒）",
    trailer_desc: "専用＆共通 全56種スキル × 32種サポートルーン × 24星座盤によるビルド構築と、激昂ボス戦＆ジャスト回避「見切り」をすべて実機映像で収録しています。",
    trailer_btn_yt: "YouTubeで見る",
    trailer_btn_shorts: "縦動画 (Shorts)",
    ost_heading: "オリジナルBGM 試聴動画",
    ost_more_link: "YouTubeチャンネルで全曲を見る →",
    bgm_listen: "▶ 試聴",
    btn_trailer_open: "▶ 実機トレーラーを見る",
    works_heading: "作品一覧",
    works_lead: "GENMU GAMES が制作・展開するタイトルの一覧です。",
    policy_heading: "制作方針・ガイドライン",
    about_title: "GENMU GAMES について",
    about_body: "GENMU GAMES（幻夢ゲームズ）は、ダークファンタジーや幻想世界を軸に、奥深いゲームシステムと心に残る演出を追求するインディーゲーム制作ブランドです。商用リリースを前提とした品質基準と権利クリアランスを徹底し、日本語・英語・韓国語をはじめ世界のプレイヤーへ作品を届けます。",
    ai_title: "AI技術の利用開示について",
    ai_body: "当ブランドでは、企画設計・開発補助および一部アセット制作工程においてAIツールを補助的に活用する場合があります。すべての最終成果物は人間によるディレクション・編集・品質確認・権利配慮を経て制作しており、各作品におけるAI利用の範囲と詳細は、Steamストアページおよびゲーム内クレジット画面にて誠実に明記します。",
    stream_title: "動画配信・実況ガイドライン",
    stream_body: "GENMU GAMES の作品は、個人・法人を問わずプレイ動画・生配信・レビュー・攻略記事の投稿を歓迎しています（各プラットフォームの収益化機能の利用も可能です）。物語の核心に関わる場面では「ネタバレあり」等のご配慮をいただけますと幸いです。作品名やストアURLを概要欄へ記載いただけると大変励みになります。",
    contact_heading: "公式リンク・お問い合わせ",
    contact_lead: "開発進捗やテスト募集のお知らせは公式SNSで発信しています。取材・ビジネスのお問い合わせはメールよりご連絡ください。",
    contact_email_label: "お問い合わせメールアドレス",
    copy_btn: "コピー",
    copy_done: "メールアドレスをコピーしました。",
    back_to_top: "トップへ戻る ↑",
    btn_steam_open: "Steamストアページへ",
    btn_steam_soon: "Steam（準備中）",
    btn_itch_open: "▶ 無料プレイテスト版を遊ぶ (itch.io)",
    btn_itch_soon: "itch.io テスト版（準備中）",
    btn_discord_open: "公式Discordへ参加",
    btn_discord_soon: "公式Discord（準備中）",
    link_coming: "公開準備中",
    link_presskit_open: "プレスキット（素材一式）"
  },
  en: {
    page_title: "GENMU GAMES | Official Indie Game Studio Website",
    nav_featured: "Latest",
    nav_media: "Media",
    nav_works: "Works",
    nav_policy: "Policy",
    nav_contact: "Contact",
    hero_eyebrow: "INDIE GAME STUDIO",
    hero_sub: "GENMU GAMES",
    hero_tagline: "Crafting memorable indie games where atmospheric fantasy meets crisp gameplay.",
    hero_cta_playtest: "▶ Free Playtest (itch.io)",
    hero_cta_latest: "Explore Latest Title",
    featured_heading: "Featured Title",
    pv_status: "Free Playtest #2 (v0.6.0) Now Live",
    pv_label: "1ST TITLE",
    pv_title: "Pale Vow: The One Wish",
    pv_subtitle: "蒼白の誓約 〜ただ一つの願い〜",
    spec_genre_label: "Genre",
    pv_genre: "Dark Fantasy Action Roguelike × Hack & Slash",
    spec_platform_label: "Platform",
    pv_platform: "PC (Windows / Steam Planned / Full Controller Support)",
    spec_lang_label: "Languages",
    pv_languages: "English / Japanese / Korean (Real-time switching)",
    spec_release_label: "Release",
    pv_release: "TBA (Free Windows 64-bit Playtest now live on itch.io)",
    pv_desc: "A top-down dark fantasy action roguelike set across a fallen cathedral and abyssal labyrinths. Combine fluid auto-attacks and precision dodges with skill & support runes, a passive constellation board, and deep hack-and-slash loot to forge your own build and overcome towering bosses.",
    pv_feat_1: "Responsive auto-attack combat × Just Dodge 'Mikiri' (KB/M & Full Controller)",
    pv_feat_2: "4 Classes × 56 Class & Shared Skills × 32 Support Runes for deep buildcraft",
    pv_feat_3: "24-Constellation Passive Board, loot hunting & orb crafting",
    pv_feat_4: "Multi-elevation dungeons with 5 gimmicks & 10 original soundtrack pieces",
    pt_note_title: "About Free Playtest #2 (v0.6.0-playtest / Windows 64-bit)",
    pt_note_body: "All 4 classes, 56 skills, 32 support runes, and 24 constellations are fully unlocked across 15 floors (Crypt B1F–B5F & Sanctum B1F–B10F). Extract all files from the ZIP before running PaleVow.exe (if Windows SmartScreen appears, click 'More info' → 'Run anyway').",
    media_heading: "Gameplay Trailer & Soundtrack",
    media_lead: "Watch the first official gameplay trailer and listen to original soundtrack previews from Pale Vow: The One Wish.",
    trailer_badge: "OFFICIAL GAMEPLAY TRAILER",
    trailer_title: "First Official Gameplay Trailer (1:05)",
    trailer_desc: "100% live gameplay footage showcasing 56 class & shared skills × 32 support runes, the 24-constellation passive tree, enraged boss phases, and Just Dodge.",
    trailer_btn_yt: "Watch on YouTube",
    trailer_btn_shorts: "YouTube Shorts",
    ost_heading: "Original Soundtrack Previews",
    ost_more_link: "View all on YouTube →",
    bgm_listen: "▶ Listen",
    btn_trailer_open: "▶ Watch Gameplay Trailer",
    works_heading: "Works",
    works_lead: "Titles developed and published by GENMU GAMES.",
    policy_heading: "Studio Policy & Guidelines",
    about_title: "About GENMU GAMES",
    about_body: "GENMU GAMES is an independent game studio dedicated to dark fantasy and evocative worlds paired with rewarding mechanics. Built with commercial-grade quality and clear asset licensing, our titles are crafted for players worldwide in Japanese, English, and Korean.",
    ai_title: "AI Usage Disclosure",
    ai_body: "We may utilize AI-assisted tools during development support and select asset workflows. Every final element is directed, edited, reviewed, and curated by human creators with full attention to commercial rights. Exact AI usage details for each title are transparently disclosed on its Steam store page and in-game credits.",
    stream_title: "Streaming & Content Guidelines",
    stream_body: "We warmly welcome gameplay videos, livestreams, reviews, and guides by both individuals and organizations—including platform monetization features. For major story spoilers, we appreciate a spoiler warning. Including the game title or store link in your description helps us greatly.",
    contact_heading: "Official Links & Contact",
    contact_lead: "Follow our official channels for development logs and playtest updates. For press or business inquiries, please reach out via email.",
    contact_email_label: "Contact Email",
    copy_btn: "Copy",
    copy_done: "Email address copied to clipboard.",
    back_to_top: "Back to Top ↑",
    btn_steam_open: "Visit Steam Store",
    btn_steam_soon: "Steam (Coming Soon)",
    btn_itch_open: "▶ Play Free Playtest (itch.io)",
    btn_itch_soon: "itch.io Playtest (Coming Soon)",
    btn_discord_open: "Join Official Discord",
    btn_discord_soon: "Official Discord (Coming Soon)",
    link_coming: "Coming Soon",
    link_presskit_open: "Press Kit Assets"
  },
  ko: {
    page_title: "GENMU GAMES | 공식 웹사이트",
    nav_featured: "최신작",
    nav_media: "영상·BGM",
    nav_works: "작품 목록",
    nav_policy: "방침·가이드라인",
    nav_contact: "링크·문의",
    hero_eyebrow: "INDIE GAME STUDIO",
    hero_sub: "겐무 게임즈",
    hero_tagline: "환상적인 세계관과 묵직한 손맛이 교차하는, 기억에 남는 인디 게임을.",
    hero_cta_playtest: "▶ 무료 플레이테스트 (itch.io)",
    hero_cta_latest: "최신작 보기",
    featured_heading: "최신 개발 중 타이틀",
    pv_status: "무료 플레이테스트 2탄(v0.6.0) 공개 중",
    pv_label: "1ST TITLE",
    pv_title: "창백한 서약 ~단 하나의 소원~",
    pv_subtitle: "Pale Vow: The One Wish",
    spec_genre_label: "장르",
    pv_genre: "다크 판타지 액션 로그라이크 × 핵 앤 슬래시",
    spec_platform_label: "플랫폼",
    pv_platform: "PC (Windows / Steam 예정 · 게임패드 완전 지원)",
    spec_lang_label: "지원 언어",
    pv_languages: "한국어 / 日本語 / English (실시간 전환 지원)",
    spec_release_label: "출시 예정",
    pv_release: "미정 (itch.io에서 Windows 64bit 무료 플레이테스트 공개 중)",
    pv_desc: "무너진 대성당과 심연의 미궁을 무대로 단 하나의 소원을 품고 도전하는 쿼터뷰 액션 로그라이크. 쾌적한 오토 공격과 긴장감 넘치는 회피 액션, 스킬 및 서포트 룬 조합, 패시브 별자리판과 장비 파밍으로 나만의 빌드를 완성하고 거대한 보스에 맞서 싸우세요.",
    pv_feat_1: "직관적인 오토 공격 × 저스트 회피 '간파' (키보드·마우스 / 게임패드 지원)",
    pv_feat_2: "4클래스 × 전용·공통 56스킬 × 32 서포트 룬으로 완성하는 다채로운 빌드",
    pv_feat_3: "24 별자리 패시브판과 파밍·영주 크래프트가 즐거운 핵 앤 슬래시 장비",
    pv_feat_4: "고저차와 5대 기믹이 어우러진 입체 던전 & 총 10곡의 오리지널 BGM",
    pt_note_title: "무료 플레이테스트 2탄(v0.6.0-playtest / Windows 64bit) 안내",
    pt_note_body: "전 4클래스·56스킬·32룬·24별자리가 모두 개방되며, 초급 『탄식의 지하묘소(B1F~B5F)』 및 중급 『부식의 심판전(B1F~B10F)』 총 15개 층을 플레이할 수 있습니다. ※ZIP 압축을 모두 해제한 뒤 PaleVow.exe를 실행해 주세요(Windows 경고 시 '추가 정보' → '실행').",
    media_heading: "게임플레이 트레일러 & BGM 감상",
    media_lead: "『창백한 서약 ~단 하나의 소원~』의 실기 게임플레이 영상과 오리지널 사운드트랙 미리듣기를 감상하실 수 있습니다.",
    trailer_badge: "OFFICIAL GAMEPLAY TRAILER",
    trailer_title: "실기 게임플레이 첫 공개 트레일러 (1분 05초)",
    trailer_desc: "전용·공통 총 56종 스킬 × 32종 서포트 룬 × 24 별자리판 빌드 구축과 격노 보스전, 저스트 회피 '간파'를 100% 실기 플레이 영상으로 담았습니다.",
    trailer_btn_yt: "YouTube에서 보기",
    trailer_btn_shorts: "세로 영상 (Shorts)",
    ost_heading: "오리지널 BGM 미리듣기",
    ost_more_link: "YouTube 채널에서 전체 보기 →",
    bgm_listen: "▶ 감상",
    btn_trailer_open: "▶ 트레일러 보기",
    works_heading: "작품 목록",
    works_lead: "GENMU GAMES에서 제작 및 전개하는 타이틀 목록입니다.",
    policy_heading: "제작 방침 · 가이드라인",
    about_title: "GENMU GAMES 소개",
    about_body: "GENMU GAMES는 다크 판타지와 환상적인 세계관을 중심으로 깊이 있는 게임 시스템과 여운이 남는 연출을 추구하는 인디 게임 스튜디오입니다. 상용 출시에 걸맞은 품질과 명확한 라이선스 관리를 바탕으로 한국어·일본어·영어 등 전 세계 플레이어에게 작품을 선보입니다.",
    ai_title: "AI 기술 활용 공개 안내",
    ai_body: "당사는 개발 보조 및 일부 에셋 제작 공정에서 AI 도구를 보조적으로 활용할 수 있습니다. 모든 최종 결과물은 제작자의 디렉팅·편집·품질 검수 및 권리 검토를 거쳐 완성되며, 각 작품의 AI 활용 범위와 상세 내용은 Steam 스토어 페이지와 게임 내 크레딧 화면에 투명하게 공개합니다.",
    stream_title: "영상 방송 · 스트리밍 가이드라인",
    stream_body: "GENMU GAMES의 작품은 개인·법인 관계없이 플레이 영상, 생방송, 리뷰 및 공략 콘텐츠 제작을 환영합니다(플랫폼 수익 창출 기능 포함). 주요 스토리 스포일러 구간에는 간단한 주의 표시를 부탁드리며, 영상 설명란에 작품명이나 스토어 링크를 기재해 주시면 큰 힘이 됩니다.",
    contact_heading: "공식 링크 · 문의",
    contact_lead: "개발 소식 및 테스트 모집은 공식 SNS를 통해 안내해 드립니다. 취재 및 비즈니스 문의는 이메일로 연락해 주세요.",
    contact_email_label: "문의 이메일 주소",
    copy_btn: "복사",
    copy_done: "이메일 주소가 복사되었습니다.",
    back_to_top: "맨 위로 ↑",
    btn_steam_open: "Steam 스토어 바로가기",
    btn_steam_soon: "Steam (준비 중)",
    btn_itch_open: "▶ 무료 플레이테스트 (itch.io)",
    btn_itch_soon: "itch.io 테스트판 (준비 중)",
    btn_discord_open: "공식 Discord 참여",
    btn_discord_soon: "공식 Discord (준비 중)",
    link_coming: "공개 준비 중",
    link_presskit_open: "프레스킷 자료실"
  }
};

let currentLang = "ja";

// 初期言語の決定（URLパラメータ ?lang=en/ko/ja > localStorage > 日本語）
function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang");
  if (queryLang && I18N[queryLang]) return queryLang;

  try {
    const saved = localStorage.getItem("genmu_lang");
    if (saved && I18N[saved]) return saved;
  } catch (_) {}

  return "ja";
}

function renderFeaturedButtons(lang) {
  const t = I18N[lang];
  const container = document.getElementById("featured-cta-group");
  if (!container) return;

  const items = [
    {
      url: SITE_CONFIG.links.itch,
      labelOpen: t.btn_itch_open,
      labelSoon: t.btn_itch_soon,
      styleClass: "btn btn-playtest"
    },
    {
      url: SITE_CONFIG.links.trailer,
      labelOpen: t.btn_trailer_open,
      labelSoon: "",
      styleClass: "btn btn-primary",
      internal: true
    },
    {
      url: SITE_CONFIG.links.steam,
      labelOpen: t.btn_steam_open,
      labelSoon: t.btn_steam_soon,
      styleClass: "btn btn-outline"
    },
    {
      url: SITE_CONFIG.links.discord,
      labelOpen: t.btn_discord_open,
      labelSoon: t.btn_discord_soon,
      styleClass: "btn btn-outline"
    }
  ];

  container.innerHTML = items.map(item => {
    if (item.url) {
      const attrs = item.internal ? "" : ' target="_blank" rel="noopener noreferrer"';
      return `<a href="${item.url}"${attrs} class="${item.styleClass}">${item.labelOpen}</a>`;
    }
    return `<span class="btn btn-disabled" aria-disabled="true">${item.labelSoon}</span>`;
  }).join("");
}

function renderBgmTracks(lang) {
  const t = I18N[lang];
  const grid = document.getElementById("bgm-grid");
  if (!grid) return;

  grid.innerHTML = BGM_TRACKS.map(track => `
    <a href="${track.url}" target="_blank" rel="noopener noreferrer" class="bgm-card">
      <div class="bgm-meta">
        <p class="bgm-track-num">${track.num}</p>
        <h4 class="bgm-track-title">${track.title[lang]}</h4>
        <p class="bgm-track-scene">${track.scene[lang]}</p>
      </div>
      <span class="bgm-play-pill">${t.bgm_listen}</span>
    </a>
  `).join("");
}

function renderWorks(lang) {
  const grid = document.getElementById("works-grid");
  if (!grid) return;

  grid.innerHTML = WORKS.map(work => {
    const thumbHtml = work.image
      ? `<img src="${work.image}" alt="${work.title[lang]}" class="work-thumb" loading="lazy">`
      : `<div class="work-thumb-placeholder"><img src="assets/logo.png" alt=""><span>COMING SOON</span></div>`;

    const tagOpen = work.link ? `<a href="${work.link}" class="work-card">` : `<div class="work-card">`;
    const tagClose = work.link ? `</a>` : `</div>`;

    return `
      ${tagOpen}
        <div class="work-thumb-wrap">${thumbHtml}</div>
        <div class="work-card-body">
          <p class="work-card-meta">${work.status[lang]}</p>
          <h3 class="work-card-title">${work.title[lang]}</h3>
          <p class="work-card-desc">${work.desc[lang]}</p>
        </div>
      ${tagClose}
    `;
  }).join("");
}

function renderOfficialLinks(lang) {
  const t = I18N[lang];
  const grid = document.getElementById("official-links-grid");
  if (!grid) return;

  const linkItems = [
    { name: "Official X", url: SITE_CONFIG.links.x, handle: "@Genmu_Games" },
    { name: "YouTube", url: SITE_CONFIG.links.youtube, handle: "@Genmu_Games" },
    { name: "Steam", url: SITE_CONFIG.links.steam, handle: SITE_CONFIG.links.steam ? t.btn_steam_open : t.link_coming },
    { name: "Discord", url: SITE_CONFIG.links.discord, handle: SITE_CONFIG.links.discord ? t.btn_discord_open : t.link_coming },
    { name: "itch.io", url: SITE_CONFIG.links.itch, handle: SITE_CONFIG.links.itch ? t.btn_itch_open : t.link_coming },
    { name: "Press Kit", url: SITE_CONFIG.links.presskit, handle: SITE_CONFIG.links.presskit ? t.link_presskit_open : t.link_coming }
  ];

  grid.innerHTML = linkItems.map(item => {
    if (item.url) {
      return `
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="official-link-card">
          <span class="link-platform">${item.name}</span>
          <span class="link-handle">${item.handle}</span>
        </a>
      `;
    }
    return `
      <div class="official-link-card is-coming" aria-disabled="true">
        <span class="link-platform">${item.name}</span>
        <span class="link-handle">${item.handle}</span>
      </div>
    `;
  }).join("");
}

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  const dict = I18N[lang];

  document.documentElement.lang = lang;
  document.title = dict.page_title;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  renderFeaturedButtons(lang);
  renderBgmTracks(lang);
  renderWorks(lang);
  renderOfficialLinks(lang);

  try {
    localStorage.setItem("genmu_lang", lang);
  } catch (_) {}
}

document.addEventListener("DOMContentLoaded", () => {
  // 言語切替ボタン
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  // メールアドレスコピー機能
  const copyBtn = document.getElementById("copy-email-btn");
  const feedback = document.getElementById("copy-feedback");
  if (copyBtn && feedback) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(SITE_CONFIG.email);
        feedback.textContent = I18N[currentLang].copy_done;
        setTimeout(() => { feedback.textContent = ""; }, 3000);
      } catch (_) {
        feedback.textContent = SITE_CONFIG.email;
      }
    });
  }

  applyLanguage(detectInitialLang());
});
