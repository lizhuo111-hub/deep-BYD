# BYD 深度分析 · Deep Dive Report

> 比亚迪 (002594.SZ · 01211.HK) 2026 年深度价值投资分析

## 📊 报告内容

- 8 大模块：核心数据 / 业务版图 / 核心技术 / 横评对比 / SOTP 估值 / 风险机会 / 投资观点 / 数据时间线
- 单页 HTML + CSS + JS，无外部依赖
- 响应式布局（桌面 / 平板 / 手机）
- 数字滚动动画 + 渐入动画 + 导航高亮

## 🚀 本地运行

直接双击 `index.html` 即可在任意浏览器打开。

或用本地服务器：
```bash
python3 -m http.server 8000
# 访问 http://localhost:8000
```

## 🎨 主题

- 比亚迪红 `#D90429`
- 深海军蓝 `#0A1A2F`
- 字号 / 间距 / 圆角统一在 `:root` CSS 变量

## 🔄 数据更新

所有数字在 `script.js` 顶部的 `DATA` 对象里，修改后保存刷新浏览器。

## 📁 文件结构

```
website/
├── index.html      # 主体结构
├── styles.css      # 主题与布局
├── script.js       # 交互 + 数据
└── README.md
```

## ⚠️ 免责声明

本报告仅作为价值投资分析参考，不构成任何投资建议。

---

© 2026 BYD Deep Dive Report · 仅供研究使用
