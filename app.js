const state = {
  syncRange: 'delta',
  selectedConversationId: 'town-square',
  selectedSkill: 'daily-summary',
  selectedPanel: 'ai',
  timeFilter: 'all',
  channelPage: 1,
  dmPage: 1,
  activeTag: '',
  sidebarQuery: '',
  messageQuery: '',
  searchScope: 'current',
  loadedMessageCount: 8,
  claudeConnected: false,
  dimConfigured: false,
  syncProgress: 0,
  syncCount: 0,
  syncTimer: null,
  lastSyncAt: '未开始',
  sdkClient: null,
  mmConnected: false,
  mmConnectionError: '',
};

const conversations = {
  channels: [
    { id: 'town-square', type: 'channel', name: 'Town Square', handle: '#town-square', summary: '全员公告与日常消息', updatedAt: '09:45', unread: 3 },
    { id: 'release-war-room', type: 'channel', name: 'Release War Room', handle: '#release-war-room', summary: '发布窗口与回滚协作', updatedAt: '09:18', unread: 8 },
    { id: 'sre-alert', type: 'channel', name: 'SRE Alert', handle: '#sre-alert', summary: '告警、故障与恢复记录', updatedAt: '昨天', unread: 2 },
    { id: 'project-dim2', type: 'channel', name: 'Project DIM2', handle: '#project-dim2', summary: '日志产品设计与排期', updatedAt: '昨天', unread: 0 },
    { id: 'sales-cn', type: 'channel', name: 'Sales CN', handle: '#sales-cn', summary: '客户反馈与跟进结论', updatedAt: '周一', unread: 1 },
    { id: 'security-response', type: 'channel', name: 'Security Response', handle: '#security-response', summary: '漏洞响应与排查', updatedAt: '周一', unread: 4 },
    { id: 'product-sync', type: 'channel', name: 'Product Sync', handle: '#product-sync', summary: '需求评审与产品决策', updatedAt: '上周', unread: 0 },
  ],
  dms: [
    { id: 'dm-chen', type: 'dm', name: '陈涛', handle: '@chentao', summary: '同步接口字段确认', updatedAt: '10:02', unread: 0 },
    { id: 'dm-lisa', type: 'dm', name: 'Lisa', handle: '@lisa', summary: '导出格式与标记逻辑', updatedAt: '09:36', unread: 1 },
    { id: 'dm-opsbot', type: 'dm', name: 'Ops Bot', handle: '@opsbot', summary: '备份任务完成通知', updatedAt: '昨天', unread: 0 },
    { id: 'dm-gary', type: 'dm', name: 'Gary', handle: '@gary', summary: '客户群同步策略', updatedAt: '周三', unread: 0 },
    { id: 'dm-mei', type: 'dm', name: '美玲', handle: '@meiling', summary: '标签查询交互', updatedAt: '周三', unread: 2 },
    { id: 'dm-ryan', type: 'dm', name: 'Ryan', handle: '@ryan', summary: 'Markdown 渲染细节', updatedAt: '上周', unread: 0 },
  ],
};

const messagesByConversation = {
  'town-square': [
    { id: 'ts-1', author: 'System', nickname: 'S', color: '#4b5a84', time: '08:14', content: '你加入了团队，后续同步的消息将自动按 **Markdown** 落地到本地。' },
    { id: 'ts-2', author: 'name404', nickname: 'N', color: '#22a06b', time: '08:15', content: '你好\n\n这周需要把 `mattermost聊天记录工具-AI版` 的原型先做出来。' },
    { id: 'ts-3', author: '产品助手', nickname: '产', color: '#6c5ce7', time: '08:39', content: '> 需求优先级\n> 1. 右下角同步浮层\n> 2. 左侧固定消息记录\n> 3. 右侧 AI / Skills / 经验库\n\n请今天给出一版高保真原型。' },
    { id: 'ts-4', author: 'name404', nickname: 'N', color: '#22a06b', time: '08:55', badge: '16:7:40:47', content: '收到，我会把同步状态、最后时间和数量做成默认折叠卡片。' },
    { id: 'ts-5', author: '设计同学', nickname: '设', color: '#0ea5e9', time: '09:02', content: '右侧第一个 tab 直接走本地 AI，连接成功后打开终端窗口。' },
    { id: 'ts-6', author: 'name404', nickname: 'N', color: '#22a06b', time: '09:11', content: '我放一张风格参考图，主视觉尽量贴近。', image: 'static/参考UI.png' },
    { id: 'ts-7', author: 'AI 记录员', nickname: 'A', color: '#f97316', time: '09:19', content: '原型建议补充：\n\n```ts\ninterface SyncState {\n  configured: boolean\n  progress: number\n  lastSyncAt: string\n}\n```' },
    { id: 'ts-8', author: '运维同学', nickname: '运', color: '#ef4444', time: '09:45', content: '今天 14:00 有发版窗口，请重点关注 `release-war-room` 的异常消息。' },
    { id: 'ts-9', author: 'name404', nickname: 'N', color: '#22a06b', time: '昨天 17:23', content: '补充历史记录测试：向上翻页应该优先加载本地 SQLite 的消息。' },
    { id: 'ts-10', author: '设计同学', nickname: '设', color: '#0ea5e9', time: '昨天 17:41', content: '搜索区需要支持当前会话和全局切换，经验库支持按 tag 检索。' },
  ],
  'release-war-room': [
    { id: 'rw-1', author: 'SRE 值班', nickname: 'S', color: '#ef4444', time: '09:06', content: '**告警**：发布后 API 网关 5xx 峰值上升到 7.2%。' },
    { id: 'rw-2', author: '后端负责人', nickname: '后', color: '#8b5cf6', time: '09:08', content: '先做回滚预案，同时检查新版本里缓存键是否缺了租户前缀。' },
    { id: 'rw-3', author: 'name404', nickname: 'N', color: '#22a06b', time: '09:12', content: '建议后面给 Skill 增加一个“发版问题复盘提炼”。' },
    { id: 'rw-4', author: 'SRE 值班', nickname: 'S', color: '#ef4444', time: '09:18', content: '问题定位完成：缓存键遗漏 `env` 字段，已临时热修复。' },
  ],
  'sre-alert': [
    { id: 'sa-1', author: 'Ops Bot', nickname: 'O', color: '#64748b', time: '昨天 19:22', content: '数据库备份任务成功，耗时 `08m 12s`。' },
    { id: 'sa-2', author: 'SRE 值班', nickname: 'S', color: '#ef4444', time: '昨天 19:45', content: '检查到日志平台磁盘使用率 86%，需要本周清理历史附件。' },
  ],
  'project-dim2': [{ id: 'pd-1', author: 'PM', nickname: 'P', color: '#0ea5e9', time: '昨天 15:12', content: '本期里程碑：\n\n- 原型确认\n- Mattermost 同步接入\n- AI 结论沉淀\n- Windows 打包' }],
  'sales-cn': [{ id: 'sc-1', author: '销售支持', nickname: '销', color: '#f59e0b', time: '周一 10:16', content: '客户希望支持按群聊和日期范围导出 Markdown 聊天副本。' }],
  'security-response': [{ id: 'sr-1', author: '安全团队', nickname: '安', color: '#dc2626', time: '周一 09:06', content: '新增一个标签建议：`漏洞响应`，方便后续经验项归档。' }],
  'product-sync': [{ id: 'ps-1', author: '产品负责人', nickname: '产', color: '#2563eb', time: '上周 11:00', content: '后端第二阶段优先先走 Mattermost Token 方式，用户名密码后补。' }],
  'dm-chen': [{ id: 'dc-1', author: '陈涛', nickname: '陈', color: '#0f766e', time: '10:02', content: '你先把消息搜索接口契约定一下，我来对接 SQLite 查询。' }],
  'dm-lisa': [{ id: 'dl-1', author: 'Lisa', nickname: 'L', color: '#be185d', time: '09:36', content: 'tag 查询最好支持多标签组合，不过原型阶段单标签先够了。' }],
  'dm-opsbot': [{ id: 'do-1', author: 'Ops Bot', nickname: 'O', color: '#64748b', time: '昨天 22:12', content: '归档任务完成，共写入 12839 条消息到本地索引。' }],
  'dm-gary': [{ id: 'dg-1', author: 'Gary', nickname: 'G', color: '#1d4ed8', time: '周三 16:28', content: '客户演示时只需要静态原型，先别接真实后端。' }],
  'dm-mei': [{ id: 'dm-1', author: '美玲', nickname: '美', color: '#9333ea', time: '周三 11:18', content: '记得右侧加入技能选择区，不然 AI 只是普通聊天面板。' }],
  'dm-ryan': [{ id: 'dr-1', author: 'Ryan', nickname: 'R', color: '#334155', time: '上周 20:05', content: 'Markdown 渲染里至少要支持：**粗体**、列表、代码块、引用、图片。' }],
};

const baseInsights = [
  { id: 'insight-1', title: '发布窗口异常的直接原因已被确认', type: 'summary', conversationId: 'release-war-room', tags: ['发布', '故障', '缓存'], body: '09:06 到 09:18 的聊天记录表明，发布后 5xx 上升的主因是缓存键缺失 `env` 字段。团队已完成热修复，建议把缓存键校验加入发布前检查清单。' },
  { id: 'insight-2', title: 'QA：为什么原型阶段先做 URL + Token', type: 'qa', conversationId: 'project-dim2', tags: ['登录', 'Mattermost', '接入'], body: '问：为什么不先做用户名密码登录？\n答：因为 URL + Token 接入实现最小、最稳，适合快速联调本地 Mattermost 服务，后续再补完整登录态。' },
  { id: 'insight-3', title: '经验项：同步入口用折叠浮层更清晰', type: 'experience', conversationId: 'town-square', tags: ['原型', '同步', '经验'], body: '经验：将 DIM 配置和同步进度收拢到右下角固定浮层，既保留引导，又不占用左侧消息导航空间。' },
];

const elements = {
  channelList: document.getElementById('channelList'),
  dmList: document.getElementById('dmList'),
  channelCount: document.getElementById('channelCount'),
  dmCount: document.getElementById('dmCount'),
  moreChannels: document.getElementById('moreChannels'),
  moreDMs: document.getElementById('moreDMs'),
  sidebarSearch: document.getElementById('sidebarSearch'),
  conversationTitle: document.getElementById('conversationTitle'),
  conversationMeta: document.getElementById('conversationMeta'),
  messageList: document.getElementById('messageList'),
  loadHistory: document.getElementById('loadHistory'),
  messageSearch: document.getElementById('messageSearch'),
  searchScope: document.getElementById('searchScope'),
  searchHint: document.getElementById('searchHint'),
  syncModal: document.getElementById('syncModal'),
  closeSyncModal: document.getElementById('closeSyncModal'),
  syncDock: document.getElementById('syncDock'),
  dockConfigState: document.getElementById('dockConfigState'),
  dockSyncStatus: document.getElementById('dockSyncStatus'),
  dockSyncCount: document.getElementById('dockSyncCount'),
  dockProgressBar: document.getElementById('dockProgressBar'),
  syncDescription: document.getElementById('syncDescription'),
  syncStatusText: document.getElementById('syncStatusText'),
  syncPercent: document.getElementById('syncPercent'),
  syncProgressBar: document.getElementById('syncProgressBar'),
  lastSyncInfo: document.getElementById('lastSyncInfo'),
  syncCountInfo: document.getElementById('syncCountInfo'),
  testDimBtn: document.getElementById('testDimBtn'),
  startSyncBtn: document.getElementById('startSyncBtn'),
  skillTarget: document.getElementById('skillTarget'),
  runSkillBtn: document.getElementById('runSkillBtn'),
  insightList: document.getElementById('insightList'),
  insightTags: document.getElementById('insightTags'),
  tagSearch: document.getElementById('tagSearch'),
  aiStatusBadge: document.getElementById('aiStatusBadge'),
  claudeStateText: document.getElementById('claudeStateText'),
  claudeConversationHint: document.getElementById('claudeConversationHint'),
  connectLocalAiBtn: document.getElementById('connectLocalAiBtn'),
  panelTabs: document.getElementById('panelTabs'),
  terminalOverlay: document.getElementById('terminalOverlay'),
  closeTerminalBtn: document.getElementById('closeTerminalBtn'),
  terminalConversationHint: document.getElementById('terminalConversationHint'),
  mmUrl: document.getElementById('mmUrl'),
  mmToken: document.getElementById('mmToken'),
};

let generatedInsights = [];

function escapeHtml(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function inlineMarkdown(text) {
  let html = escapeHtml(text);
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return html;
}

function renderMarkdown(markdown) {
  const lines = markdown.split('\n');
  const parts = [];
  let inList = false;
  let inCode = false;

  const closeList = () => {
    if (inList) {
      parts.push('</ul>');
      inList = false;
    }
  };

  for (const line of lines) {
    if (line.startsWith('```')) {
      closeList();
      if (inCode) {
        parts.push('</code></pre>');
        inCode = false;
      } else {
        parts.push('<pre><code>');
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      parts.push(`${escapeHtml(line)}\n`);
      continue;
    }
    if (!line.trim()) {
      closeList();
      continue;
    }
    if (line.startsWith('- ')) {
      if (!inList) {
        parts.push('<ul>');
        inList = true;
      }
      parts.push(`<li>${inlineMarkdown(line.slice(2))}</li>`);
      continue;
    }
    closeList();
    if (line.startsWith('> ')) {
      parts.push(`<blockquote>${inlineMarkdown(line.slice(2))}</blockquote>`);
      continue;
    }
    parts.push(`<p>${inlineMarkdown(line)}</p>`);
  }

  closeList();
  if (inCode) parts.push('</code></pre>');
  return parts.join('');
}

function getConversationById(id) {
  return [...conversations.channels, ...conversations.dms].find((item) => item.id === id);
}

function getConversationMessages(id) {
  return messagesByConversation[id] || [];
}

function filterConversations(items) {
  if (!state.sidebarQuery) return items;
  const query = state.sidebarQuery.toLowerCase();
  return items.filter((item) => `${item.name} ${item.handle} ${item.summary}`.toLowerCase().includes(query));
}

function renderNavList() {
  const filteredChannels = filterConversations(conversations.channels);
  const filteredDMs = filterConversations(conversations.dms);
  elements.channelCount.textContent = String(filteredChannels.length);
  elements.dmCount.textContent = String(filteredDMs.length);

  const renderItems = (items, page) => items.slice(0, page * 5).map((item) => {
    const active = item.id === state.selectedConversationId ? 'active' : '';
    const iconText = item.type === 'channel' ? '#' : item.name.slice(0, 1);
    const unread = item.unread ? `<span class="message-badge">${item.unread}</span>` : `<span class="nav-meta">${item.updatedAt}</span>`;
    return `
      <button class="nav-item ${active}" data-conversation-id="${item.id}">
        <span class="nav-icon">${iconText}</span>
        <span class="nav-text">
          <strong>${item.name}</strong>
          <span>${item.summary}</span>
        </span>
        ${unread}
      </button>
    `;
  }).join('');

  elements.channelList.innerHTML = renderItems(filteredChannels, state.channelPage);
  elements.dmList.innerHTML = renderItems(filteredDMs, state.dmPage);
  elements.moreChannels.style.display = filteredChannels.length > state.channelPage * 5 ? 'block' : 'none';
  elements.moreDMs.style.display = filteredDMs.length > state.dmPage * 5 ? 'block' : 'none';
}

function matchesTimeFilter(message) {
  if (state.timeFilter === 'all') return true;
  if (state.timeFilter === 'today') return !message.time.includes('昨天') && !message.time.includes('周') && !message.time.includes('上周');
  if (state.timeFilter === '3d') return !message.time.includes('上周');
  if (state.timeFilter === '7d') return !message.time.includes('上周');
  return true;
}

function getSearchResults() {
  const query = state.messageQuery.trim().toLowerCase();
  if (!query) return null;
  const scopes = state.searchScope === 'all' ? [...conversations.channels, ...conversations.dms].map((item) => item.id) : [state.selectedConversationId];
  const matches = [];
  scopes.forEach((conversationId) => {
    getConversationMessages(conversationId).forEach((message) => {
      if (`${message.author} ${message.content}`.toLowerCase().includes(query)) matches.push({ conversationId, message });
    });
  });
  return matches;
}

function renderMessages() {
  const conversation = getConversationById(state.selectedConversationId);
  const allMessages = getConversationMessages(state.selectedConversationId).filter(matchesTimeFilter);
  const visibleMessages = allMessages.slice(-state.loadedMessageCount);
  const searchResults = getSearchResults();
  const hasQuery = Boolean(state.messageQuery.trim());

  elements.conversationTitle.textContent = conversation?.name || '未选择会话';
  elements.conversationMeta.textContent = `${conversation?.type === 'dm' ? '私聊' : '频道'} · ${allMessages.length} 条已同步消息`;
  elements.claudeConversationHint.textContent = conversation?.name || '未选择会话';
  elements.terminalConversationHint.textContent = conversation?.name || '未选择会话';

  if (hasQuery) {
    const count = searchResults ? searchResults.length : 0;
    elements.searchHint.classList.remove('hidden');
    elements.searchHint.textContent = state.searchScope === 'all' ? `全局搜索命中 ${count} 条消息，当前中间区仍展示所选会话。` : `当前会话搜索命中 ${count} 条消息。`;
  } else {
    elements.searchHint.classList.add('hidden');
    elements.searchHint.textContent = '';
  }

  elements.messageList.innerHTML = visibleMessages.map((message) => `
    <article class="message-group">
      <div class="avatar" style="background:${message.color}">${message.nickname}</div>
      <div>
        <div class="message-header">
          <span class="message-author">${message.author}</span>
          <span class="message-time">${message.time}</span>
          ${message.badge ? `<span class="message-badge">${message.badge}</span>` : ''}
        </div>
        <div class="message-content">${renderMarkdown(message.content)}</div>
        ${message.image ? `<div class="message-attachment"><img src="${message.image}" alt="attachment"></div>` : ''}
      </div>
    </article>
  `).join('');
}

function getAllInsightItems() {
  return [...generatedInsights, ...baseInsights];
}

function renderSkillTargets() {
  const options = [...conversations.channels, ...conversations.dms].map((item) => `<option value="${item.id}" ${item.id === state.selectedConversationId ? 'selected' : ''}>${item.name}</option>`).join('');
  elements.skillTarget.innerHTML = `<option value="all">全部会话</option>${options}`;
}

function collectTags() {
  const tags = new Set();
  getAllInsightItems().forEach((item) => item.tags.forEach((tag) => tags.add(tag)));
  return [...tags];
}

function renderInsights() {
  const keyword = elements.tagSearch.value.trim().toLowerCase();
  const filtered = getAllInsightItems().filter((item) => {
    const tagMatch = !state.activeTag || item.tags.includes(state.activeTag);
    const keywordMatch = !keyword || item.tags.some((tag) => tag.toLowerCase().includes(keyword)) || item.title.toLowerCase().includes(keyword);
    return tagMatch && keywordMatch;
  });

  elements.insightTags.innerHTML = collectTags().map((tag) => `<button class="tag ${state.activeTag === tag ? 'active' : ''}" data-tag="${tag}">${tag}</button>`).join('');
  elements.insightList.innerHTML = filtered.map((item) => {
    const conversation = item.conversationId === 'all' ? { name: '全部会话' } : getConversationById(item.conversationId);
    return `
      <article class="insight-card">
        <h4>${item.title}</h4>
        <div class="insight-meta">
          <span class="insight-type">${item.type.toUpperCase()}</span>
          <span class="insight-type">${conversation?.name || '未指定会话'}</span>
          ${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <div class="message-content">${renderMarkdown(item.body)}</div>
      </article>
    `;
  }).join('');
}

function updateSyncDescription() {
  const map = {
    delta: '同步模式：差量同步',
    '6m': '同步模式：最近半年',
    '1y': '同步模式：最近一年',
    all: '同步模式：全部聊天',
  };
  elements.syncDescription.textContent = map[state.syncRange];
}

function nowTimeString() {
  const now = new Date();
  return `今天 ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
}

function updateSyncUI() {
  elements.syncPercent.textContent = `${state.syncProgress}%`;
  elements.syncProgressBar.style.width = `${state.syncProgress}%`;
  elements.syncCountInfo.textContent = `累计同步消息：${state.syncCount.toLocaleString()} 条`;
  elements.lastSyncInfo.textContent = `最后同步：${state.lastSyncAt}`;

  elements.dockSyncStatus.textContent = state.dimConfigured ? elements.syncStatusText.textContent : '待配置 DIM';
  elements.dockSyncCount.textContent = `${state.syncCount.toLocaleString()} 条`;
  elements.dockProgressBar.style.width = `${state.syncProgress}%`;
  elements.dockConfigState.textContent = state.dimConfigured ? '已配置' : '待配置';
  elements.dockConfigState.className = `dock-pill ${state.dimConfigured ? 'success' : 'warning'}`;
}

function updateAiState() {
  elements.aiStatusBadge.textContent = state.claudeConnected ? '已连接' : '未连接';
  elements.claudeStateText.textContent = state.claudeConnected ? '已连接，终端已打开' : '点击打开本地终端';
}

function openSyncModal() {
  elements.syncModal.classList.remove('hidden');
  elements.syncModal.classList.add('visible');
}

function closeSyncModal() {
  elements.syncModal.classList.remove('visible');
  elements.syncModal.classList.add('hidden');
}

function runMockSync() {
  if (state.syncTimer) clearInterval(state.syncTimer);
  state.syncProgress = 0;
  state.syncCount = 0;
  updateSyncUI();
  elements.syncStatusText.textContent = '正在同步消息到本地...';
  updateSyncUI();

  const rangeCountMap = { delta: 248, '6m': 18234, '1y': 52672, all: 124981 };
  const total = rangeCountMap[state.syncRange];

  state.syncTimer = setInterval(() => {
    const step = Math.floor(Math.random() * 18) + 8;
    state.syncProgress = Math.min(100, state.syncProgress + step);
    state.syncCount = Math.round((total * state.syncProgress) / 100);
    updateSyncUI();

    if (state.syncProgress >= 100) {
      clearInterval(state.syncTimer);
      state.syncTimer = null;
      state.syncCount = total;
      state.lastSyncAt = nowTimeString();
      elements.syncStatusText.textContent = '同步完成，可浏览本地聊天记录';
      updateSyncUI();
    }
  }, 420);
}

function mapRemoteConversation(channel) {
  const isDM = channel.type === 'D' || channel.type === 'G';
  const name = channel.display_name || channel.name || channel.id;
  return {
    id: channel.id,
    type: isDM ? 'dm' : 'channel',
    name,
    handle: isDM ? `@${name}` : `#${channel.name || name}`,
    summary: channel.purpose || channel.header || '来自 Mattermost API 的会话',
    updatedAt: '刚刚',
    unread: 0,
  };
}

function mapRemotePost(post) {
  const time = new Date(post.create_at || Date.now());
  return {
    id: post.id,
    author: post.user_id || 'Mattermost User',
    nickname: 'M',
    color: '#1f4fd7',
    time: `${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}`,
    content: post.message || '(空消息)',
  };
}

async function fetchConversationMessages(conversationId, page = 0) {
  if (!state.sdkClient) return;
  const postsResp = await state.sdkClient.getPostsForChannel(conversationId, page, 30);
  const ordered = (postsResp.order || []).slice().reverse();
  messagesByConversation[conversationId] = ordered
    .map((postId) => postsResp.posts?.[postId])
    .filter(Boolean)
    .map(mapRemotePost);
}

async function hydrateFromMattermost() {
  if (!state.sdkClient) throw new Error('SDK 客户端未初始化');
  const me = await state.sdkClient.getMe();
  const teams = await state.sdkClient.getTeamsForUser(me.id);
  const team = teams?.[0];
  if (!team) throw new Error('当前用户没有可用团队');

  const channels = await state.sdkClient.getChannelsForTeamForUser(me.id, team.id, 0, 60);
  const dms = await state.sdkClient.getDirectMessageChannels(me.id);

  conversations.channels = (channels || []).filter((item) => item.type !== 'D' && item.type !== 'G').map(mapRemoteConversation);
  conversations.dms = (dms || []).map(mapRemoteConversation);

  const firstConversation = conversations.channels[0] || conversations.dms[0];
  if (!firstConversation) throw new Error('没有可展示的会话');
  state.selectedConversationId = firstConversation.id;
  await fetchConversationMessages(firstConversation.id, 0);
}

function updateConnectionBadge() {
  elements.dockConfigState.textContent = state.mmConnected ? '已连接' : '待配置';
  elements.dockConfigState.className = `dock-pill ${state.mmConnected ? 'success' : 'warning'}`;
}

function openTerminalMock() {
  state.claudeConnected = true;
  updateAiState();
  elements.terminalOverlay.classList.remove('hidden');
}

function renderPanels() {
  document.querySelectorAll('[data-panel-tab]').forEach((button) => {
    button.classList.toggle('active', button.dataset.panelTab === state.selectedPanel);
  });
  document.querySelectorAll('[data-panel]').forEach((panel) => {
    panel.classList.toggle('active', panel.dataset.panel === state.selectedPanel);
  });
}

function generateInsight() {
  const target = elements.skillTarget.value;
  const timeframe = document.getElementById('skillTimeframe').value;
  const targetConversation = target === 'all' ? { name: '全部会话' } : getConversationById(target);
  const templates = {
    'daily-summary': { title: `总结：${targetConversation.name} 在 ${timeframe} 的聊天重点`, type: 'summary', tags: ['总结', '重点', '聊天分析'], body: `结论：${targetConversation.name} 的主要讨论集中在同步策略、消息检索和经验沉淀。建议优先落地“URL + Token 登录”、“本地 Markdown 渲染”、“按 tag 查询经验库”。` },
    'channel-window': { title: `窗口分析：${targetConversation.name} 在 ${timeframe} 的问题演进`, type: 'summary', tags: ['时间段', '复盘', '追踪'], body: '在选定时间段内，消息从问题确认逐步收敛到解决方案。可以把涉及人、决策点、风险项自动提取成摘要卡片。' },
    'qa-extract': { title: `QA 提炼：${targetConversation.name}`, type: 'qa', tags: ['QA', '问答', '沉淀'], body: '问：同步历史消息时应该优先读哪里？\n答：优先读取本地数据库中的已归档消息，再按需向远端补齐更老的数据。' },
    'experience-extract': { title: `经验项：${targetConversation.name}`, type: 'experience', tags: ['经验', '最佳实践', '同步'], body: '经验：先把消息浏览、搜索、经验沉淀做成稳定的本地只读能力，再接入复杂的实时同步与 AI 自动解析，实施风险最小。' },
  };
  generatedInsights.unshift({ id: `generated-${Date.now()}`, conversationId: target, ...templates[state.selectedSkill] });
  state.selectedPanel = 'library';
  renderPanels();
  renderInsights();
}

function bindEvents() {
  elements.moreChannels.addEventListener('click', () => {
    state.channelPage += 1;
    renderNavList();
  });

  elements.moreDMs.addEventListener('click', () => {
    state.dmPage += 1;
    renderNavList();
  });

  elements.sidebarSearch.addEventListener('input', (event) => {
    state.sidebarQuery = event.target.value;
    state.channelPage = 1;
    state.dmPage = 1;
    renderNavList();
  });

  document.addEventListener('click', (event) => {
    const conversationButton = event.target.closest('[data-conversation-id]');
    if (conversationButton) {
      state.selectedConversationId = conversationButton.dataset.conversationId;
      state.loadedMessageCount = 8;
      Promise.resolve(fetchConversationMessages(state.selectedConversationId)).finally(() => {
        renderNavList();
        renderMessages();
        renderSkillTargets();
      });
      return;
    }

    const syncButton = event.target.closest('[data-range]');
    if (syncButton && syncButton.closest('#syncRangeGroup')) {
      state.syncRange = syncButton.dataset.range;
      document.querySelectorAll('#syncRangeGroup .chip').forEach((button) => button.classList.toggle('active', button === syncButton));
      updateSyncDescription();
      return;
    }

    const filterButton = event.target.closest('[data-filter]');
    if (filterButton) {
      state.timeFilter = filterButton.dataset.filter;
      document.querySelectorAll('#timeFilters .filter-pill').forEach((button) => button.classList.toggle('active', button === filterButton));
      renderMessages();
      return;
    }

    const skillButton = event.target.closest('[data-skill]');
    if (skillButton) {
      state.selectedSkill = skillButton.dataset.skill;
      document.querySelectorAll('#skillGrid .skill-item').forEach((button) => button.classList.toggle('active', button === skillButton));
      return;
    }

    const panelButton = event.target.closest('[data-panel-tab]');
    if (panelButton) {
      state.selectedPanel = panelButton.dataset.panelTab;
      renderPanels();
      return;
    }

    const tagButton = event.target.closest('[data-tag]');
    if (tagButton) {
      state.activeTag = state.activeTag === tagButton.dataset.tag ? '' : tagButton.dataset.tag;
      renderInsights();
    }
  });

  elements.loadHistory.addEventListener('click', () => {
    state.loadedMessageCount += 4;
    renderMessages();
  });

  elements.messageSearch.addEventListener('input', (event) => {
    state.messageQuery = event.target.value;
    renderMessages();
  });

  elements.searchScope.addEventListener('change', (event) => {
    state.searchScope = event.target.value;
    renderMessages();
  });

  elements.runSkillBtn.addEventListener('click', generateInsight);
  elements.tagSearch.addEventListener('input', renderInsights);
  elements.syncDock.addEventListener('click', openSyncModal);
  elements.closeSyncModal.addEventListener('click', closeSyncModal);

  elements.testDimBtn.addEventListener('click', () => {
    const hasSdk = typeof window.MattermostApiClient === 'function';
    const url = elements.mmUrl.value.trim();
    const token = elements.mmToken.value.trim();
    state.dimConfigured = Boolean(url && token);
    state.mmConnected = false;
    state.mmConnectionError = '';

    if (!hasSdk) {
      elements.syncStatusText.textContent = 'SDK 未加载，无法连接';
      updateSyncUI();
      updateConnectionBadge();
      return;
    }

    if (!state.dimConfigured) {
      elements.syncStatusText.textContent = 'DIM 信息不完整';
      updateSyncUI();
      updateConnectionBadge();
      return;
    }

    state.sdkClient = new window.MattermostApiClient(url, token);
    elements.syncStatusText.textContent = '正在验证 Mattermost 连接...';
    updateSyncUI();

    hydrateFromMattermost()
      .then(() => {
        state.mmConnected = true;
        elements.syncStatusText.textContent = '连接成功，已通过 SDK 拉取会话和消息';
        renderNavList();
        renderMessages();
        renderSkillTargets();
      })
      .catch((error) => {
        state.mmConnected = false;
        state.mmConnectionError = error.message;
        elements.syncStatusText.textContent = `连接失败：${error.message}`;
      })
      .finally(() => {
        updateConnectionBadge();
        updateSyncUI();
      });
  });

  elements.startSyncBtn.addEventListener('click', () => {
    if (!state.dimConfigured) {
      elements.syncStatusText.textContent = '请先点击“检测连接”确认 DIM 信息';
      updateSyncUI();
      return;
    }
    runMockSync();
  });

  elements.connectLocalAiBtn.addEventListener('click', openTerminalMock);
  elements.closeTerminalBtn.addEventListener('click', () => {
    elements.terminalOverlay.classList.add('hidden');
  });
}

function init() {
  renderNavList();
  renderMessages();
  renderSkillTargets();
  renderInsights();
  updateSyncDescription();
  updateSyncUI();
  updateAiState();
  renderPanels();
  bindEvents();
}

init();
