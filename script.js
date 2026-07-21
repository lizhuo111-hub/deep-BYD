// BYD 深度分析 - 交互脚本

(function() {
  'use strict';

  // ===== 数据配置（可手动更新数据源） =====
  const DATA = {
    version: 'v1.0',
    updateDate: '2026-07-21',
    stats: [
      { id: 'revenue', label: '全年营业收入', target: 8040, suffix: ' 亿', unit: '元', change: '+3.46%', trend: 'up' },
      { id: 'profit',  label: '归母净利润', target: 326,  suffix: ' 亿', unit: '元', change: '-19%',    trend: 'down' },
      { id: 'rnd',     label: '研发投入',  target: 634,  suffix: ' 亿', unit: '元', change: '占营收 7.9%', trend: 'up' },
      { id: 'cash',    label: '现金储备',  target: 1678, suffix: ' 亿', unit: '元', change: 'ESG AA', trend: 'up' },
      { id: 'sales',   label: '汽车销量',  target: 460,  suffix: ' 万', unit: '辆', change: '首入全球前五', trend: 'up' },
      { id: 'export',  label: '海外销量',  target: 105,  suffix: ' 万', unit: '辆', change: '同比 +145%', trend: 'up' },
      { id: 'premium', label: '高端品牌',  target: 39.7, suffix: '',    unit: '万辆', change: '同比 +109%', trend: 'up' },
      { id: 'storage', label: '储能出货',  target: 60,   suffix: ' GWh', unit: '全球第一', change: '市占率 13%', trend: 'up' }
    ]
  };

  // ===== 数据版本号显示 =====
  const versionEl = document.getElementById('reportVersion');
  if (versionEl) versionEl.textContent = `${DATA.version} · ${DATA.updateDate}`;

  // ===== 数字滚动动画 =====
  function animateNumber(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    if (isNaN(target)) return;
    const duration = 1800;
    const start = performance.now();
    const isFloat = target % 1 !== 0;
    const ease = t => 1 - Math.pow(1 - t, 3); // easeOutCubic

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const value = target * ease(progress);
      el.textContent = (isFloat ? value.toFixed(1) : Math.floor(value).toLocaleString()) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initCounters() {
    const counters = document.querySelectorAll('.stat-num');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateNumber(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    counters.forEach(c => io.observe(c));
  }

  // ===== 渐入动画 =====
  function initFadeIn() {
    const elements = document.querySelectorAll(
      '.business-card, .tech-card, .sotp-card, .risk-card, .verdict-card, .timeline-item, .stat-card'
    );
    elements.forEach(el => el.classList.add('fade-in'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    elements.forEach(el => io.observe(el));
  }

  // ===== 移动端菜单 =====
  function initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    if (!toggle || !links) return;
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => links.classList.remove('open'));
    });
  }

  // ===== Back to top =====
  function initBackTop() {
    const btn = document.querySelector('.back-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) btn.classList.add('visible');
      else btn.classList.remove('visible');
    });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== 导航高亮 =====
  function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-links a');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach(link => {
            link.style.color = link.getAttribute('href') === '#' + id
              ? 'var(--accent)' : '';
          });
        }
      });
    }, { rootMargin: '-40% 0px -60% 0px' });
    sections.forEach(s => io.observe(s));
  }

  // ===== 导航滚动效果 =====
  function initNavScroll() {
    const nav = document.querySelector('.nav');
    if (!nav) return;
    let lastY = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > 100) {
        nav.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
      } else {
        nav.style.boxShadow = 'none';
      }
      lastY = y;
    });
  }

  // ===== 启动 =====
  document.addEventListener('DOMContentLoaded', () => {
    initCounters();
    initFadeIn();
    initMobileMenu();
    initBackTop();
    initNavHighlight();
    initNavScroll();
    console.log('BYD Deep Dive Report v' + DATA.version + ' · Loaded');
  });
})();
