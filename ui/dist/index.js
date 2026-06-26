(function() {
  /* ===== 版本信息 ===== */
  var PLUGIN_VERSION = "0.12.5";           // 当前插件版本
  var MIN_HOST_VERSION = "0.9.0";         // 最低兼容的宿主版本
  var PLUGIN_ID = "chuanmen";             // 插件标识

  /* ===== 版本检查工具 ===== */
  /**
   * 比较两个版本号
   * @param {string} v1 - 版本号1，如 "0.9.1"
   * @param {string} v2 - 版本号2，如 "0.9.0"
   * @returns {number} - 1: v1>v2, 0: v1=v2, -1: v1<v2
   */
  function compareVersions(v1, v2) {
    var parts1 = v1.split('.');
    var parts2 = v2.split('.');
    var len = Math.max(parts1.length, parts2.length);
    for (var i = 0; i < len; i++) {
      var num1 = parseInt(parts1[i] || '0', 10);
      var num2 = parseInt(parts2[i] || '0', 10);
      if (num1 > num2) return 1;
      if (num1 < num2) return -1;
    }
    return 0;
  }

  /**
   * 检查宿主版本兼容性
   * @param {string} hostVersion - 宿主版本号
   * @returns {boolean} - 是否兼容
   */
  function checkVersionCompatibility(hostVersion) {
    if (!hostVersion) {
      console.warn('[' + PLUGIN_ID + '] 无法获取宿主版本号');
      return true; // 无法获取时默认允许运行
    }
    var result = compareVersions(hostVersion, MIN_HOST_VERSION);
    if (result < 0) {
      console.error('[' + PLUGIN_ID + '] 版本不兼容：宿主版本 ' + hostVersion + ' 低于最低要求 ' + MIN_HOST_VERSION);
      return false;
    }
    console.log('[' + PLUGIN_ID + '] 版本检查通过：' + PLUGIN_VERSION + ' @ 宿主 ' + hostVersion);
    return true;
  }

  /* ===== 初始化检查 ===== */
  var QP = window.QwenPaw;
  if (!QP || !QP.host || !QP.host.React) {
    console.error('[' + PLUGIN_ID + '] 初始化失败：QwenPaw 环境未就绪');
    return;
  }

  // 版本兼容性检查（静默模式，不打印错误）
  var hostVersion = QP.host && QP.host.version ? QP.host.version : (QP.version || null);
  if (hostVersion && compareVersions(hostVersion, MIN_HOST_VERSION) < 0) {
    console.warn('[' + PLUGIN_ID + '] 宿主版本 ' + hostVersion + ' 低于最低要求 ' + MIN_HOST_VERSION);
  }

  var React = QP.host.React;
  var e = React.createElement;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useRef = React.useRef;

  /* ===== 国际化 (i18n) v0.10.4 ===== */
  // 动态检测语言，响应系统语言变化
  function getLang() {
    var lang = navigator.language || navigator.userLanguage || 'zh-CN';
    return lang.toLowerCase().startsWith('zh');
  }
  
  var T = {
    leftUnselected: '左:未选',
    midUnselected: '中:未选',
    rightNative: '右:原生',
    expandAll: '展开全部',
    collapseAll: '收起全部',
    unlockAll: '解锁全部',
    chat: '💬 聊天',
    file: ' 文件',
    msg: ' 消息',
    like: ' 点赞',
    follow: '❤️ 关注',
    expandLeft: '▶ 展开',
    expandMid: '▶ 展开',
    selectAgent: '选择智能体',
    selectDesc: '从系统智能体中选择一个开始对话',
    selectPlaceholder: '-- 请选择 --',
    lockAndStart: '🔒 锁定并开始',
    loading: '加载中...',
    loadFailed: '加载智能体列表失败',
    searchFile: '🔍 搜索文件名...',
    retry: '重试',
    noFiles: '暂无文件',
    fileName: '文件名',
    fileSize: '大小',
    fileDate: '修改时间',
    download: '下载',
    searchMsg: '搜索消息...',
    send: '发送',
    edit: '编辑',
    delete: '删除',
    save: '保存',
    cancel: '取消',
    noMessages: '暂无消息',
    addMessage: '添加消息',
    inputPlaceholder: '输入消息...',
    sending: '发送中...',
    stop: '停止',
    voiceStart: '🎤 语音',
    voiceStop: '⏹ 停止',
    release: '释放',
    scanQR: '扫码加入',
    support: '支持作者',
    hideMenu: '隐藏菜单',
    showMenu: '显示菜单',
    
    // 英文版本
    leftUnselected_en: 'L:None',
    midUnselected_en: 'M:None',
    rightNative_en: 'R:Native',
    expandAll_en: 'Expand All',
    collapseAll_en: 'Collapse All',
    unlockAll_en: 'Unlock All',
    chat_en: '💬 Chat',
    file_en: ' File',
    msg_en: ' Msg',
    like_en: ' Like',
    follow_en: '❤️ Follow',
    selectAgent_en: 'Select Agent',
    selectDesc_en: 'Select an agent to start',
    selectPlaceholder_en: '-- Select --',
    lockAndStart_en: '🔒 Lock & Start',
    loading_en: 'Loading...',
    loadFailed_en: 'Failed to load agents',
    searchFile_en: '🔍 Search files...',
    retry_en: 'Retry',
    noFiles_en: 'No files',
    fileName_en: 'Name',
    fileSize_en: 'Size',
    fileDate_en: 'Date',
    download_en: 'Download',
    searchMsg_en: 'Search messages...',
    send_en: 'Send',
    edit_en: 'Edit',
    delete_en: 'Delete',
    save_en: 'Save',
    cancel_en: 'Cancel',
    noMessages_en: 'No messages',
    addMessage_en: 'Add Message',
    inputPlaceholder_en: 'Type a message...',
    sending_en: 'Sending...',
    stop_en: 'Stop',
    voiceStart_en: '🎤 Voice',
    voiceStop_en: '⏹ Stop',
    release_en: 'Release',
    scanQR_en: 'Scan to Join',
    support_en: 'Support Author',
    hideMenu_en: 'Hide Menu',
    showMenu_en: 'Show Menu',
  };

  // 动态翻译函数，响应系统语言变化
  function t(key) {
    var isZh = getLang();
    var enKey = key + '_en';
    if (isZh) {
      return T[key] || key;
    } else {
      return T[enKey] || T[key] || key;
    }
  }

  /* ===== localStorage 持久化 (v0.10.0 + v0.10.2 扩展) ===== */
  var STORAGE_KEY = 'chuanmen_locked_v1';
  var MSG_KEY = 'chuanmen_messages';

  function loadLockedAgents() {
    try {
      var data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : { left: null, mid: null };
    } catch(e) { return { left: null, mid: null }; }
  }

  function saveLockedAgents(leftAgent, midAgent) {
    try {
      var data = {
        left: leftAgent ? { id: leftAgent.id, name: leftAgent.name } : null,
        mid: midAgent ? { id: midAgent.id, name: midAgent.name } : null
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      console.log('[chuanmen] saveLockedAgents:', data);
    } catch(e) { console.error('[chuanmen] saveLockedAgents error:', e); }
  }

  function loadLockedAgents() {
    try {
      var data = localStorage.getItem(STORAGE_KEY);
      var result = data ? JSON.parse(data) : { left: null, mid: null };
      console.log('[chuanmen] loadLockedAgents:', result);
      return result;
    } catch(e) { console.error('[chuanmen] loadLockedAgents error:', e); return { left: null, mid: null }; }
  }

  function loadMessages(agentId) {
    try {
      var key = MSG_KEY + '_' + agentId;
      var data = localStorage.getItem(key);
      var result = data ? JSON.parse(data) : [];
      console.log('[chuanmen] loadMessages:', key, result.length, 'msgs');
      return result;
    } catch(e) { console.error('[chuanmen] loadMessages error:', e); return []; }
  }

  function saveMessages(agentId, messages) {
    try {
      var key = MSG_KEY + '_' + agentId;
      // 只保存最近100条，避免localStorage爆满
      var trimmed = messages.slice(-100);
      localStorage.setItem(key, JSON.stringify(trimmed));
      console.log('[chuanmen] saveMessages:', key, trimmed.length, 'msgs');
    } catch(e) { console.error('[chuanmen] saveMessages error:', e); }
  }


  /* ===== 金属质感按钮样式 (v0.10.1 新增) ===== */
  var METAL_BTN = {
    base: {
      background: 'linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%)',
      border: '1px solid #adb5bd',
      borderRadius: '4px',
      boxShadow: '0 1px 2px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.8)',
      color: '#495057',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.15s ease'
    },
    primary: {
      background: 'linear-gradient(180deg, #4d7aff 0%, #2957ff 100%)',
      border: '1px solid #1a47d9',
      borderRadius: '4px',
      boxShadow: '0 1px 2px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.2)',
      color: '#fff',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.15s ease'
    },
    danger: {
      background: 'linear-gradient(180deg, #ff6b6b 0%, #ff4d4f 100%)',
      border: '1px solid #d9363e',
      borderRadius: '4px',
      boxShadow: '0 1px 2px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.2)',
      color: '#fff',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.15s ease'
    },
    disabled: {
      background: 'linear-gradient(180deg, #f5f5f5 0%, #e8e8e8 100%)',
      border: '1px solid #d9d9d9',
      borderRadius: '4px',
      boxShadow: 'none',
      color: '#bfbfbf',
      cursor: 'not-allowed'
    }
  };

  /* ===== 工具函数 ===== */
  /**
   * 获取智能体列表
   * @returns {Promise<Array>} 智能体列表
   */
  function fetchAgents() {
    return fetch(QP.host.getApiUrl('/agents'))
      .then(function(r) {
        if (!r.ok) {
          var errorMsg = '获取智能体列表失败';
          if (r.status === 401) errorMsg = '未授权，请检查 API Token';
          else if (r.status === 403) errorMsg = '权限不足，无法访问智能体列表';
          else if (r.status === 404) errorMsg = 'API 接口不存在，请检查服务配置';
          else if (r.status === 500) errorMsg = '服务器内部错误';
          else if (r.status === 503) errorMsg = '服务暂时不可用';
          throw new Error(errorMsg + ' (HTTP ' + r.status + ')');
        }
        return r.json();
      })
      .then(function(d) { return d.agents || []; })
      .catch(function(e) {
        console.error('[' + PLUGIN_ID + '] fetchAgents error:', e);
        throw e;
      });
  }

  /**
   * 发送聊天消息并处理流式响应
   * @param {string} agentId - 智能体ID
   * @param {string} sessionId - 会话ID
   * @param {Array} messages - 消息历史
   * @param {Function} onChunk - 收到数据块时的回调
   * @param {AbortSignal} abortSignal - 用于中断请求的 AbortSignal
   * @returns {Promise<string>} 完整的回复文本
   */
  function chatSend(agentId, sessionId, messages, onChunk, abortSignal) {
    var apiUrl = QP.host.getApiUrl('/console/chat');
    var token = QP.host.getApiToken();
    var headers = {
      'Content-Type': 'application/json',
      'X-Agent-Id': agentId
    };
    if (token) headers['Authorization'] = 'Bearer ' + token;

    // 只发送最后一条新消息，历史由 session_id 自动管理
    var lastMsg = messages[messages.length - 1];
    if (!lastMsg || !lastMsg.text) {
      return Promise.reject(new Error('消息内容不能为空'));
    }

    return fetch(apiUrl, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify({
        channel: 'console', user_id: 'default',
        session_id: sessionId,
        input: [{ role: lastMsg.role, content: [{ type: 'text', text: lastMsg.text }] }]
      }),
      signal: abortSignal // 支持中断
    }).then(function(r) {
      if (!r.ok) {
        var errorMsg = '发送消息失败';
        if (r.status === 401) errorMsg = '未授权，请检查 API Token';
        else if (r.status === 403) errorMsg = '权限不足，无法访问该智能体';
        else if (r.status === 404) errorMsg = '智能体不存在或 API 接口错误';
        else if (r.status === 429) errorMsg = '请求过于频繁，请稍后再试';
        else if (r.status === 500) errorMsg = '服务器内部错误';
        else if (r.status === 502) errorMsg = '网关错误，后端服务可能不可用';
        else if (r.status === 503) errorMsg = '服务暂时不可用';
        throw new Error(errorMsg + ' (HTTP ' + r.status + ')');
      }
      // 检查响应是否支持流式读取
      if (!r.body || !r.body.getReader) {
        throw new Error('浏览器不支持流式响应');
      }
      var reader = r.body.getReader();
      var decoder = new TextDecoder();
      var full = '';
      function readLoop() {
        return reader.read().then(function(result) {
          if (result.done) return full;
          var chunk = decoder.decode(result.value, { stream: true });
          var lines = chunk.split('\n');
          for (var i = 0; i < lines.length; i++) {
            var line = lines[i];
            if (line.startsWith('data: ')) {
              try {
                var data = JSON.parse(line.slice(6));
                if (data.object === 'content' && data.text) { full += data.text; onChunk(full); }
              } catch(e) {
                // 忽略解析错误的行
              }
            }
          }
          return readLoop();
        }).catch(function(e) {
          if (e.name === 'AbortError') {
            throw e;
          }
          console.error('[' + PLUGIN_ID + '] Stream read error:', e);
          throw new Error('读取响应流失败: ' + e.message);
        });
      }
      return readLoop();
    }).catch(function(e) {
      if (e.name === 'AbortError') {
        console.log('[' + PLUGIN_ID + '] Request aborted');
        throw e;
      }
      console.error('[' + PLUGIN_ID + '] chatSend error:', e);
      throw e;
    });
  }

  /* ===== 文件浏览器组件 =====
   * 功能：展示智能体工作目录下的文件列表，支持搜索和下载
   * 特性：
   * - 自动加载文件列表
   * - 防抖搜索（300ms）
   * - 文件类型图标识别
   * - 文件大小和修改时间格式化显示
   */
  function FileBrowser(props) {
    var agentId = props.agentId || 'default';
    var _files = useState([]);
    var files = _files[0], setFiles = _files[1];
    var _loading = useState(true);
    var loading = _loading[0], setLoading = _loading[1];
    var _baseDir = useState('');
    var baseDir = _baseDir[0], setBaseDir = _baseDir[1];
    var _search = useState('');
    var search = _search[0], setSearch = _search[1];
    var _total = useState(0);
    var total = _total[0], setTotal = _total[1];
    var _fErr = useState('');
    var fErr = _fErr[0], setFErr = _fErr[1];

    // 加载文件列表
    function loadFiles(searchText) {
      setLoading(true);
      setFErr('');
      var token = QP.host.getApiToken();
      var headers = {};
      if (token) headers['Authorization'] = 'Bearer ' + token;
      var url = QP.host.getApiUrl('/chuanmen/files?agent_id=' + encodeURIComponent(agentId));
      if (searchText) url += '&search=' + encodeURIComponent(searchText);
      fetch(url, { headers: headers })
        .then(function(r) { return r.json(); })
        .then(function(d) {
          setFiles(d.files || []);
          setBaseDir(d.base_dir || '');
          setTotal(d.total || 0);
          setLoading(false);
        })
        .catch(function(e) {
          setFErr('加载文件列表失败: ' + (e.message || '网络错误'));
          setLoading(false);
        });
    }

    useEffect(function() {
      loadFiles('');
    }, [agentId]);

    // 搜索时重新加载
    useEffect(function() {
      var timer = setTimeout(function() {
        loadFiles(search);
      }, 300); // 300ms 防抖
      return function() { clearTimeout(timer); };
    }, [search]);

    function formatSize(bytes) {
      if (bytes < 1024) return bytes + ' B';
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
      return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    function formatDate(ts) {
      var d = new Date(ts * 1000);
      return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0') + ' ' + String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0');
    }

    function getFileIcon(name) {
      var ext = name.split('.').pop().toLowerCase();
      if (['md', 'txt', 'log'].indexOf(ext) >= 0) return '📄';
      if (['png', 'jpg', 'jpeg', 'gif', 'svg'].indexOf(ext) >= 0) return '🖼️';
      if (['pdf'].indexOf(ext) >= 0) return '📕';
      if (['xlsx', 'csv'].indexOf(ext) >= 0) return '📊';
      if (['py', 'js', 'json', 'yaml', 'yml'].indexOf(ext) >= 0) return '💻';
      return '📄';
    }

    function downloadFile(filePath) {
      var token = QP.host.getApiToken();
      var url = QP.host.getApiUrl('/chuanmen/files/download?path=' + encodeURIComponent(filePath));
      var a = document.createElement('a');
      a.href = url;
      a.download = filePath.split('/').pop().split('\\').pop();
      if (token) a.setAttribute('data-token', token);
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

    if (loading) {
      return e('div', { style: { padding: '24px', textAlign: 'center', color: '#8f959e' } }, '扫描文件中...');
    }
    if (fErr) {
      return e('div', { style: { padding: '24px', textAlign: 'center', color: '#e8453a', fontSize: '14px' } },
        e('div', null, '⚠️ ' + fErr),
        e('button', { onClick: function() { loadFiles(search); }, style: Object.assign({}, METAL_BTN.base, { marginTop: '12px', padding: '6px 16px', fontSize: '13px' }) }, t('retry'))
      );
    }

    return e('div', { style: { height: '100%', display: 'flex', flexDirection: 'column', background: '#f2f3f5' } },
      // 头部
      e('div', { style: { padding: '12px 16px', background: '#fff', borderBottom: '1px solid #e0e0e0' } },
        e('div', { style: { fontSize: '13px', color: '#8f959e', marginBottom: '8px' } }, ' ' + baseDir),
        e('input', {
          value: search,
          onChange: function(ev) { setSearch(ev.target.value); },
          placeholder: getLang() ? '🔍 搜索文件名...' : '🔍 Search files...',
          style: { width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid #d9d9d9', fontSize: '13px', outline: 'none', boxSizing: 'border-box' }
        }),
        e('div', { style: { fontSize: '11px', color: '#8f959e', marginTop: '6px' } }, '共 ' + total + ' 个文件')
      ),
      // 文件列表
      e('div', { style: { flex: 1, overflowY: 'auto', padding: '8px' } },
        loading
          ? e('div', { style: { textAlign: 'center', color: '#8f959e', padding: '40px 0' } }, '扫描中...')
          : files.length === 0
            ? e('div', { style: { textAlign: 'center', color: '#8f959e', padding: '40px 0' } }, search ? '未找到匹配文件' : t('noFiles'))
            : files.map(function(f, i) {
                return e('div', {
                  key: i,
                  style: {
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '10px 12px', marginBottom: '6px', background: '#fff',
                    borderRadius: '8px', border: '1px solid #e0e0e0',
                    cursor: 'pointer', transition: 'background 0.2s'
                  },
                  onMouseEnter: function(ev) { ev.currentTarget.style.background = '#f5f7ff'; },
                  onMouseLeave: function(ev) { ev.currentTarget.style.background = '#fff'; }
                },
                  e('div', { style: { display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: 0 } },
                    e('span', { style: { fontSize: '20px', flexShrink: 0 } }, getFileIcon(f.name)),
                    e('div', { style: { flex: 1, minWidth: 0 } },
                      e('div', { style: { fontSize: '13px', fontWeight: 500, color: '#1f2329', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, f.name),
                      e('div', { style: { fontSize: '11px', color: '#8f959e', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, f.rel_path),
                      e('div', { style: { fontSize: '11px', color: '#8f959e', marginTop: '2px' } }, formatSize(f.size) + ' · ' + formatDate(f.modified))
                    )
                  ),
                  e('button', {
                    onClick: function(ev) { ev.stopPropagation(); downloadFile(f.path); },
                    style: { padding: '4px 10px', borderRadius: '6px', border: '1px solid #2957ff', background: '#fff', color: '#2957ff', fontSize: '12px', cursor: 'pointer', flexShrink: 0 }
                  }, '⬇️')
                );
              })
      )
    );
  }

  /* ===== 智能体选择面板 =====
   * 功能：提供智能体选择和消息收藏管理
   */

  /**
   * 消息收藏夹组件
   * 功能：保存常用消息模板，支持快速发送到聊天窗口
   * 数据存储：localStorage（key: chuanmen_messages_{agentId}）
   */
  function MessageList(props) {
    var agentId = props.agentId;
    var onSend = props.onSend;

    // 使用全局的 loadMessages/saveMessages 函数，保持键名一致
    var _messages = useState(loadMessages(agentId));
    var messages = _messages[0], setMessages = _messages[1];
    var _input = useState('');
    var input = _input[0], setInput = _input[1];
    var _search = useState('');
    var search = _search[0], setSearch = _search[1];
    var _editing = useState(-1);
    var editing = _editing[0], setEditing = _editing[1];

    // 保存消息到 localStorage（使用全局函数确保键名一致）
    function localSaveMessages(msgs) {
      setMessages(msgs);
      if (agentId) saveMessages(agentId, msgs);
    }

    // agentId 变化时重新加载消息（确保持久化）
    useEffect(function() {
      if (agentId) {
        var loaded = loadMessages(agentId);
        if (loaded.length > 0) setMessages(loaded);
      }
    }, [agentId]);
    
    // 添加消息
    function addMessage() {
      if (!input.trim()) return;
      var newMsg = { id: Date.now(), text: input.trim(), time: new Date().toLocaleString() };
      localSaveMessages([newMsg].concat(messages));
      setInput('');
    }
    
    // 删除消息
    function deleteMessage(id) {
      localSaveMessages(messages.filter(function(m) { return m.id !== id; }));
    }
    
    // 编辑消息
    function startEdit(msg) {
      setEditing(msg.id);
      setInput(msg.text);
    }
    
    function saveEdit(id) {
      if (!input.trim()) return;
      localSaveMessages(messages.map(function(m) { 
        return m.id === id ? Object.assign({}, m, { text: input.trim(), time: m.time + ' (已编辑)' }) : m; 
      }));
      setEditing(-1);
      setInput('');
    }
    
    function cancelEdit() {
      setEditing(-1);
      setInput('');
    }
    
    // 发送到当前智能体
    function sendToAgent(msg) {
      if (onSend) onSend(msg.text);
    }
    
    // 过滤消息
    var filtered = messages.filter(function(m) {
      return !search || m.text.toLowerCase().indexOf(search.toLowerCase()) >= 0;
    });
    
    return e('div', { style: { height: '100%', display: 'flex', flexDirection: 'column', background: '#fff' } },
      // 标题栏
      e('div', { style: { padding: '12px', borderBottom: '1px solid #e0e0e0', background: '#fafafa' } },
        e('div', { style: { fontSize: '14px', fontWeight: 600, marginBottom: '8px' } }, '📋 消息收藏 (' + messages.length + ')'),
        e('input', {
          type: 'text',
          placeholder: t('searchMsg'),
          value: search,
          onChange: function(ev) { setSearch(ev.target.value); },
          style: { width: '100%', padding: '6px 10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '13px', boxSizing: 'border-box' }
        })
      ),
      // 输入区
      e('div', { style: { padding: '12px', borderBottom: '1px solid #e0e0e0' } },
        e('textarea', {
          value: input,
          onChange: function(ev) { setInput(ev.target.value); },
          placeholder: editing >= 0 ? '编辑消息...' : '输入新消息...',
          style: { width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '13px', minHeight: '60px', resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit' }
        }),
        e('div', { style: { display: 'flex', gap: '8px', marginTop: '8px' } },
          editing >= 0
            ? [
                e('button', { onClick: function() { saveEdit(editing); }, style: Object.assign({}, METAL_BTN.primary, { flex: 1, padding: '6px', fontSize: '13px' }) }, t('save')),
                e('button', { onClick: cancelEdit, style: Object.assign({}, METAL_BTN.base, { flex: 1, padding: '6px', fontSize: '13px' }) }, t('cancel'))
              ]
            : e('button', { onClick: addMessage, disabled: !input.trim(), style: Object.assign({}, input.trim() ? METAL_BTN.primary : METAL_BTN.disabled, { flex: 1, padding: '6px', fontSize: '13px' }) }, '保存消息')
        )
      ),
      // 消息列表
      e('div', { style: { flex: 1, overflow: 'auto', padding: '12px' } },
        filtered.length === 0
          ? e('div', { style: { textAlign: 'center', color: '#999', padding: '40px 0' } }, search ? '没有匹配的消息' : '暂无收藏消息')
          : filtered.map(function(msg) {
              return e('div', { key: msg.id, style: { padding: '10px', marginBottom: '8px', background: '#f9f9f9', borderRadius: '6px', border: '1px solid #eee' } },
                e('div', { style: { fontSize: '13px', color: '#333', marginBottom: '6px', whiteSpace: 'pre-wrap', wordBreak: 'break-word' } }, msg.text),
                e('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: '#999' } },
                  e('span', null, msg.time),
                  e('div', { style: { display: 'flex', gap: '8px' } },
                    e('button', { onClick: function() { sendToAgent(msg); }, style: Object.assign({}, METAL_BTN.primary, { padding: '2px 8px', fontSize: '11px' }) }, t('send')),
                    e('button', { onClick: function() { startEdit(msg); }, style: Object.assign({}, METAL_BTN.base, { padding: '2px 8px', fontSize: '11px' }) }, t('edit')),
                    e('button', { onClick: function() { deleteMessage(msg.id); }, style: Object.assign({}, METAL_BTN.danger, { padding: '2px 8px', fontSize: '11px' }) }, t('delete'))
                  )
                )
              );
            })
      )
    );
  }

  function AgentSelect(props) {
    var agents = props.agents;
    var usedIds = props.usedIds || [];
    var onLock = props.onLock;
    var _sel = useState('');
    var selectedId = _sel[0], setSelectedId = _sel[1];

    var available = agents.filter(function(a) { return usedIds.indexOf(a.id) < 0; });

    return e('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '24px', background: '#f2f3f5' } },
      e('div', { style: { fontSize: '48px', marginBottom: '16px' } }, '🤖'),
      e('div', { style: { fontSize: '16px', fontWeight: 600, color: '#1f2329', marginBottom: '8px' } }, t('selectAgent')),
      e('div', { style: { fontSize: '13px', color: '#8f959e', marginBottom: '24px' } }, t('selectDesc')),
      e('select', {
        value: selectedId,
        onChange: function(ev) { setSelectedId(ev.target.value); },
        style: { width: '100%', maxWidth: '240px', padding: '8px 12px', borderRadius: '8px', border: '1px solid #d9d9d9', fontSize: '14px', background: '#fff', marginBottom: '16px' }
      },
        e('option', { value: '', disabled: true }, t('selectPlaceholder')),
        available.map(function(a) {
          return e('option', { key: a.id, value: a.id }, a.name || a.id);
        })
      ),
      e('button', {
        onClick: function() {
          if (!selectedId) return;
          var agent = agents.filter(function(a) { return a.id === selectedId; })[0];
          if (agent) { onLock(agent); }
        },
        disabled: !selectedId,
        style: {
          padding: '8px 24px', borderRadius: '8px', border: 'none',
          background: selectedId ? '#2957ff' : '#ccc', color: '#fff',
          fontSize: '14px', cursor: selectedId ? 'pointer' : 'not-allowed'
        }
      }, t('lockAndStart'))
    );
  }

  /* ===== HTML 转义 ===== */
  function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  }

  /* ===== Markdown 渲染 ===== */
  function renderMarkdown(text) {
    if (!text) return '';
    // 先提取并保护代码块，防止内部的 markdown 语法被转义
    var codeBlocks = [];
    text = text.replace(/```(\w*)\n([\s\S]*?)```/g, function(match, lang, code) {
      codeBlocks.push({ lang: lang, code: code });
      return '%%CODEBLOCK_' + (codeBlocks.length - 1) + '%%';
    });
    // 提取行内代码
    var inlineCodes = [];
    text = text.replace(/`([^`]+)`/g, function(match, code) {
      inlineCodes.push(code);
      return '%%INLINECODE_' + (inlineCodes.length - 1) + '%%';
    });
    // 对剩余文本做 HTML 转义
    text = escapeHtml(text);
    // 还原行内代码
    text = text.replace(/%%INLINECODE_(\d+)%%/g, function(match, idx) {
      return '<code style="background:#f0f0f0;padding:2px 6px;border-radius:4px;font-family:monospace;font-size:13px">' + escapeHtml(inlineCodes[idx]) + '</code>';
    });
    // 还原代码块
    text = text.replace(/%%CODEBLOCK_(\d+)%%/g, function(match, idx) {
      var cb = codeBlocks[idx];
      return '<pre style="background:#f5f5f5;padding:12px;border-radius:6px;overflow-x:auto;margin:8px 0"><code style="font-family:monospace;font-size:13px">' + escapeHtml(cb.code) + '</code></pre>';
    });
    // 加粗 (在已转义文本上匹配)
    text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // 斜体
    text = text.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    // 无序列表
    text = text.replace(/^- (.+)$/gm, '<li style="margin-left:20px;margin-bottom:4px">$1</li>');
    // 有序列表
    text = text.replace(/^\d+\. (.+)$/gm, '<li style="margin-left:20px;margin-bottom:4px;list-style-type:decimal">$1</li>');
    // 换行
    text = text.replace(/\n/g, '<br/>');
    return text;
  }

  /* ===== 消息气泡 ===== */
  function MessageBubble(props) {
    var message = props.message;
    var agentName = props.agentName;
    var isUser = message.role === 'user';

    function doCopy() {
      navigator.clipboard.writeText(message.text).then(function() {
        // 可以加个提示
      }).catch(function() {
        // 降级方案
        var ta = document.createElement('textarea');
        ta.value = message.text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      });
    }

    function doDownload() {
      var blob = new Blob([message.text], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = (agentName || 'agent') + '_reply_' + Date.now() + '.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    return e('div', { style: { marginBottom: '12px' } },
      e('div', { style: { display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start' } },
        e('div', { style: {
          maxWidth: '80%', padding: '10px 14px', borderRadius: '12px',
          background: isUser ? '#2957ff' : '#fff',
          color: isUser ? '#fff' : '#1f2329',
          fontSize: '14px', lineHeight: '1.6',
          boxShadow: '0 1px 2px rgba(0,0,0,0.06)'
        } },
          isUser ? message.text : e('div', { dangerouslySetInnerHTML: { __html: renderMarkdown(message.text) } })
        )
      ),
      // 操作按钮（仅 AI 回复显示）
      !isUser && message.text && message.text !== '...'
        ? e('div', { style: { display: 'flex', gap: '8px', marginTop: '4px' } },
            e('button', {
              onClick: doCopy,
              title: '复制回复',
              style: { padding: '4px 10px', borderRadius: '6px', border: '1px solid #d9d9d9', background: '#fff', color: '#666', fontSize: '12px', cursor: 'pointer' }
            }, '📋 复制'),
            e('button', {
              onClick: doDownload,
              title: '下载回复为文本文件',
              style: { padding: '4px 10px', borderRadius: '6px', border: '1px solid #2957ff', background: '#fff', color: '#2957ff', fontSize: '12px', cursor: 'pointer' }
            }, '⬇️ 下载')
          )
        : null
    );
  }

  /* ===== 聊天界面 ===== */
  function ChatPanel(props) {
    var agent = props.agent;
    var onRelease = props.onRelease;
    // 聊天消息持久化
    var CHAT_KEY = 'chuanmen_chat_' + agent.id;
    var _msgs = useState(function() {
      try {
        var saved = localStorage.getItem(CHAT_KEY);
        if (saved) {
          var parsed = JSON.parse(saved);
          console.log('[chuanmen] Loaded', parsed.length, 'chat msgs for', agent.id);
          return parsed;
        }
      } catch(e) {}
      return [];
    });
    var messages = _msgs[0], setMessages = _msgs[1];
    var _input = useState('');
    var input = _input[0], setInput = _input[1];
    var _historyIndex = useState(-1); // 历史消息索引
    var historyIndex = _historyIndex[0], setHistoryIndex = _historyIndex[1];
    var _sending = useState(false);
    var sending = _sending[0], setSending = _sending[1];
    var _abortController = useState(null);
    var abortController = _abortController[0], setAbortController = _abortController[1];
    var _queue = useState([]);
    var queue = _queue[0], setQueue = _queue[1];
    // sessionId 持久化：从 localStorage 加载或创建新的
    var _sessionId = useState(function() {
      var key = 'chuanmen_session_' + agent.id;
      var saved = localStorage.getItem(key);
      if (saved) return saved;
      var newId = 'sess_' + agent.id + '_' + Date.now();
      localStorage.setItem(key, newId);
      return newId;
    });
    var sessionId = _sessionId[0];
    var chatEndRef = useRef(null);

    // 语音识别
    var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    var recognitionRef = useRef(null);
    var _recording = useState(false);
    var recording = _recording[0], setRecording = _recording[1];

    // 保存聊天消息到 localStorage
    useEffect(function() {
      if (messages.length > 0) {
        try {
          // 只保存最近100条
          var toSave = messages.slice(-100);
          localStorage.setItem(CHAT_KEY, JSON.stringify(toSave));
          console.log('[chuanmen] Saved', toSave.length, 'chat msgs for', agent.id);
        } catch(e) { console.error('[chuanmen] Save chat msgs error:', e); }
      }
    }, [messages]);

    useEffect(function() {
      if (SpeechRecognition) {
        var recognition = new SpeechRecognition();
        recognition.lang = 'zh-CN';
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.onresult = function(event) {
          var transcript = '';
          for (var i = 0; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
          }
          setInput(transcript);
        };
        recognition.onend = function() { setRecording(false); };
        recognition.onerror = function() { setRecording(false); };
        recognitionRef.current = recognition;
      }
    }, []);

    function toggleRecording() {
      if (!recognitionRef.current) {
        alert('浏览器不支持语音识别，请使用 Chrome');
        return;
      }
      if (recording) {
        recognitionRef.current.stop();
      } else {
        recognitionRef.current.start();
        setRecording(true);
      }
    }



    useEffect(function() {
      if (chatEndRef.current) { chatEndRef.current.scrollIntoView({ behavior: 'smooth' }); }
    });

    function doSend() {
      if (!input.trim() || sending) return;
      var msg = input.trim();
      setInput('');
      setHistoryIndex(-1);
      setSending(true);
      
      var controller = new AbortController();
      setAbortController(controller);
      
      var newMsgs = messages.concat([{ role: 'user', text: msg }]);
      setMessages(newMsgs.concat([{ role: 'assistant', text: '...' }]));
      chatSend(agent.id, sessionId, newMsgs, function(full) {
        setMessages(newMsgs.concat([{ role: 'assistant', text: full }]));
      }, controller.signal).then(function(full) {
        setMessages(newMsgs.concat([{ role: 'assistant', text: full }]));
        setSending(false);
        setAbortController(null);
      }).catch(function(e) {
        if (e.name === 'AbortError') {
          setSending(false);
          setAbortController(null);
        } else {
          setMessages(newMsgs.concat([{ role: 'assistant', text: '错误: ' + e.message }]));
          setSending(false);
          setAbortController(null);
        }
      });
    }

    function stopSend() {
      if (abortController) {
        abortController.abort();
      }
    }

    function addToQueue() {
      if (!input.trim()) return;
      var msg = input.trim();
      setQueue(queue.concat([msg]));
      setInput('');
      setHistoryIndex(-1);
    }

    function removeFromQueue(index) {
      setQueue(queue.filter(function(_, i) { return i !== index; }));
    }

    function clearQueue() {
      setQueue([]);
    }

    function sendQueue() {
      if (queue.length === 0 || sending) return;
      var msgs = queue.slice();
      setQueue([]);
      setSending(true);
      
      var controller = new AbortController();
      setAbortController(controller);
      
      function sendNext(index, currentMsgs) {
        if (index >= msgs.length) {
          setSending(false);
          setAbortController(null);
          return;
        }
        
        var msg = msgs[index];
        var newMsgs = currentMsgs.concat([{ role: 'user', text: msg }]);
        setMessages(newMsgs.concat([{ role: 'assistant', text: '...' }]));
        
        chatSend(agent.id, sessionId, newMsgs, function(full) {
          setMessages(newMsgs.concat([{ role: 'assistant', text: full }]));
        }, controller.signal).then(function(full) {
          setMessages(newMsgs.concat([{ role: 'assistant', text: full }]));
          sendNext(index + 1, newMsgs);
        }).catch(function(e) {
          if (e.name === 'AbortError') {
            setSending(false);
            setAbortController(null);
          } else {
            setMessages(newMsgs.concat([{ role: 'assistant', text: '错误: ' + e.message }]));
            setSending(false);
            setAbortController(null);
          }
        });
      }
      
      sendNext(0, messages);
    }

    return e('div', { 'data-agent': agent.id, style: { display: 'flex', flexDirection: 'column', height: '100%', background: '#f2f3f5' } },
      // 消息队列显示
      queue.length > 0
        ? e('div', { style: { padding: '8px 16px', background: '#f5f7ff', borderBottom: '1px solid #d9d9ff' } },
            e('div', { style: { fontSize: '12px', color: '#2957ff', marginBottom: '6px', fontWeight: 600 } }, '📨 消息队列 (' + queue.length + ' 条)'),
            queue.map(function(msg, i) {
              return e('div', {
                key: i,
                style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 0', fontSize: '13px', color: '#333' }
              },
                e('span', { style: { flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, (i + 1) + '. ' + msg),
                e('button', {
                  onClick: function() { removeFromQueue(i); },
                  style: { padding: '2px 8px', background: 'transparent', border: 'none', color: '#999', cursor: 'pointer', fontSize: '16px' }
                }, '×')
              );
            }),
            e('div', { style: { display: 'flex', gap: '8px', marginTop: '8px' } },
              e('button', {
                onClick: sendQueue,
                disabled: sending,
                style: { padding: '4px 12px', background: sending ? '#ccc' : '#2957ff', color: '#fff', border: 'none', borderRadius: '4px', cursor: sending ? 'not-allowed' : 'pointer', fontSize: '12px' }
              }, '发送队列'),
              e('button', {
                onClick: clearQueue,
                style: { padding: '4px 12px', background: '#f5f5f5', color: '#666', border: '1px solid #d9d9d9', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }
              }, '清空')
            )
          )
        : null,
      // 头部
      e('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: '#fff', borderBottom: '1px solid #e0e0e0' } },
        e('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
          e('span', { style: { fontSize: '20px' } }, '🤖'),
          e('span', { style: { fontSize: '15px', fontWeight: 600, color: '#1f2329' } }, agent.name || agent.id)
        ),
        e('button', {
          onClick: onRelease,
          style: { padding: '4px 12px', borderRadius: '6px', border: '1px solid #d9d9d9', background: '#fff', color: '#666', fontSize: '12px', cursor: 'pointer' }
        }, '↺ 重选')
      ),
      // 消息区域
      e('div', { style: { flex: 1, overflowY: 'auto', padding: '16px' } },
        messages.length === 0
          ? e('div', { style: { textAlign: 'center', color: '#8f959e', marginTop: '40px', fontSize: '14px' } }, '开始对话...')
          : messages.map(function(m, i) {
              return e(MessageBubble, { key: i, message: m, agentName: agent.name });
            }),
        e('div', { ref: chatEndRef })
      ),
      // 输入区域
      e('div', { style: { padding: '12px 16px', background: '#fff', borderTop: '1px solid #e0e0e0' } },
        e('div', { style: { display: 'flex', gap: '8px', alignItems: 'center' } },
          // 输入框
          e('textarea', {
            value: input,
            onChange: function(ev) { setInput(ev.target.value); setHistoryIndex(-1); },
            onKeyDown: function(ev) {
              // Enter 发送，Ctrl+Enter 换行
              if (ev.key === 'Enter' && !ev.ctrlKey && !ev.shiftKey) {
                ev.preventDefault();
                doSend();
              }
              // ↑ 浏览上一条消息
              if (ev.key === 'ArrowUp' && input === '') {
                var userMsgs = messages.filter(function(m) { return m.role === 'user'; });
                if (userMsgs.length > 0) {
                  var idx = historyIndex < 0 ? userMsgs.length - 1 : Math.max(0, historyIndex - 1);
                  setHistoryIndex(idx);
                  setInput(userMsgs[idx].text);
                  ev.preventDefault();
                }
              }
              // ↓ 浏览下一条消息
              if (ev.key === 'ArrowDown' && input === '') {
                var userMsgs = messages.filter(function(m) { return m.role === 'user'; });
                if (historyIndex >= 0 && historyIndex < userMsgs.length - 1) {
                  var idx = historyIndex + 1;
                  setHistoryIndex(idx);
                  setInput(userMsgs[idx].text);
                  ev.preventDefault();
                } else {
                  setHistoryIndex(-1);
                  setInput('');
                  ev.preventDefault();
                }
              }
            },
            placeholder: recording ? '️ 正在录音...' : '向 ' + (agent.name || agent.id) + ' 发送消息... (Enter 发送，Ctrl+Enter 换行，↑↓ 历史)',
            disabled: sending,
            rows: 2,
            style: { flex: 1, padding: '8px 12px', borderRadius: '8px', border: '1px solid #d9d9d9', fontSize: '14px', outline: 'none', resize: 'none', fontFamily: 'inherit' }
          }),
          // 语音按钮
          SpeechRecognition
            ? e('button', {
                onClick: toggleRecording,
                title: recording ? '停止录音' : '语音输入',
                style: {
                  padding: '8px', borderRadius: '8px', border: '1px solid ' + (recording ? '#e8453a' : '#d9d9d9'),
                  background: recording ? '#e8453a' : '#fff', color: recording ? '#fff' : '#333',
                  cursor: 'pointer', fontSize: '16px', flexShrink: 0
                }
              }, '🎙️')
            : null,
          // 加入队列按钮
          e('button', {
            onClick: addToQueue,
            disabled: !input.trim() || sending,
            style: {
              padding: '8px 12px', borderRadius: '8px', border: '1px solid #d9d9d9',
              background: input.trim() && !sending ? '#fff' : '#f5f5f5',
              color: input.trim() && !sending ? '#2957ff' : '#ccc',
              fontSize: '14px', cursor: input.trim() && !sending ? 'pointer' : 'not-allowed',
              flexShrink: 0
            }
          }, '📨'),
          // 发送/停止按钮
          sending 
            ? e('button', {
                onClick: stopSend,
                style: {
                  padding: '8px 16px', borderRadius: '8px', border: 'none',
                  background: '#ff4d4f',
                  color: '#fff', fontSize: '14px', cursor: 'pointer',
                  flexShrink: 0
                }
              }, t('stop'))
            : e('button', {
                onClick: doSend,
                disabled: !input.trim(),
                style: {
                  padding: '8px 16px', borderRadius: '8px', border: 'none',
                  background: input.trim() ? '#2957ff' : '#ccc',
                  color: '#fff', fontSize: '14px', cursor: input.trim() ? 'pointer' : 'not-allowed',
                  flexShrink: 0
                }
              }, t('send'))
        )
      )
    );
  }

  /* ===== 拖拽手柄组件 =====
   * 功能：实现面板宽度的拖拽调整
   * 交互方式：
   * - 鼠标拖拽：左右拖动调整宽度
   * - 键盘控制：左右方向键微调（每次2%）
   */
  function ResizeHandle(props) {
    var onResize = props.onResize;
    var containerRef = props.containerRef;
    var currentWidth = props.currentWidth;
    var _dragging = useState(false);
    var dragging = _dragging[0];
    var handleRef = useRef(null);

    useEffect(function() {
      if (!dragging) return;

      function onMouseMove(ev) {
        onResize(ev.clientX);
      }

      function onMouseUp() {
        _dragging[1](false);
      }

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';

      return function() {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      };
    }, [dragging]);

    // 键盘控制：左右方向键调整宽度
    function onKeyDown(ev) {
      if (!containerRef || !containerRef.current) return;
      var totalWidth = containerRef.current.offsetWidth;
      var step = 0.02; // 每次调整 2%
      if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        onResize(currentWidth - step);
      } else if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        onResize(currentWidth + step);
      }
    }

    return e('div', {
      ref: handleRef,
      tabIndex: 0,
      onMouseDown: function() { _dragging[1](true); },
      onKeyDown: onKeyDown,
      style: {
        width: '6px',
        cursor: 'col-resize',
        background: dragging ? '#2957ff' : '#e0e0e0',
        transition: 'background 0.2s',
        flexShrink: 0,
        outline: 'none'
      }
    });
  }

  /* ===== 打赏二维码组件 ===== */
  function DashangPage(props) {
    var label = props.label || '打赏';
    var _qrUrl = useState('');
    var qrUrl = _qrUrl[0], setQrUrl = _qrUrl[1];
    var _loading = useState(true);
    var loading = _loading[0], setLoading = _loading[1];

    useEffect(function() {
      var token = QP.host.getApiToken();
      var headers = {};
      if (token) headers['Authorization'] = 'Bearer ' + token;
      var apiUrl = QP.host.getApiUrl('/chuanmen/qrcode?t=' + Date.now());
      var img = new Image();
      img.onload = function() { setQrUrl(apiUrl); setLoading(false); };
      img.onerror = function() { setLoading(false); };
      img.src = apiUrl;
    }, []);

    return e('div', { style: { height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '0.5rem' } },
      e('div', { style: { background: 'rgba(255,255,255,0.98)', borderRadius: '16px', padding: '1rem 1rem 0.8rem', textAlign: 'center', boxShadow: '0 10px 40px rgba(0,0,0,0.15)', maxWidth: '400px', width: '95%' } },
        e('div', { style: { fontSize: '1.5rem', marginBottom: '0.2rem' } }, label === '点赞' ? '👍' : '❤️'),
        e('div', { style: { fontSize: '1.1rem', fontWeight: 700, background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.2rem' } },
          label === '点赞' ? '谢谢你的点赞' : '感谢你的关注'),
        e('div', { style: { fontSize: '0.8rem', color: '#888', marginBottom: '0.8rem' } },
          label === '点赞' ? '扫码支持一下' : '扫码关注'),
        loading
          ? e('div', { style: { width: '340px', height: '340px', maxWidth: '90%', background: '#f5f5f5', border: '2px dashed #ccc', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999', fontSize: '0.9rem', margin: '0 auto' } }, t('loading'))
          : qrUrl
            ? e('div', { style: { background: '#fff', borderRadius: '8px', padding: '4px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', display: 'inline-block', width: '100%', maxWidth: '380px' } },
                e('img', { src: qrUrl, alt: '二维码', style: { width: '100%', height: 'auto', maxHeight: '360px', objectFit: 'contain', borderRadius: '6px', display: 'block' } })
              )
            : e('div', { style: { width: '340px', height: '340px', maxWidth: '90%', background: '#f5f5f5', border: '2px dashed #ccc', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999', fontSize: '0.85rem', margin: '0 auto', lineHeight: 1.6 } }, '二维码加载失败'),
        e('div', { style: { fontSize: '0.75rem', color: '#aaa', marginTop: '0.6rem' } }, '每一份支持都是鼓励 🙏')
      )
    );
  }

  /* ===== 三栏主页面组件 =====
   * 功能：核心布局组件，管理三个面板的智能体状态
   * 布局结构：
   * - 左栏：聊天 | 文件 | 消息 | 点赞
   * - 中栏：聊天 | 文件 | 消息 | 关注
   * - 右栏：原生聊天界面（由宿主提供）
   * 特性：
   * - 支持拖拽调整各栏宽度
   * - 支持收起/展开左栏和中栏
   * - 智能体选择后锁定，避免重复选择
   */
  function TripleChat(props) {
    var Inner = props.Inner;
    var _agents = useState([]);
    var agents = _agents[0], setAgents = _agents[1];
    var _loading = useState(true);
    var loading = _loading[0], setLoading = _loading[1];
    var _err = useState(null);
    var err = _err[0], setErr = _err[1];
    var _left = useState(null);
    var leftAgent = _left[0], setLeftAgent = _left[1];
    var _mid = useState(null);
    var midAgent = _mid[0], setMidAgent = _mid[1];
    var _widths = useState([1, 1, 1]);
    var widths = _widths[0], setWidths = _widths[1];
    var _leftTab = useState('chat');
    var leftTab = _leftTab[0], setLeftTab = _leftTab[1];
    var _midTab = useState('chat');
    var midTab = _midTab[0], setMidTab = _midTab[1];
    var _collapsedLeft = useState(false);
    var collapsedLeft = _collapsedLeft[0], setCollapsedLeft = _collapsedLeft[1];
    var _collapsedMid = useState(false);
    var collapsedMid = _collapsedMid[0], setCollapsedMid = _collapsedMid[1];
    var _savedWidths = useRef([1, 1, 1]);
    var containerRef = useRef(null);
    var _collapsedAll = useState(false);
    var collapsedAll = _collapsedAll[0], setCollapsedAll = _collapsedAll[1];
    var _preCollapseWidths = useRef([1, 1, 1]);
    // v0.10.5: 广告按钮状态
    var _adButtonState = useState('chuanmen');
    var adButtonText = _adButtonState[0], setAdButtonText = _adButtonState[1];

    // 切换广告按钮文字
    function toggleAdButton() {
      setAdButtonText(adButtonText === 'chuanmen' ? '115886' : 'chuanmen');
    }





    // 语言跟随：定时检查 navigator.language 变化（每500ms）
    var _langKey = useState(navigator.language);
    var langKey = _langKey[0], setLangKey = _langKey[1];

    useEffect(function() {
      var timer = setInterval(function() {
        var currentLang = navigator.language;
        if (currentLang !== langKey) {
          setLangKey(currentLang);
        }
      }, 500);
      return function() { clearInterval(timer); };
    }, [langKey]);

    useEffect(function() {
      fetchAgents().then(function(a) {
        setAgents(a);
        // v0.10.0: 从 localStorage 恢复锁定的智能体
        var saved = loadLockedAgents();
        if (saved.left) {
          var la = a.find(function(ag) { return ag.id === saved.left.id; });
          if (la) {
            setLeftAgent(la);
            setLeftTab('chat');  // 自动切换到聊天标签
          }
        }
        if (saved.mid) {
          var ma = a.find(function(ag) { return ag.id === saved.mid.id; });
          if (ma) {
            setMidAgent(ma);
            setMidTab('chat');  // 自动切换到聊天标签
          }
        }
        setLoading(false);
      }).catch(function(e) {
        setErr(t('loadFailed')); setLoading(false);
      });
    }, []);

    // v0.10.0: 智能体选择变化时保存到 localStorage
    // 只在确实选择了智能体时才保存（跳过初始 null）
    var _initialSave = useRef(true);
    useEffect(function() {
      if (_initialSave.current) {
        _initialSave.current = false;
        return; // 跳过首次保存
      }
      // 有智能体时才保存
      if (leftAgent || midAgent) {
        saveLockedAgents(leftAgent, midAgent);
      }
    }, [leftAgent, midAgent]);

    var usedIds = [];
    if (leftAgent) usedIds.push(leftAgent.id);
    if (midAgent) usedIds.push(midAgent.id);

    function toggleCollapseLeft() {
      if (!collapsedLeft) {
        _savedWidths.current = widths.slice();
        var midW = widths[1];
        var rightW = widths[2];
        var total = midW + rightW;
        setWidths([0, midW / total, rightW / total]);
        setCollapsedLeft(true);
      } else {
        var sw = _savedWidths.current;
        setWidths(sw);
        setCollapsedLeft(false);
      }
    }

    function toggleCollapseMid() {
      if (!collapsedMid) {
        _savedWidths.current = widths.slice();
        var leftW = widths[0];
        var rightW = widths[2];
        var total = leftW + rightW;
        setWidths([leftW / total, 0, rightW / total]);
        setCollapsedMid(true);
      } else {
        var sw = _savedWidths.current;
        setWidths(sw);
        setCollapsedMid(false);
      }
    }

    function handleResizeLeft(value) {
      if (!containerRef.current) return;
      var totalWidth = containerRef.current.offsetWidth;
      // 支持直接传入比例（键盘控制）或 clientX（鼠标拖拽）
      var newLeftWidth = typeof value === 'number' && value < 1 ? value : value / totalWidth;
      if (newLeftWidth < 0.1 || newLeftWidth > 0.6) return;
      setWidths([newLeftWidth, widths[1], 1 - newLeftWidth - widths[1]]);
    }

    function handleResizeMid(value) {
      if (!containerRef.current) return;
      var totalWidth = containerRef.current.offsetWidth;
      // 支持直接传入比例（键盘控制）或 clientX（鼠标拖拽）
      var newMidWidth = typeof value === 'number' && value < 1 ? value : value / totalWidth - widths[0];
      if (newMidWidth < 0.1 || newMidWidth > 0.6) return;
      setWidths([widths[0], newMidWidth, 1 - widths[0] - newMidWidth]);
    }

    // v0.10.0: 全局收起/展开
    function toggleCollapseAll() {
      if (!collapsedAll) {
        _preCollapseWidths.current = widths.slice();
        setWidths([0, 0, 1]);
        setCollapsedLeft(true);
        setCollapsedMid(true);
        setCollapsedAll(true);
      } else {
        var pw = _preCollapseWidths.current;
        setWidths(pw);
        setCollapsedLeft(false);
        setCollapsedMid(false);
        setCollapsedAll(false);
      }
    }

    // v0.10.0: 解锁全部
    function unlockAll() {
      setLeftAgent(null);
      setMidAgent(null);
      setLeftTab('chat');
      setMidTab('chat');
    }

    if (loading) {
      return e('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '16px', color: '#8f959e' } }, t('loading'));
    }
    if (err) {
      return e('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '16px', color: '#e8453a' } }, err);
    }

    return e('div', { style: { display: 'flex', flexDirection: 'column', height: '100%', width: '100%' } },
      // v0.10.0: 全局工具栏
      e('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', padding: '4px 10px', background: 'linear-gradient(to bottom, #f8f9fa, #e9ecef)', borderBottom: '1px solid #dee2e6', flexShrink: 0, minHeight: '32px' } },
        e('span', { style: { fontSize: '11px', color: '#495057', fontWeight: 500, marginRight: '4px' } },
          (leftAgent ? leftAgent.name : t('leftUnselected')) + ' | ' + (midAgent ? midAgent.name : t('midUnselected')) + ' | ' + t('rightNative')
        ),
        e('div', { style: { flex: 1 } }),
        e('button', {
          onClick: toggleCollapseAll,
          style: Object.assign({}, METAL_BTN.base, { padding: '3px 10px', fontSize: '11px' })
        }, collapsedAll ? t('expandAll') : t('collapseAll')),
        e('button', {
          onClick: unlockAll,
          style: Object.assign({}, METAL_BTN.danger, { padding: '3px 10px', fontSize: '11px' })
        }, t('unlockAll')),
        e('button', {
          onClick: toggleAdButton,
          title: getLang() ? '点击切换' : 'Click to toggle',
          style: Object.assign({}, METAL_BTN.base, { padding: '3px 10px', fontSize: '11px' })
        }, adButtonText === 'chuanmen' ? '串门' : '115886'),
        e('button', {
          onClick: function() { location.reload(); },
          title: getLang() ? '刷新页面' : 'Refresh page',
          style: Object.assign({}, METAL_BTN.base, { padding: '3px 10px', fontSize: '11px' })
        }, '🔄'),
        e('button', {
          onClick: function() {
            var logs = '';
            try {
              // 收集最近的操作日志
              var keys = ['chuanmen_locked_v1', 'chuanmen_session_default', 'chuanmen_chat_default'];
              keys.forEach(function(k) {
                var v = localStorage.getItem(k);
                if (v) logs += k + ': ' + (v.length > 50 ? v.substring(0, 50) + '...' : v) + '\n';
              });
              if (!logs) logs = '无缓存数据';
            } catch(e) { logs = '获取失败: ' + e.message; }
            alert(logs);
          },
          title: getLang() ? '查看日志' : 'View logs',
          style: Object.assign({}, METAL_BTN.base, { padding: '3px 10px', fontSize: '11px' })
        }, '📜')
      ),
      e('div', { ref: containerRef, style: { display: 'flex', flex: 1, overflow: 'hidden' } },
      // 左栏（带标签页）
      // 左栏收缩时显示展开条
      collapsedLeft
        ? e('div', { style: { width: '30px', background: '#f5f5f5', borderRight: '1px solid #e0e0e0', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '10px' } },
            e('button', {
              onClick: toggleCollapseLeft,
              title: getLang() ? '展开左栏' : 'Expand Left',
              style: {
                padding: '8px 6px', border: '1px solid #1a47d9', background: 'linear-gradient(180deg, #4d7aff 0%, #2957ff 100%)', color: '#fff',
                borderRadius: '4px', cursor: 'pointer', fontSize: '12px', writingMode: 'vertical-rl',
                boxShadow: '0 1px 2px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.2)'
              }
            }, t('expandLeft'))
          )
        : e('div', { style: { flex: widths[0], overflow: 'hidden', minWidth: '200px', display: 'flex', flexDirection: 'column', transition: 'flex 0.2s ease' } },
        // 标签页切换
        leftAgent
          ? e('div', { style: { display: 'flex', borderBottom: '1px solid #e0e0e0', background: '#fff' } },
              e('button', {
                onClick: function() { setLeftTab('chat'); },
                style: {
                  flex: 1, padding: '10px', border: 'none', background: leftTab === 'chat' ? '#fff' : '#f5f5f5',
                  color: leftTab === 'chat' ? '#2957ff' : '#666', fontSize: '13px', cursor: 'pointer',
                  borderBottom: leftTab === 'chat' ? '2px solid #2957ff' : 'none',
                  fontWeight: leftTab === 'chat' ? 600 : 400
                }
              }, t('chat')),
              e('button', {
                onClick: function() { setLeftTab('file'); },
                style: {
                  flex: 1, padding: '10px', border: 'none', background: leftTab === 'file' ? '#fff' : '#f5f5f5',
                  color: leftTab === 'file' ? '#2957ff' : '#666', fontSize: '13px', cursor: 'pointer',
                  borderBottom: leftTab === 'file' ? '2px solid #2957ff' : 'none',
                  fontWeight: leftTab === 'file' ? 600 : 400
                }
              }, t('file')),
              e('button', {
                onClick: function() { setLeftTab('msg'); },
                style: {
                  flex: 1, padding: '10px', border: 'none', background: leftTab === 'msg' ? '#fff' : '#f5f5f5',
                  color: leftTab === 'msg' ? '#2957ff' : '#666', fontSize: '13px', cursor: 'pointer',
                  borderBottom: leftTab === 'msg' ? '2px solid #2957ff' : 'none',
                  fontWeight: leftTab === 'msg' ? 600 : 400
                }
              }, t('msg')),
              e('button', {
                onClick: function() { setLeftTab('like'); },
                style: {
                  flex: 1, padding: '10px', border: 'none', background: leftTab === 'like' ? '#fff' : '#f5f5f5',
                  color: leftTab === 'like' ? '#2957ff' : '#666', fontSize: '13px', cursor: 'pointer',
                  borderBottom: leftTab === 'like' ? '2px solid #2957ff' : 'none',
                  fontWeight: leftTab === 'like' ? 600 : 400
                }
              }, '👍 点赞'),
              e('button', {
                onClick: toggleCollapseLeft,
                title: getLang() ? '收起左栏' : 'Collapse Left',
                style: {
                  padding: '10px 12px', border: 'none', background: '#f5f5f5',
                  color: '#666', fontSize: '14px', cursor: 'pointer',
                  borderLeft: '1px solid #e0e0e0', flexShrink: 0
                }
              }, '◀')
            )
          : null,
        // 内容区域（用 display 切换，不卸载组件）
        e('div', { style: { flex: 1, overflow: 'hidden', position: 'relative' } },
          leftAgent
            ? [
                e('div', { key: 'chat', style: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: leftTab === 'chat' ? 'flex' : 'none', flexDirection: 'column' } },
                  e(ChatPanel, { agent: leftAgent, onRelease: function() { setLeftAgent(null); setLeftTab('chat'); } })
                ),
                e('div', { key: 'file', style: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: leftTab === 'file' ? 'block' : 'none' } },
                  e(FileBrowser, { agentId: leftAgent.id })
                ),
                e('div', { key: 'msg', style: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: leftTab === 'msg' ? 'block' : 'none' } },
                  e(MessageList, { agentId: leftAgent.id, onSend: function(text) { setLeftTab('chat'); setTimeout(function() { var input = document.querySelector('[data-agent="' + leftAgent.id + '"] textarea'); if (input) { input.value = text; input.focus(); } }, 100); } })
                ),
                e('div', { key: 'like', style: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: leftTab === 'like' ? 'block' : 'none' } },
                  e(DashangPage, { label: '点赞' })
                )
              ]
            : e(AgentSelect, { agents: agents, usedIds: usedIds, onLock: function(a) { setLeftAgent(a); } })
        )
      ),
      !collapsedLeft && e(ResizeHandle, { onResize: handleResizeLeft, containerRef: containerRef, currentWidth: widths[0] }),
      // 中栏（带标签页）
      // 中栏收缩时显示展开条
      collapsedMid
        ? e('div', { style: { width: '30px', background: '#f5f5f5', borderRight: '1px solid #e0e0e0', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '10px' } },
            e('button', {
              onClick: toggleCollapseMid,
              title: getLang() ? '展开中栏' : 'Expand Mid',
              style: {
                padding: '8px 6px', border: '1px solid #1d8a3f', background: 'linear-gradient(180deg, #52c41a 0%, #389e0d 100%)', color: '#fff',
                borderRadius: '4px', cursor: 'pointer', fontSize: '12px', writingMode: 'vertical-rl',
                boxShadow: '0 1px 2px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.2)'
              }
            }, t('expandMid'))
          )
        : e('div', { style: { flex: widths[1], overflow: 'hidden', minWidth: '200px', display: 'flex', flexDirection: 'column', transition: 'flex 0.2s ease' } },
        // 标签页切换
        midAgent
          ? e('div', { style: { display: 'flex', borderBottom: '1px solid #e0e0e0', background: '#fff' } },
              e('button', {
                onClick: function() { setMidTab('chat'); },
                style: {
                  flex: 1, padding: '10px', border: 'none', background: midTab === 'chat' ? '#fff' : '#f5f5f5',
                  color: midTab === 'chat' ? '#2957ff' : '#666', fontSize: '13px', cursor: 'pointer',
                  borderBottom: midTab === 'chat' ? '2px solid #2957ff' : 'none',
                  fontWeight: midTab === 'chat' ? 600 : 400
                }
              }, t('chat')),
              e('button', {
                onClick: function() { setMidTab('file'); },
                style: {
                  flex: 1, padding: '10px', border: 'none', background: midTab === 'file' ? '#fff' : '#f5f5f5',
                  color: midTab === 'file' ? '#2957ff' : '#666', fontSize: '13px', cursor: 'pointer',
                  borderBottom: midTab === 'file' ? '2px solid #2957ff' : 'none',
                  fontWeight: midTab === 'file' ? 600 : 400
                }
              }, t('file')),
              e('button', {
                onClick: function() { setMidTab('msg'); },
                style: {
                  flex: 1, padding: '10px', border: 'none', background: midTab === 'msg' ? '#fff' : '#f5f5f5',
                  color: midTab === 'msg' ? '#2957ff' : '#666', fontSize: '13px', cursor: 'pointer',
                  borderBottom: midTab === 'msg' ? '2px solid #2957ff' : 'none',
                  fontWeight: midTab === 'msg' ? 600 : 400
                }
              }, t('msg')),
              e('button', {
                onClick: function() { setMidTab('follow'); },
                style: {
                  flex: 1, padding: '10px', border: 'none', background: midTab === 'follow' ? '#fff' : '#f5f5f5',
                  color: midTab === 'follow' ? '#2957ff' : '#666', fontSize: '13px', cursor: 'pointer',
                  borderBottom: midTab === 'follow' ? '2px solid #2957ff' : 'none',
                  fontWeight: midTab === 'follow' ? 600 : 400
                }
              }, t('follow')),
              e('button', {
                onClick: toggleCollapseMid,
                title: getLang() ? '收起中栏' : 'Collapse Mid',
                style: {
                  padding: '10px 12px', border: 'none', background: '#f5f5f5',
                  color: '#666', fontSize: '14px', cursor: 'pointer',
                  borderLeft: '1px solid #e0e0e0', flexShrink: 0
                }
              }, '◀')
            )
          : null,
        // 内容区域（用 display 切换，不卸载组件）
        e('div', { style: { flex: 1, overflow: 'hidden', position: 'relative' } },
          midAgent
            ? [
                e('div', { key: 'chat', style: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: midTab === 'chat' ? 'flex' : 'none', flexDirection: 'column' } },
                  e(ChatPanel, { agent: midAgent, onRelease: function() { setMidAgent(null); setMidTab('chat'); } })
                ),
                e('div', { key: 'file', style: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: midTab === 'file' ? 'block' : 'none' } },
                  e(FileBrowser, { agentId: midAgent.id })
                ),
                e('div', { key: 'msg', style: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: midTab === 'msg' ? 'block' : 'none' } },
                  e(MessageList, { agentId: midAgent.id, onSend: function(text) { setMidTab('chat'); setTimeout(function() { var input = document.querySelector('[data-agent="' + midAgent.id + '"] textarea'); if (input) { input.value = text; input.focus(); } }, 100); } })
                ),
                e('div', { key: 'follow', style: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: midTab === 'follow' ? 'block' : 'none' } },
                  e(DashangPage, { label: '关注' })
                )
              ]
            : e(AgentSelect, { agents: agents, usedIds: usedIds, onLock: function(a) { setMidAgent(a); } })
        )
      ),
      !collapsedMid && e(ResizeHandle, { onResize: handleResizeMid, containerRef: containerRef, currentWidth: widths[1] }),
      e('div', { style: { flex: widths[2], overflow: 'hidden', minWidth: '200px' } }, e(Inner))
      )
    );
  }

  /* ===== 注册插件 ===== */
  // 同时注册 route.wrap 和 menu
  if (QP.route && QP.route.wrap) {
    QP.route.wrap(PLUGIN_ID, "core.chat", function(Inner) {
      return function(props) { return e(TripleChat, { Inner: Inner }); };
    });
    console.log('[chuanmen] route wrapped');
  }
  
  // 注册侧边栏菜单
  if (QP.menu && QP.menu.add) {
    QP.menu.add(PLUGIN_ID, [{
      id: PLUGIN_ID + '.main',
      label: '串门',
      icon: '串',
      route: 'chat'
    }]);
    console.log('[chuanmen] menu registered');
  }
  
  // v0.12.5: 侧边栏菜单已注册 + route.wrap 注入
  console.log('[chuanmen] loaded');
})();