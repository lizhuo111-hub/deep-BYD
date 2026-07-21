# BYD 深度分析 · Deep Dive Report v2.0

> 比亚迪 (002594.SZ · 01211.HK) 2026 年深度价值投资分析

## 📊 报告内容

### 主页面
- 8 大模块：核心数据 / 业务版图 / 核心技术 / 横评对比 / SOTP 估值 / 风险机会 / 投资观点 / 数据时间线
- 单页 HTML + CSS + JS，无外部依赖
- 响应式布局（桌面 / 平板 / 手机）
- 数字滚动动画 + 渐入动画 + 导航高亮

### 二级页面（10 个深度页面）
- **财务深度** (`financials.html`) - 季度走势 + 5 年趋势 + 资产负债 + 2026 展望
- **SOTP 估值模型** (`sotp-model.html`) - 4 业务独立估值 + 敏感性矩阵
- **储能业务** (`storage.html`) - 全球格局 + 产品矩阵 + 标杆项目 + 成本结构
- **海外业务** (`overseas.html`) - 销量爬坡 + 工厂布局 + 区域市场 + 高端出海
- **动力电池** (`battery.html`) - 一代 vs 二代 + 装机量 + 三线技术布局
- **智能驾驶** (`adas.html`) - 数据飞轮 + 产品矩阵 + 体验升级
- **兆瓦闪充** (`charging.html`) - 闪充规格 + 站点规划
- **高端品牌** (`premium.html`) - 三品牌矩阵 + 单车经济
- **技术深度** (`tech.html`) - 研发投入 + 5 大支柱 + 横向对比
- **横评对比** (`compare.html`) - 11 个维度 + 5 年趋势 + 估值倍数

## 📁 文件结构

```
website/
├── index.html              # 主页面
├── assets/
│   ├── main.css            # 主样式表
│   └── app.js              # 交互 + 数据
├── pages/                  # 10 个二级页面
│   ├── financials.html
│   ├── sotp-model.html
│   ├── storage.html
│   ├── overseas.html
│   ├── battery.html
│   ├── adas.html
│   ├── charging.html
│   ├── premium.html
│   ├── tech.html
│   └── compare.html
└── README.md
```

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

数字在 `assets/app.js` 顶部的 `DATA` 对象中。修改后保存刷新浏览器即可。

## 📚 数据来源

- 比亚迪 2025 年度报告 / 季度财报
- InfoLink / Benchmark 储能出货榜
- SNE Research 电池数据
- 中信证券 / 汇丰研究 / 麦格理 / 东吴证券研报
- 国家科技进步奖公告
- 比亚迪产销快报（实时）

## ⚠️ 免责声明

本报告仅作为价值投资分析参考，不构成任何投资建议。
任何根据本报告进行投资决策所造成的盈亏，由投资者自行承担。

---

© 2026 BYD Deep Dive Report v2.0 · 仅供研究使用
