/* TabLoft
   A privacy-first new tab dashboard based on Tab Out by Zara Zhang.
   Original project: https://github.com/zarazhangrui/tab-out */

'use strict';

const hasChromeTabs = Boolean(globalThis.chrome?.tabs && globalThis.chrome?.storage);

const state = {
  tabs: [],
  groups: [],
  favorites: [],
  saved: [],
  pinnedUrls: new Set(),
  profileName: 'Leo',
  language: 'zh-CN',
  showLater: true,
  filter: 'all',
  query: '',
  settingsOpen: false,
  draggedFavoriteIndex: null,
};

const DEFAULT_FAVORITES = [
  { title: 'TabLoft 首页', url: 'chrome://newtab/', icon: 'TL', color: 'c-blue', localIcon: 'icons/icon48.png' },
  { title: 'Claude', url: 'https://claude.ai', icon: 'C', color: 'c-orange' },
  { title: 'ChatGPT', url: 'https://chatgpt.com', icon: 'AI', color: 'c-white' },
  { title: 'X', url: 'https://x.com/home', icon: 'X', color: 'c-black' },
  { title: 'TickTick', url: 'https://ticktick.com', icon: 'T', color: 'c-green' },
  { title: 'YouTube', url: 'https://youtube.com', icon: 'YT', color: 'c-red' },
  { title: 'Discord', url: 'https://discord.com', icon: 'D', color: 'c-purple' },
];

const FRIENDLY_DOMAINS = {
  'claude.ai': 'Claude',
  'chatgpt.com': 'ChatGPT',
  'chat.openai.com': 'ChatGPT',
  'x.com': 'X',
  'twitter.com': 'X',
  'github.com': 'GitHub',
  'www.github.com': 'GitHub',
  'gemini.google.com': 'Gemini',
  'google.com': 'Google',
  'www.google.com': 'Google',
  'mail.google.com': 'Gmail',
  'youtube.com': 'YouTube',
  'www.youtube.com': 'YouTube',
  'music.youtube.com': 'YouTube Music',
  'ticktick.com': 'TickTick',
  'www.ticktick.com': 'TickTick',
  'localhost': 'Localhost',
};

const COLOR_CLASSES = ['c-blue', 'c-orange', 'c-green', 'c-black', 'c-purple', 'c-red'];

const I18N = {
  'zh-CN': {
    morning: '早上好，{name}',
    afternoon: '下午好，{name}',
    evening: '晚上好，{name}',
    subtitle: '{date} · {count} 个标签打开中',
    domains: '个域名',
    duplicates: '个重复标签',
    pinnedTabs: '个固定标签',
    localOnly: '仅本地存储',
    cleanDuplicates: '清理重复标签',
    favorites: '收藏夹',
    manage: '管理',
    currentTabs: '当前标签',
    allTabs: '全部标签',
    pinnedOnly: '只看固定',
    duplicatesOnly: '只看重复',
    noMatchTitle: '没有匹配的标签',
    noMatchBody: '换个关键词试试看。',
    closeGroup: '关闭这一组',
    pinTab: '固定标签',
    unpinTab: '取消固定',
    saveLater: '保存到稍后处理',
    closeTab: '关闭标签',
    later: '稍后处理',
    savedCount: '{count} 个保存项',
    expand: '展开',
    collapse: '收起',
    noSavedTitle: '暂无保存项',
    noSavedBody: '点标签旁边的书签图标即可保存。',
    open: '打开',
    remove: '移除',
    settings: '设置',
    nickname: '昵称',
    language: '语言',
    dock: '收藏夹排序',
    showLater: '显示稍后处理',
    showLaterHelp: '临时保存想以后再看的链接；默认显示，也可以关闭来压缩界面。',
    namePlaceholder: '名称',
    urlPlaceholder: '网址',
    add: '添加',
    keepHome: '首页入口保留',
    removeEntry: '移除入口',
    confirmCloseGroup: '关闭 {label} 的 {count} 个标签？',
    confirmDedupe: '关闭 {count} 个重复标签？固定标签会保留。',
    tabClosed: '标签已关闭',
    groupClosed: '已关闭 {label}',
    savedExists: '已经在稍后处理里',
    savedDone: '已保存到稍后处理',
    deduped: '已清理 {count} 个重复标签',
    favoriteAdded: '已添加收藏',
    favoriteRemoved: '已移除收藏',
    homeKept: '首页入口会保留在收藏夹',
    settingsSaved: '设置已保存',
    initFailed: '初始化失败',
    moreTabs: '还有 {count} 个标签',
    dragToSort: '拖动排序',
  },
  'en-US': {
    morning: 'Good morning, {name}',
    afternoon: 'Good afternoon, {name}',
    evening: 'Good evening, {name}',
    subtitle: '{date} · {count} tabs open',
    domains: 'domains',
    duplicates: 'duplicate tabs',
    pinnedTabs: 'pinned tabs',
    localOnly: 'Local only',
    cleanDuplicates: 'Clean duplicates',
    favorites: 'Favorites',
    manage: 'Manage',
    currentTabs: 'Open Tabs',
    allTabs: 'All tabs',
    pinnedOnly: 'Pinned',
    duplicatesOnly: 'Duplicates',
    noMatchTitle: 'No matching tabs',
    noMatchBody: 'Try another keyword.',
    closeGroup: 'Close this group',
    pinTab: 'Pin tab',
    unpinTab: 'Unpin tab',
    saveLater: 'Save for later',
    closeTab: 'Close tab',
    later: 'Later',
    savedCount: '{count} saved',
    expand: 'Expand',
    collapse: 'Collapse',
    noSavedTitle: 'Nothing saved',
    noSavedBody: 'Use the bookmark icon on a tab to save it.',
    open: 'Open',
    remove: 'Remove',
    settings: 'Settings',
    nickname: 'Name',
    language: 'Language',
    dock: 'Favorites order',
    showLater: 'Show Later',
    showLaterHelp: 'Temporarily save links for later; shown by default, hide it for a tighter layout.',
    namePlaceholder: 'Name',
    urlPlaceholder: 'URL',
    add: 'Add',
    keepHome: 'Home entry is kept',
    removeEntry: 'Remove entry',
    confirmCloseGroup: 'Close {count} tabs from {label}?',
    confirmDedupe: 'Close {count} duplicate tabs? Pinned tabs will be kept.',
    tabClosed: 'Tab closed',
    groupClosed: 'Closed {label}',
    savedExists: 'Already saved for later',
    savedDone: 'Saved for later',
    deduped: 'Cleaned {count} duplicate tabs',
    favoriteAdded: 'Favorite added',
    favoriteRemoved: 'Favorite removed',
    homeKept: 'The home entry stays in Favorites',
    settingsSaved: 'Settings saved',
    initFailed: 'Initialization failed',
    moreTabs: '{count} more tabs',
    dragToSort: 'Drag to sort',
  },
};

const SAMPLE_TABS = [
  tabSample(1, 'https://claude.ai/chat/1', '二次开发自己的新标签页扩展 - Claude'),
  tabSample(2, 'https://claude.ai/chat/1', '二次开发自己的新标签页扩展 - Claude'),
  tabSample(3, 'https://claude.ai/chat/2', '扩展安全检查 - Claude'),
  tabSample(4, 'https://x.com/home', 'x.com/home'),
  tabSample(5, 'https://x.com/home', 'x.com/home'),
  tabSample(6, 'https://x.com/notifications', '通知 / X'),
  tabSample(7, 'https://gemini.google.com/app', 'Gemini CLI 与网页版会员区分 - Google Gemini'),
  tabSample(8, 'https://github.com/wolfyxbt/tab-home', 'wolfyxbt/tab-home'),
  tabSample(9, 'https://github.com/zarazhangrui/tab-out', 'zarazhangrui/tab-out'),
  tabSample(10, 'http://localhost:3000', '3000 design preview'),
  tabSample(11, 'http://localhost:8000', '8000 api console'),
  tabSample(12, 'https://youtube.com', 'YouTube Music'),
];

function tabSample(id, url, title) {
  return { id, url, title, active: id === 1, pinned: false, windowId: 1 };
}

function $(id) {
  return document.getElementById(id);
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

function t(key, replacements = {}) {
  const dictionary = I18N[state.language] || I18N['zh-CN'];
  const template = dictionary[key] || I18N['zh-CN'][key] || key;
  return template.replace(/\{(\w+)\}/g, (_, name) => String(replacements[name] ?? ''));
}

function storageGet(keys) {
  if (hasChromeTabs) return chrome.storage.local.get(keys);
  const result = {};
  for (const key of keys) {
    try { result[key] = JSON.parse(localStorage.getItem(key) || 'null'); }
    catch { result[key] = null; }
  }
  return Promise.resolve(result);
}

function storageSet(values) {
  if (hasChromeTabs) return chrome.storage.local.set(values);
  for (const [key, value] of Object.entries(values)) {
    localStorage.setItem(key, JSON.stringify(value));
  }
  return Promise.resolve();
}

async function loadLocalState() {
  const { favorites, saved, pinnedUrls, profileName, language, showLater, showLaterMigrated } = await storageGet(['favorites', 'saved', 'pinnedUrls', 'profileName', 'language', 'showLater', 'showLaterMigrated']);
  state.favorites = normalizeFavorites(Array.isArray(favorites) && favorites.length ? favorites : DEFAULT_FAVORITES);
  state.saved = Array.isArray(saved) ? saved : [];
  state.pinnedUrls = new Set(Array.isArray(pinnedUrls) ? pinnedUrls : []);
  state.profileName = typeof profileName === 'string' && profileName.trim() ? profileName.trim() : 'Leo';
  state.language = I18N[language] ? language : 'zh-CN';
  state.showLater = showLaterMigrated && typeof showLater === 'boolean' ? showLater : true;
}

function normalizeFavorites(favorites) {
  return favorites.map((favorite, index) => ({
    ...favorite,
    title: normalizeFavoriteTitle(favorite.title, favorite.url, index),
    url: favorite.url || 'chrome://newtab/',
    icon: isHomeFavorite(favorite) ? 'TL' : (favorite.icon || initials(favorite.title)),
    localIcon: isHomeFavorite(favorite) ? (favorite.localIcon || 'icons/icon48.png') : favorite.localIcon,
  }));
}

function normalizeFavoriteTitle(title, url, index) {
  if (isHomeFavorite({ url }) && (!title || /^Tab Home/i.test(title))) return 'TabLoft 首页';
  return title || (index === 0 ? 'TabLoft 首页' : '常用入口');
}

function isHomeFavorite(favorite) {
  return (favorite?.url || '') === 'chrome://newtab/';
}

async function saveLocalState() {
  await storageSet({
    favorites: state.favorites,
    saved: state.saved,
    pinnedUrls: [...state.pinnedUrls],
    profileName: state.profileName,
    language: state.language,
    showLater: state.showLater,
    showLaterMigrated: true,
  });
}

async function fetchTabs() {
  if (!hasChromeTabs) {
    state.tabs = SAMPLE_TABS;
    return;
  }

  const extensionUrl = `chrome-extension://${chrome.runtime.id}/index.html`;
  const tabs = await chrome.tabs.query({});
  state.tabs = tabs.map(tab => ({
    id: tab.id,
    url: tab.url || '',
    title: tab.title || tab.url || '',
    active: Boolean(tab.active),
    pinned: Boolean(tab.pinned),
    windowId: tab.windowId,
    favIconUrl: tab.favIconUrl || '',
    isSelf: tab.url === extensionUrl || tab.url === 'chrome://newtab/',
  }));
}

function getRealTabs() {
  return state.tabs.filter(tab => {
    const url = tab.url || '';
    return url &&
      !tab.isSelf &&
      !url.startsWith('chrome://') &&
      !url.startsWith('chrome-extension://') &&
      !url.startsWith('about:') &&
      !url.startsWith('edge://') &&
      !url.startsWith('brave://');
  });
}

function groupTabs() {
  const realTabs = getRealTabs();
  const urlCounts = countBy(realTabs.map(tab => tab.url));
  const groups = new Map();

  for (const tab of realTabs) {
    const domain = getDomain(tab.url);
    if (!domain) continue;
    if (!groups.has(domain)) {
      groups.set(domain, {
        domain,
        label: friendlyDomain(domain),
        tabs: [],
        duplicateExtras: 0,
        pinnedCount: 0,
      });
    }
    const group = groups.get(domain);
    group.tabs.push(tab);
    if (isPinned(tab)) group.pinnedCount += 1;
  }

  for (const group of groups.values()) {
    const uniqueUrls = new Set();
    let extras = 0;
    for (const tab of group.tabs) {
      if (uniqueUrls.has(tab.url)) extras += 1;
      uniqueUrls.add(tab.url);
    }
    group.duplicateExtras = extras;
    group.urlCounts = urlCounts;
  }

  state.groups = [...groups.values()].sort((a, b) => {
    if (b.duplicateExtras !== a.duplicateExtras) return b.duplicateExtras - a.duplicateExtras;
    return b.tabs.length - a.tabs.length;
  });
}

function countBy(items) {
  return items.reduce((acc, item) => {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
  }, {});
}

function getDomain(url) {
  try {
    const parsed = new URL(url);
    return parsed.hostname || 'local-files';
  } catch {
    if (url.startsWith('file://')) return 'local-files';
    return '';
  }
}

function friendlyDomain(hostname) {
  if (!hostname) return '';
  if (FRIENDLY_DOMAINS[hostname]) return FRIENDLY_DOMAINS[hostname];
  if (hostname.endsWith('.github.io')) return `${capitalize(hostname.replace('.github.io', ''))} Pages`;

  const clean = hostname
    .replace(/^www\./, '')
    .replace(/\.(com|org|net|io|co|ai|dev|app|so|me|xyz|info|cn|cc)$/, '');
  return clean.split('.').map(capitalize).join(' ');
}

function capitalize(value) {
  if (!value) return '';
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function cleanTitle(title, url, domain) {
  let text = title || url || '';
  text = text.replace(/^\(\d+\+?\)\s*/, '');
  text = text.replace(/\s*\([\d,]+\+?\)\s*/g, ' ');
  text = text.replace(/[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g, '');

  const friendly = friendlyDomain(domain);
  for (const sep of [' - ', ' | ', ' — ', ' · ', ' – ']) {
    const idx = text.lastIndexOf(sep);
    if (idx === -1) continue;
    const suffix = text.slice(idx + sep.length).trim().toLowerCase();
    if (suffix === friendly.toLowerCase() || suffix === domain.replace(/^www\./, '').toLowerCase()) {
      const cleaned = text.slice(0, idx).trim();
      if (cleaned.length >= 3) return cleaned;
    }
  }
  return text.trim();
}

function isPinned(tab) {
  return Boolean(tab.pinned || state.pinnedUrls.has(tab.url));
}

function duplicateExtras() {
  const counts = countBy(getRealTabs().map(tab => tab.url));
  return Object.values(counts).reduce((sum, count) => sum + Math.max(0, count - 1), 0);
}

function duplicateUrls() {
  const counts = countBy(getRealTabs().map(tab => tab.url));
  return Object.entries(counts).filter(([, count]) => count > 1).map(([url]) => url);
}

function pinnedCount() {
  return getRealTabs().filter(isPinned).length;
}

function render() {
  groupTabs();
  renderHeader();
  renderStaticLabels();
  renderStatus();
  renderFavorites();
  renderTabs();
  renderSaved();
  renderSettings();
}

function renderHeader() {
  const now = new Date();
  const hour = now.getHours();
  const key = hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
  $('greeting').textContent = t(key, { name: state.profileName });
  $('subtitle').textContent = t('subtitle', { date: formatDate(now), count: getRealTabs().length });
}

function formatDate(date) {
  return date.toLocaleDateString(state.language, { month: 'long', day: 'numeric', weekday: 'long' });
}

function renderStaticLabels() {
  $('domainUnit').textContent = t('domains');
  $('dupeUnit').textContent = t('duplicates');
  $('pinnedUnit').textContent = t('pinnedTabs');
  $('localOnlyLabel').textContent = t('localOnly');
  $('dedupeAllBtn').textContent = t('cleanDuplicates');
  $('favoritesTitle').textContent = t('favorites');
  $('manageFavoritesBtn').textContent = t('manage');
  $('tabsTitle').textContent = t('currentTabs');
  $('filterAll').textContent = t('allTabs');
  $('filterPinned').textContent = t('pinnedOnly');
  $('filterDupes').textContent = t('duplicatesOnly');
}

function renderFavorites() {
  const grid = $('favoriteGrid');
  grid.innerHTML = state.favorites.map((favorite, index) => `
    <button class="favorite-card"
      type="button"
      draggable="true"
      title="${escapeHtml(favorite.title)}"
      data-action="open-favorite"
      data-favorite-index="${index}"
      data-url="${escapeHtml(favorite.url)}">
      ${favoriteIconMarkup(favorite, index, 36)}
      <span class="truncate">${escapeHtml(favorite.title)}</span>
    </button>
  `).join('');
  hydrateFavicons(grid);
}

function colorFor(index) {
  return COLOR_CLASSES[index % COLOR_CLASSES.length];
}

function initials(title) {
  return String(title || '?').trim().slice(0, 2).toUpperCase();
}

function svgIcon(name) {
  const icons = {
    x: '<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    plus: '<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
    settings: '<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6V20a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-.6 1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1H4a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 .6-1 1.7 1.7 0 0 0-.34-1.88l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6V4a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 .6 1.7 1.7 0 0 0 1.88-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.2.38.43.7.6 1H20a2 2 0 1 1 0 4h-.09c-.17.3-.4.62-.51 1Z"/></svg>',
    pin: '<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17v5"/><path d="M5 17h14"/><path d="M8 17v-5.6L6.6 10A2 2 0 0 1 8 6.6V4h8v2.6a2 2 0 0 1 1.4 3.4L16 11.4V17"/></svg>',
    pinFilled: '<svg class="svg-icon filled" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17v5"/><path d="M5 17h14"/><path d="M8 17v-5.6L6.6 10A2 2 0 0 1 8 6.6V4h8v2.6a2 2 0 0 1 1.4 3.4L16 11.4V17Z"/></svg>',
    bookmark: '<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/></svg>',
    grip: '<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h.01"/><path d="M15 5h.01"/><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M9 19h.01"/><path d="M15 19h.01"/></svg>',
  };
  return icons[name] || '';
}

function favoriteIconMarkup(favorite, index, size = 32) {
  const fallback = favorite.icon || initials(favorite.title);
  const color = favorite.color || colorFor(index);
  const src = favorite.localIcon ? favorite.localIcon : faviconUrl(favorite.url, size);
  return iconShellMarkup(src, fallback, color, `${favorite.title} 图标`);
}

function tabIconMarkup(url, title, size = 24) {
  return iconShellMarkup(faviconUrl(url, size), iconText(getDomain(url)), colorForDomain(getDomain(url)), `${title || url} 图标`);
}

function iconShellMarkup(src, fallback, colorClass, alt) {
  const image = src
    ? `<img class="favicon-img" data-favicon-img src="${escapeHtml(src)}" alt="${escapeHtml(alt || '')}">`
    : '';
  return `
    <span class="icon-shell ${escapeHtml(colorClass || 'c-blue')}">
      <span class="icon-fallback">${escapeHtml(fallback || '?')}</span>
      ${image}
    </span>
  `;
}

function faviconUrl(pageUrl, size = 32) {
  if (!hasChromeTabs || !globalThis.chrome?.runtime || !isWebUrl(pageUrl)) return '';
  const url = new URL(chrome.runtime.getURL('/_favicon/'));
  url.searchParams.set('pageUrl', pageUrl);
  url.searchParams.set('size', String(size));
  return url.toString();
}

function isWebUrl(url) {
  return /^https?:\/\//i.test(String(url || ''));
}

function hydrateFavicons(root = document) {
  root.querySelectorAll('img[data-favicon-img]').forEach(img => {
    if (img.dataset.faviconBound) return;
    img.dataset.faviconBound = 'true';
    const markReady = () => {
      if (faviconLooksBlank(img)) {
        markBroken();
        return;
      }
      img.classList.add('ready');
      img.closest('.icon-shell')?.classList.add('has-image');
    };
    const markBroken = () => {
      img.classList.add('broken');
      img.closest('.icon-shell')?.classList.add('broken-image');
    };
    if (img.complete) {
      if (img.naturalWidth > 0) markReady();
      else markBroken();
    }
    img.addEventListener('load', markReady, { once: true });
    img.addEventListener('error', markBroken, { once: true });
  });
}

function faviconLooksBlank(img) {
  try {
    const canvas = document.createElement('canvas');
    const size = 16;
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return false;
    context.drawImage(img, 0, 0, size, size);
    const data = context.getImageData(0, 0, size, size).data;
    let visible = 0;
    let sum = 0;
    let sumSq = 0;
    for (let i = 0; i < data.length; i += 4) {
      const alpha = data[i + 3];
      if (alpha < 10) continue;
      visible += 1;
      const luminance = (data[i] + data[i + 1] + data[i + 2]) / 3;
      sum += luminance;
      sumSq += luminance * luminance;
    }
    if (visible < 6) return true;
    const mean = sum / visible;
    const variance = sumSq / visible - mean * mean;
    return variance < 2 && mean > 235;
  } catch {
    return false;
  }
}

function renderStatus() {
  $('domainCount').textContent = state.groups.length;
  $('dupeCount').textContent = duplicateExtras();
  $('pinnedCount').textContent = pinnedCount();
  $('dedupeAllBtn').disabled = duplicateExtras() === 0;
}

function renderTabs() {
  const grid = $('tabGrid');
  const query = state.query.trim().toLowerCase();
  let groups = state.groups;

  if (state.filter === 'pinned') groups = groups.filter(group => group.pinnedCount > 0);
  if (state.filter === 'dupes') groups = groups.filter(group => group.duplicateExtras > 0);
  if (query) {
    groups = groups
      .map(group => ({
        ...group,
        tabs: group.tabs.filter(tab =>
          group.label.toLowerCase().includes(query) ||
          tab.url.toLowerCase().includes(query) ||
          tab.title.toLowerCase().includes(query)
        ),
      }))
      .filter(group => group.tabs.length > 0);
  }

  if (groups.length === 0) {
    grid.innerHTML = `<div class="empty-state"><div><strong>${escapeHtml(t('noMatchTitle'))}</strong><br><span>${escapeHtml(t('noMatchBody'))}</span></div></div>`;
    return;
  }

  grid.innerHTML = renderTabColumns(groups);
  hydrateFavicons(grid);
}

function renderTabColumns(groups) {
  const columnCount = window.matchMedia?.('(max-width: 860px)').matches ? 1 : 2;
  const columns = Array.from({ length: columnCount }, () => ({ height: 0, cards: [] }));

  groups.forEach(group => {
    const column = columns.reduce((shortest, current) => current.height < shortest.height ? current : shortest, columns[0]);
    column.cards.push(renderGroupCard(group));
    column.height += estimateGroupHeight(group);
  });

  return columns.map(column => `<div class="masonry-column">${column.cards.join('')}</div>`).join('');
}

function estimateGroupHeight(group) {
  if (group.tabs.length === 1 && group.duplicateExtras === 0) return 50;
  return 48 + Math.min(group.tabs.length, 4) * 31 + (group.tabs.length > 4 ? 28 : 0);
}

function renderGroupCard(group) {
  if (group.tabs.length === 1 && group.duplicateExtras === 0) {
    return renderSingleTabCard(group);
  }

  const rows = group.tabs.slice(0, 4).map(tab => renderTabRow(tab, group)).join('');
  const overflow = group.tabs.length > 4
    ? `<div class="row overflow-row ${state.showLater ? 'has-later' : ''}"><span></span><span class="truncate">${escapeHtml(t('moreTabs', { count: group.tabs.length - 4 }))}</span><span></span><span></span><span></span>${state.showLater ? '<span></span>' : ''}</div>`
    : '';

  return `
    <article class="tab-card ${group.duplicateExtras ? 'focus' : ''}">
      <div class="card-top">
        <div class="card-title">
          ${tabIconMarkup(group.tabs[0]?.url || '', group.label, 24)}
          <span class="truncate">${escapeHtml(group.label)}</span>
          <span class="count">${group.tabs.length}</span>
        </div>
        <button class="close-card" type="button" title="${escapeHtml(t('closeGroup'))}" aria-label="${escapeHtml(t('closeGroup'))}" data-tooltip="${escapeHtml(t('closeGroup'))}" data-action="close-group" data-domain="${escapeHtml(group.domain)}">${svgIcon('x')}</button>
      </div>
      ${rows}
      ${overflow}
    </article>
  `;
}

function renderSingleTabCard(group) {
  const tab = group.tabs[0];
  const title = cleanTitle(tab.title, tab.url, group.domain);
  const pinned = isPinned(tab);

  return `
    <article class="tab-card single-card">
      <div class="single-row ${state.showLater ? 'has-later' : ''}" data-tab-id="${tab.id}">
        ${tabIconMarkup(tab.url, title, 24)}
        <button class="link-btn truncate" type="button" title="${escapeHtml(tab.url)}" data-action="focus-tab" data-tab-id="${tab.id}">
          ${escapeHtml(title || group.label)}
        </button>
        <span class="domain-chip truncate">${escapeHtml(group.label)}</span>
        <button class="soft-action pin-action ${pinned ? 'active' : ''}" type="button" title="${escapeHtml(pinned ? t('unpinTab') : t('pinTab'))}" aria-label="${escapeHtml(pinned ? t('unpinTab') : t('pinTab'))}" data-tooltip="${escapeHtml(pinned ? t('unpinTab') : t('pinTab'))}" data-action="toggle-pin" data-tab-id="${tab.id}">${svgIcon(pinned ? 'pinFilled' : 'pin')}</button>
        ${state.showLater ? `<button class="soft-action" type="button" title="${escapeHtml(t('saveLater'))}" aria-label="${escapeHtml(t('saveLater'))}" data-tooltip="${escapeHtml(t('saveLater'))}" data-action="save-later" data-tab-id="${tab.id}">${svgIcon('bookmark')}</button>` : ''}
        <button class="soft-action" type="button" title="${escapeHtml(t('closeTab'))}" aria-label="${escapeHtml(t('closeTab'))}" data-tooltip="${escapeHtml(t('closeTab'))}" data-action="close-tab" data-tab-id="${tab.id}">${svgIcon('x')}</button>
      </div>
    </article>
  `;
}

function renderTabRow(tab, group) {
  const count = group.urlCounts[tab.url] || 1;
  const title = cleanTitle(tab.title, tab.url, group.domain);
  const pinned = isPinned(tab);

  return `
    <div class="row ${state.showLater ? 'has-later' : ''}" data-tab-id="${tab.id}">
      ${tabIconMarkup(tab.url, title, 24)}
      <button class="link-btn truncate" type="button" title="${escapeHtml(tab.url)}" data-action="focus-tab" data-tab-id="${tab.id}">
        ${escapeHtml(title)}
      </button>
      ${count > 1 ? `<span class="dupe">x${count}</span>` : '<span></span>'}
      <button class="soft-action pin-action ${pinned ? 'active' : ''}" type="button" title="${escapeHtml(pinned ? t('unpinTab') : t('pinTab'))}" aria-label="${escapeHtml(pinned ? t('unpinTab') : t('pinTab'))}" data-tooltip="${escapeHtml(pinned ? t('unpinTab') : t('pinTab'))}" data-action="toggle-pin" data-tab-id="${tab.id}">${svgIcon(pinned ? 'pinFilled' : 'pin')}</button>
      ${state.showLater ? `<button class="soft-action" type="button" title="${escapeHtml(t('saveLater'))}" aria-label="${escapeHtml(t('saveLater'))}" data-tooltip="${escapeHtml(t('saveLater'))}" data-action="save-later" data-tab-id="${tab.id}">${svgIcon('bookmark')}</button>` : ''}
      <button class="soft-action" type="button" title="${escapeHtml(t('closeTab'))}" aria-label="${escapeHtml(t('closeTab'))}" data-tooltip="${escapeHtml(t('closeTab'))}" data-action="close-tab" data-tab-id="${tab.id}">${svgIcon('x')}</button>
    </div>
  `;
}

function iconText(domain) {
  const label = friendlyDomain(domain);
  if (label === 'GitHub') return 'GH';
  if (label === 'YouTube') return 'YT';
  if (label === 'Localhost') return '3k';
  return label.slice(0, 2).toUpperCase();
}

function colorForDomain(domain) {
  const label = friendlyDomain(domain).toLowerCase();
  if (label.includes('claude')) return 'c-orange';
  if (label.includes('x')) return 'c-black';
  if (label.includes('github')) return 'c-black';
  if (label.includes('gemini') || label.includes('google')) return 'c-white';
  if (label.includes('youtube')) return 'c-red';
  if (label.includes('localhost')) return 'c-purple';
  if (label.includes('kimi')) return 'c-blue';
  return colorFor(Math.abs(hashCode(domain)) % COLOR_CLASSES.length);
}

function hashCode(value) {
  return String(value).split('').reduce((hash, char) => ((hash << 5) - hash) + char.charCodeAt(0), 0);
}

function renderSaved() {
  const drawer = $('laterDrawer');
  drawer.hidden = !state.showLater;
  if (!state.showLater) return;

  $('drawerTitle').textContent = t('later');
  $('savedCount').textContent = t('savedCount', { count: state.saved.length });
  $('drawerAction').textContent = drawer.classList.contains('open') ? t('collapse') : t('expand');

  const list = $('savedList');
  if (state.saved.length === 0) {
    list.innerHTML = `<div class="later-item"><strong>${escapeHtml(t('noSavedTitle'))}</strong><small>${escapeHtml(t('noSavedBody'))}</small><span></span></div>`;
    return;
  }

  list.innerHTML = state.saved.slice(0, 3).map(item => `
    <div class="later-item">
      <strong class="truncate">${escapeHtml(item.title || item.url)}</strong>
      <small>${escapeHtml(friendlyDomain(getDomain(item.url)))} · ${escapeHtml(timeAgo(item.savedAt))}</small>
      <div class="later-actions">
        <button class="link-btn" type="button" data-action="open-saved" data-id="${escapeHtml(item.id)}">${escapeHtml(t('open'))}</button>
        <button class="link-btn" type="button" data-action="remove-saved" data-id="${escapeHtml(item.id)}">${escapeHtml(t('remove'))}</button>
      </div>
    </div>
  `).join('');
}

function renderSettings() {
  const panel = $('settingsPanel');
  if (!panel) return;
  panel.classList.toggle('open', state.settingsOpen);
  panel.setAttribute('aria-hidden', state.settingsOpen ? 'false' : 'true');

  $('settingsTitle').textContent = t('settings');
  $('nicknameLabel').textContent = t('nickname');
  $('languageLabel').textContent = t('language');
  $('dockTitle').textContent = t('dock');
  $('showLaterLabel').textContent = t('showLater');
  $('showLaterHelp').textContent = t('showLaterHelp');
  $('favoriteTitleInput').placeholder = t('namePlaceholder');
  $('favoriteUrlInput').placeholder = t('urlPlaceholder');
  $('favoriteAddBtn').textContent = t('add');

  const nameInput = $('profileNameInput');
  if (nameInput && document.activeElement !== nameInput) nameInput.value = state.profileName;
  const languageInput = $('languageInput');
  if (languageInput && document.activeElement !== languageInput) languageInput.value = state.language;
  const showLaterInput = $('showLaterInput');
  if (showLaterInput) showLaterInput.checked = state.showLater;

  const list = $('favoriteSettings');
  if (!list) return;
  list.innerHTML = state.favorites.map((favorite, index) => `
    <div class="favorite-setting" draggable="true" data-favorite-index="${index}">
      <span class="drag-handle" title="${escapeHtml(t('dragToSort'))}">${svgIcon('grip')}</span>
      ${favoriteIconMarkup(favorite, index, 28)}
      <div class="favorite-meta">
        <strong class="truncate">${escapeHtml(favorite.title)}</strong>
        <small class="truncate">${escapeHtml(favorite.url)}</small>
      </div>
      <button class="soft-action" type="button" title="${escapeHtml(index === 0 ? t('keepHome') : t('removeEntry'))}" data-action="remove-favorite" data-index="${index}" ${index === 0 ? 'disabled' : ''}>${svgIcon('x')}</button>
    </div>
  `).join('');
  hydrateFavicons(list);
}

function timeAgo(dateValue) {
  const then = new Date(dateValue);
  const diff = Date.now() - then.getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return '刚刚';
  if (mins < 60) return `${mins} 分钟前`;
  if (hours < 24) return `${hours} 小时前`;
  if (days === 1) return '昨天';
  return `${days} 天前`;
}

function findTab(id) {
  return state.tabs.find(tab => String(tab.id) === String(id));
}

async function openUrl(url) {
  if (!url) return;
  if (hasChromeTabs) {
    await chrome.tabs.create({ url });
  } else {
    window.open(url, '_blank', 'noopener');
  }
}

async function focusTab(tabId) {
  const tab = findTab(tabId);
  if (!tab) return;
  if (hasChromeTabs) {
    await chrome.tabs.update(tab.id, { active: true });
    if (tab.windowId) await chrome.windows.update(tab.windowId, { focused: true });
  }
}

async function closeTab(tabId) {
  const tab = findTab(tabId);
  if (!tab) return;
  if (hasChromeTabs) await chrome.tabs.remove(tab.id);
  state.tabs = state.tabs.filter(item => item.id !== tab.id);
  showToast(t('tabClosed'));
  await refresh();
}

async function closeGroup(domain) {
  const group = state.groups.find(item => item.domain === domain);
  if (!group) return;
  if (!confirm(t('confirmCloseGroup', { label: group.label, count: group.tabs.length }))) return;
  if (hasChromeTabs) await chrome.tabs.remove(group.tabs.map(tab => tab.id));
  state.tabs = state.tabs.filter(tab => getDomain(tab.url) !== domain);
  showToast(t('groupClosed', { label: group.label }));
  await refresh();
}

async function togglePin(tabId) {
  const tab = findTab(tabId);
  if (!tab) return;
  const nextPinned = !isPinned(tab);
  if (hasChromeTabs) {
    await chrome.tabs.update(tab.id, { pinned: nextPinned });
    state.pinnedUrls.delete(tab.url);
  } else if (nextPinned) {
    state.pinnedUrls.add(tab.url);
  } else {
    state.pinnedUrls.delete(tab.url);
  }
  tab.pinned = nextPinned;
  await saveLocalState();
  showToast(nextPinned ? t('pinTab') : t('unpinTab'));
  render();
}

async function saveForLater(tabId) {
  const tab = findTab(tabId);
  if (!tab) return;
  const exists = state.saved.some(item => item.url === tab.url);
  if (!exists) {
    state.saved.unshift({
      id: makeId(),
      title: cleanTitle(tab.title, tab.url, getDomain(tab.url)),
      url: tab.url,
      savedAt: new Date().toISOString(),
    });
    await saveLocalState();
  }
  showToast(exists ? t('savedExists') : t('savedDone'));
  renderSaved();
}

function makeId() {
  return globalThis.crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

async function dedupeAll() {
  const urls = duplicateUrls();
  const toClose = [];
  for (const url of urls) {
    const matches = getRealTabs().filter(tab => tab.url === url);
    const keep = matches.find(isPinned) || matches.find(tab => tab.active) || matches[0];
    for (const tab of matches) {
      if (tab.id !== keep.id) toClose.push(tab.id);
    }
  }
  if (toClose.length === 0) return;
  if (!confirm(t('confirmDedupe', { count: toClose.length }))) return;
  if (hasChromeTabs) await chrome.tabs.remove(toClose);
  state.tabs = state.tabs.filter(tab => !toClose.includes(tab.id));
  showToast(t('deduped', { count: toClose.length }));
  await refresh();
}

async function openFavorite(url) {
  await openUrl(url);
}

async function addFavorite() {
  const url = prompt('输入常用入口网址');
  if (!url) return;
  const normalized = normalizeUrl(url);
  const title = prompt('给这个入口起个名字', friendlyDomain(getDomain(normalized)) || normalized) || normalized;
  state.favorites.push({
    title,
    url: normalized,
    icon: initials(title),
    color: colorFor(state.favorites.length),
  });
  await saveLocalState();
  renderFavorites();
  renderSettings();
  showToast(t('favoriteAdded'));
}

async function addFavoriteFromForm(form) {
  const formData = new FormData(form);
  const rawUrl = String(formData.get('url') || '').trim();
  if (!rawUrl) return;
  const normalized = normalizeUrl(rawUrl);
  const rawTitle = String(formData.get('title') || '').trim();
  const title = rawTitle || friendlyDomain(getDomain(normalized)) || normalized;
  state.favorites.push({
    title,
    url: normalized,
    icon: initials(title),
    color: colorFor(state.favorites.length),
  });
  await saveLocalState();
  form.reset();
  renderFavorites();
  renderSettings();
  showToast(t('favoriteAdded'));
}

async function removeFavorite(index) {
  const numericIndex = Number(index);
  if (!Number.isInteger(numericIndex) || numericIndex < 0 || numericIndex >= state.favorites.length) return;
  if (numericIndex === 0) {
    showToast(t('homeKept'));
    return;
  }
  state.favorites.splice(numericIndex, 1);
  await saveLocalState();
  renderFavorites();
  renderSettings();
  showToast(t('favoriteRemoved'));
}

async function moveFavorite(fromIndex, toIndex) {
  if (!Number.isInteger(fromIndex) || !Number.isInteger(toIndex)) return;
  if (fromIndex === toIndex) return;
  if (fromIndex < 0 || toIndex < 0 || fromIndex >= state.favorites.length || toIndex >= state.favorites.length) return;

  const [favorite] = state.favorites.splice(fromIndex, 1);
  state.favorites.splice(toIndex, 0, favorite);
  await saveLocalState();
  renderFavorites();
  renderSettings();
}

async function updateProfileName(value) {
  const nextName = String(value || '').trim() || 'Leo';
  state.profileName = nextName.slice(0, 24);
  await saveLocalState();
  renderHeader();
  renderSettings();
}

async function updateLanguage(value) {
  state.language = I18N[value] ? value : 'zh-CN';
  await saveLocalState();
  render();
}

async function updateShowLater(checked) {
  state.showLater = Boolean(checked);
  await saveLocalState();
  render();
}

function normalizeUrl(value) {
  const trimmed = value.trim();
  if (/^(https?|chrome):\/\//.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

async function openSaved(id) {
  const item = state.saved.find(saved => saved.id === id);
  if (item) await openUrl(item.url);
}

async function removeSaved(id) {
  state.saved = state.saved.filter(item => item.id !== id);
  await saveLocalState();
  renderSaved();
  showToast(t('remove'));
}

function showToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('visible'), 1800);
}

async function refresh() {
  await fetchTabs();
  render();
}

function bindEvents() {
  document.addEventListener('click', async event => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;

    if (action === 'open-favorite') await openFavorite(target.dataset.url);
    if (action === 'add-favorite') await addFavorite();
    if (action === 'open-settings') {
      state.settingsOpen = true;
      renderSettings();
    }
    if (action === 'close-settings') {
      state.settingsOpen = false;
      renderSettings();
    }
    if (action === 'remove-favorite') await removeFavorite(target.dataset.index);
    if (action === 'focus-tab') await focusTab(target.dataset.tabId);
    if (action === 'close-tab') await closeTab(target.dataset.tabId);
    if (action === 'close-group') await closeGroup(target.dataset.domain);
    if (action === 'toggle-pin') await togglePin(target.dataset.tabId);
    if (action === 'save-later') await saveForLater(target.dataset.tabId);
    if (action === 'open-saved') await openSaved(target.dataset.id);
    if (action === 'remove-saved') await removeSaved(target.dataset.id);
  });

  document.addEventListener('dragstart', event => {
    const target = event.target.closest('[data-favorite-index]');
    if (!target) return;
    state.draggedFavoriteIndex = Number(target.dataset.favoriteIndex);
    target.classList.add('dragging');
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', String(state.draggedFavoriteIndex));
  });

  document.addEventListener('dragover', event => {
    const target = event.target.closest('[data-favorite-index]');
    if (!target || state.draggedFavoriteIndex === null) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    document.querySelectorAll('.drag-over').forEach(item => item.classList.remove('drag-over'));
    target.classList.add('drag-over');
  });

  document.addEventListener('drop', async event => {
    const target = event.target.closest('[data-favorite-index]');
    if (!target || state.draggedFavoriteIndex === null) return;
    event.preventDefault();
    const fromIndex = state.draggedFavoriteIndex;
    const toIndex = Number(target.dataset.favoriteIndex);
    state.draggedFavoriteIndex = null;
    clearDragState();
    await moveFavorite(fromIndex, toIndex);
  });

  document.addEventListener('dragend', () => {
    state.draggedFavoriteIndex = null;
    clearDragState();
  });

  $('dedupeAllBtn').addEventListener('click', dedupeAll);

  $('favoriteForm').addEventListener('submit', async event => {
    event.preventDefault();
    await addFavoriteFromForm(event.currentTarget);
  });

  $('profileNameInput').addEventListener('change', async event => {
    await updateProfileName(event.currentTarget.value);
    showToast(t('settingsSaved'));
  });

  $('languageInput').addEventListener('change', async event => {
    await updateLanguage(event.currentTarget.value);
    showToast(t('settingsSaved'));
  });

  $('showLaterInput').addEventListener('change', async event => {
    await updateShowLater(event.currentTarget.checked);
    showToast(t('settingsSaved'));
  });

  $('settingsPanel').addEventListener('click', event => {
    if (event.target === event.currentTarget) {
      state.settingsOpen = false;
      renderSettings();
    }
  });

  $('drawerToggle').addEventListener('click', () => {
    $('laterDrawer').classList.toggle('open');
    renderSaved();
  });

  $('tabFilters').addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    state.filter = button.dataset.filter;
    document.querySelectorAll('.segment').forEach(item => item.classList.toggle('active', item === button));
    renderTabs();
  });

  const searchInput = $('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', event => {
      state.query = event.target.value;
      renderTabs();
    });

    searchInput.addEventListener('keydown', async event => {
      if (event.key !== 'Enter') return;
      const value = event.target.value.trim();
      if (!value) return;
      if (looksLikeUrl(value)) await openUrl(normalizeUrl(value));
    });
  }

  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      searchInput?.focus();
    }
    if (event.key === 'Escape' && state.settingsOpen) {
      state.settingsOpen = false;
      renderSettings();
    }
  });

  if (hasChromeTabs) {
    chrome.tabs.onCreated.addListener(refresh);
    chrome.tabs.onRemoved.addListener(refresh);
    chrome.tabs.onUpdated.addListener(refresh);
  }
}

function clearDragState() {
  document.querySelectorAll('.dragging, .drag-over').forEach(item => {
    item.classList.remove('dragging', 'drag-over');
  });
}

function looksLikeUrl(value) {
  return /^(https?:\/\/|chrome:\/\/|localhost|\d+\.\d+\.\d+\.\d+|[\w-]+\.[\w.-]+)/i.test(value);
}

async function init() {
  await loadLocalState();
  await fetchTabs();
  bindEvents();
  render();
}

init().catch(error => {
  console.error('[tabloft] failed to initialize', error);
  showToast(t('initFailed'));
});
