// Shared facts and concise bilingual project notes.
const projects = [
  {
    "id": "john-bosco",
    "category": "client",
    "url": "https://johnboscotaipei.org/en",
    "featured": true,
    "image": "john-bosco.jpg",
    "width": 1440,
    "height": 1000,
    "technologies": [
      "Next.js",
      "Payload CMS",
      "AI-assisted translation"
    ],
    "en": {
      "name": "St. John Bosco Parish",
      "kind": "Multilingual website & CMS",
      "status": "Published website",
      "summary": "Three languages. One publishing workflow.",
      "description": "A parish website in Chinese, English, and Vietnamese, with a shared CMS and reviewed AI-assisted translations.",
      "scope": [
        "Three-language website and CMS",
        "AI-assisted translation with review",
        "Announcements and Mass schedules"
      ],
      "alt": "St. John Bosco Parish English homepage",
      "link": "Visit the parish website"
    },
    "zh-Hant": {
      "name": "台北聖若望鮑思高堂",
      "kind": "多語系網站與內容管理系統",
      "status": "已公開網站",
      "summary": "三種語言，一套內容發布流程。",
      "description": "提供中、英、越三語的堂區網站，以同一套 CMS 管理內容，並審閱 AI 輔助翻譯。",
      "scope": [
        "三語網站與內容管理",
        "AI 輔助翻譯與人工審閱",
        "公告與彌撒時間管理"
      ],
      "alt": "台北聖若望鮑思高堂英文版首頁",
      "link": "瀏覽堂區網站"
    }
  },
  {
    "id": "cakeonstick",
    "category": "client",
    "url": "https://cakeonstick.com/",
    "featured": true,
    "image": "cakeonstick.jpg",
    "width": 1440,
    "height": 1000,
    "technologies": [
      "Astro",
      "TypeScript",
      "GitHub Pages"
    ],
    "en": {
      "name": "Cake on Stick",
      "kind": "Bilingual small-business website",
      "status": "Published website",
      "summary": "Handmade cakesicles, with a clear path from browsing to ordering.",
      "description": "A Traditional Chinese and English website for a handmade cakesicle business in Taiwan, bringing product collections, celebration packages, and custom-order inquiries together.",
      "scope": [
        "Bilingual product and celebration-package catalog",
        "One-tap pre-filled order messages for LINE and Instagram",
        "Fast-loading mobile catalog with optimized product photography"
      ],
      "alt": "Cake on Stick English homepage showing handmade cakesicles",
      "link": "Visit Cake on Stick"
    },
    "zh-Hant": {
      "name": "Cake on Stick",
      "kind": "雙語品牌網站",
      "status": "已公開網站",
      "summary": "從瀏覽手作蛋糕棒，到輕鬆洽詢訂製。",
      "description": "為台灣手作蛋糕棒品牌打造的中英雙語網站，整合商品系列、慶祝活動套組與客製化訂購洽詢。",
      "scope": [
        "雙語商品與慶祝活動套組目錄",
        "一鍵產生 LINE 與 Instagram 訂購訊息，客人不必重打品項",
        "手機版面順暢，商品照片經壓縮最佳化、載入快速"
      ],
      "alt": "Cake on Stick 英文版首頁，展示手作蛋糕棒",
      "link": "瀏覽 Cake on Stick"
    }
  },
  {
    "id": "lavarieta",
    "category": "client",
    "url": "https://lavarietasourcing.com/",
    "featured": true,
    "image": "lavarieta.jpg",
    "width": 1440,
    "height": 1000,
    "technologies": [
      "HTML",
      "CSS",
      "GitHub Pages"
    ],
    "en": {
      "name": "La Varieta Sourcing",
      "kind": "Static business website",
      "status": "Published website",
      "summary": "Helping international buyers understand Taiwan sourcing services.",
      "description": "A focused business website explaining what the business sources, how the process works, and how international buyers can get in touch directly.",
      "scope": [
        "Clear positioning for international buyers",
        "Fast static delivery across phone, tablet, and desktop",
        "Direct inquiry route straight to the owner"
      ],
      "alt": "La Varieta Sourcing homepage",
      "link": "Visit La Varieta"
    },
    "zh-Hant": {
      "name": "La Varieta Sourcing",
      "kind": "企業形象靜態網站",
      "status": "已公開網站",
      "summary": "讓國際買家清楚認識台灣採購服務。",
      "description": "清楚說明採購品項與合作流程，讓國際買家能直接與負責人聯繫洽詢。",
      "scope": [
        "為國際買家量身整理的服務介紹",
        "手機、平板與電腦皆載入迅速",
        "直達負責人的清楚洽詢流程"
      ],
      "alt": "La Varieta Sourcing 網站首頁",
      "link": "瀏覽 La Varieta"
    }
  },
  {
    "id": "taipei-prototype",
    "category": "client",
    "featured": false,
    "image": "taipei-prototype.jpg",
    "width": 1440,
    "height": 1000,
    "technologies": [
      "Next.js",
      "Payload CMS",
      "PostgreSQL"
    ],
    "en": {
      "name": "Taipei Archdiocese prototype",
      "kind": "Website & publishing prototype",
      "status": "Restricted prototype",
      "summary": "A bilingual publishing system prototype.",
      "description": "A website and CMS prototype exploring structured news, events, directories, and multilingual editorial workflows.",
      "scope": [
        "Structured content and directories",
        "Editorial roles and publishing",
        "AI-assisted translation with review"
      ],
      "disclaimer": "Independent prototype shown for demonstration. Access to the live preview is restricted.",
      "alt": "English homepage of the Taipei Archdiocese website prototype"
    },
    "zh-Hant": {
      "name": "台北總教區網站原型",
      "kind": "網站與內容發布系統原型",
      "status": "原型・限授權存取",
      "summary": "雙語內容發布系統原型。",
      "description": "探索如何以網站與 CMS 管理新聞、活動、名錄及多語系編輯流程。",
      "scope": [
        "結構化內容與名錄",
        "編輯權限與發布流程",
        "AI 輔助翻譯與人工審閱"
      ],
      "disclaimer": "獨立開發的原型，僅供作品展示。線上預覽限授權存取。",
      "alt": "台北總教區網站原型的英文版首頁"
    }
  },
  {
    "id": "budgetanywhere",
    "category": "lab",
    "url": "https://budgetanywhere.com/",
    "featured": true,
    "image": "budgetanywhere.jpg",
    "width": 1440,
    "height": 1000,
    "technologies": [
      "React",
      "TypeScript",
      "PostgreSQL"
    ],
    "en": {
      "name": "BudgetAnywhere",
      "kind": "Independent software product",
      "status": "Live application",
      "summary": "Multi-currency budgeting with a double-entry ledger.",
      "description": "An independent budgeting app for households managing accounts, transactions, and budgets across currencies.",
      "scope": [
        "Multi-currency accounts and budgets",
        "Accounting-grade double-entry accuracy where balances never drift",
        "Installable web application"
      ],
      "alt": "BudgetAnywhere landing page with a multi-currency sample household",
      "link": "Explore BudgetAnywhere"
    },
    "zh-Hant": {
      "name": "BudgetAnywhere",
      "kind": "自主開發軟體產品",
      "status": "已上線應用程式",
      "summary": "以複式記帳為基礎的多幣別預算管理工具。",
      "description": "自主開發的家庭預算管理應用程式，整合不同幣別的帳戶、交易與預算。",
      "scope": [
        "多幣別帳戶與預算",
        "複式記帳結構，確保每筆收支帳目精準不出錯",
        "可安裝於手機與電腦的網頁應用程式"
      ],
      "alt": "BudgetAnywhere 首頁，展示多幣別家庭範例",
      "link": "探索 BudgetAnywhere"
    }
  }
];

export function localizedProjects(language) {
  return projects.map(({ en, 'zh-Hant': zh, ...shared }) => ({ ...shared, ...(language === 'zh-Hant' ? zh : en) }));
}
