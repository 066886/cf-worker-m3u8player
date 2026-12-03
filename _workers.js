// ===== Master M3U8 Terminal Pro - Cloudflare Workers 完整优化版 =====
// 功能：M3U8播放、代理播放、编码格式显示、实时图表、多语言、移动端适配

const ADMIN_PASSWORD = 'admin123';

// ==================== 多语言配置 ====================
const LANGUAGES = {
    'zh-CN': {
        name: '简体中文', app_name: 'M3U8 PRO', badge: 'HLS播放器',
        login_title: '⚡ 服务器访问', login_placeholder: '请输入密码', login_btn: '🔓 验证访问',
        login_checking: '验证中...', login_success: '验证成功，正在进入...', login_error: '密码错误',
        nav_player: '🎬 播放器', nav_network: '🌐 网络', nav_logs: '📋 日志', nav_logout: '✕ 退出',
        placeholder_waiting: '🎬 等待播放', placeholder_loading: '⏳ 加载中...',
        input_label: '🎬 M3U8 视频地址', btn_play: '▶ 播放', btn_proxy: '🔄 代理', btn_test: '🧪 测试', btn_paste: '📋 粘贴',
        quality_title: '🎯 清晰度切换', quality_auto: '🔄 自动',
        realtime_title: '📊 实时数据', buffer_title: '📶 缓冲健康度', stream_title: '🎬 流信息',
        cdn_title: '🌐 CDN 节点信息', network_title: '📡 连接质量', device_title: '💻 设备信息',
        log_title: '📝 系统日志', speed_label: '📥 下载速度', peak_speed_label: '⚡ 峰值速度',
        resolution_label: '📐 分辨率', fps_label: '🎯 帧率', buffer_label: '📦 缓冲时长',
        traffic_label: '💾 累计流量', stall_label: '⚠️ 卡顿次数', fragment_label: '🎬 分片数量',
        health_label: '健康度', codec_label: '编码格式', bitrate_label: '当前码率', resolutions_label: '可用分辨率',
        colo_label: '📍 数据中心', country_label: '🌍 国家/地区', ip_label: '🖥️ 客户端 IP',
        ping_label: '🏓 Ping 延迟', ping_btn: '📡 测试 Ping', os_label: '操作系统', browser_label: '浏览器', hls_label: 'HLS 支持',
        log_clear: '🗑 清空', log_export: '📎 导出', log_filter_all: '全部', log_filter_success: '成功',
        log_filter_error: '错误', log_filter_warn: '警告', log_filter_info: '信息',
        status_ready: '就绪', status_playing: '播放中', status_paused: '暂停', status_loading: '加载中', status_error: '错误',
        qos_label: 'QoS: ', log_ready: '系统就绪', log_enter_url: '输入 M3U8 地址开始播放，速度图表会实时更新',
        log_loading: '加载: ', log_manifest_success: '清单解析成功: ', log_quality_switch: '切换清晰度: ',
        log_auto: '自动', log_switched_to: '切换到: ', log_speed: '速度: ', log_traffic: '流量: ',
        log_autoplay_blocked: '自动播放被阻止，请手动点击播放', log_network_refresh: '刷新网络信息...',
        log_cdn_node: 'CDN 节点: ', log_network_failed: '获取网络信息失败', log_ping_test: '开始 Ping 测试...',
        log_ping_result: 'Ping: ', log_ping_complete: 'Ping 完成', log_device_loaded: '设备信息已加载',
        log_cleared: '日志已清空', log_exported: '日志已导出', log_play_error: '播放错误: ',
        log_recover_network: '尝试恢复网络连接...', log_recover_media: '尝试恢复媒体解码...',
        log_hls_not_supported: '浏览器不支持 HLS 播放', log_native_player: '使用原生 HLS 播放器（Safari）',
        health_excellent: '优秀', health_good: '良好', health_normal: '一般', health_low: '较低', health_danger: '危险',
        unit_kbps: 'KB/s', unit_mbps: 'Mbps', unit_ms: 'ms', unit_percent: '%', unit_fps: 'fps', unit_p: 'p',
        toast_enter_url: '请输入 M3U8 地址', toast_test_stream: '测试流加载中', toast_pasted: '已粘贴',
        toast_manual_paste: '请手动粘贴', toast_ping_testing: 'Ping 测试中...', toast_ping_complete: 'Ping 完成',
        toast_network_refresh: '刷新网络信息...', toast_log_cleared: '日志已清空', toast_log_exported: '日志已导出',
        toast_quality_switched: '已切换到 ', toast_auto_mode: '已切换到自动模式', toast_quality_switch_failed: '请先加载视频',
        toast_logout_confirm: '确定退出？',
    },
    'zh-TW': {
        name: '繁體中文', app_name: 'M3U8 PRO', badge: 'HLS播放器',
        login_title: '⚡ 伺服器存取', login_placeholder: '請輸入密碼', login_btn: '🔓 驗證存取',
        login_checking: '驗證中...', login_success: '驗證成功，正在進入...', login_error: '密碼錯誤',
        nav_player: '🎬 播放器', nav_network: '🌐 網路', nav_logs: '📋 日誌', nav_logout: '✕ 退出',
        placeholder_waiting: '🎬 等待播放', placeholder_loading: '⏳ 載入中...',
        input_label: '🎬 M3U8 影片地址', btn_play: '▶ 播放', btn_proxy: '🔄 代理', btn_test: '🧪 測試', btn_paste: '📋 貼上',
        quality_title: '🎯 畫質切換', quality_auto: '🔄 自動',
        realtime_title: '📊 即時數據', buffer_title: '📶 緩衝健康度', stream_title: '🎬 串流資訊',
        cdn_title: '🌐 CDN 節點資訊', network_title: '📡 連線品質', device_title: '💻 裝置資訊',
        log_title: '📝 系統日誌', speed_label: '📥 下載速度', peak_speed_label: '⚡ 峰值速度',
        resolution_label: '📐 解析度', fps_label: '🎯 幀率', buffer_label: '📦 緩衝時長',
        traffic_label: '💾 累計流量', stall_label: '⚠️ 卡頓次數', fragment_label: '🎬 分片數量',
        health_label: '健康度', codec_label: '編碼格式', bitrate_label: '目前碼率', resolutions_label: '可用解析度',
        colo_label: '📍 資料中心', country_label: '🌍 國家/地區', ip_label: '🖥️ 用戶端 IP',
        ping_label: '🏓 Ping 延遲', ping_btn: '📡 測試 Ping', os_label: '作業系統', browser_label: '瀏覽器', hls_label: 'HLS 支援',
        log_clear: '🗑 清空', log_export: '📎 匯出', log_filter_all: '全部', log_filter_success: '成功',
        log_filter_error: '錯誤', log_filter_warn: '警告', log_filter_info: '資訊',
        status_ready: '就緒', status_playing: '播放中', status_paused: '暫停', status_loading: '載入中', status_error: '錯誤',
        qos_label: 'QoS: ', log_ready: '系統就緒', log_enter_url: '輸入 M3U8 地址開始播放，速度圖表會即時更新',
        log_loading: '載入: ', log_manifest_success: '清單解析成功: ', log_quality_switch: '切換畫質: ',
        log_auto: '自動', log_switched_to: '切換到: ', log_speed: '速度: ', log_traffic: '流量: ',
        log_autoplay_blocked: '自動播放被阻止，請手動點擊播放', log_network_refresh: '刷新網路資訊...',
        log_cdn_node: 'CDN 節點: ', log_network_failed: '獲取網路資訊失敗', log_ping_test: '開始 Ping 測試...',
        log_ping_result: 'Ping: ', log_ping_complete: 'Ping 完成', log_device_loaded: '裝置資訊已載入',
        log_cleared: '日誌已清空', log_exported: '日誌已匯出', log_play_error: '播放錯誤: ',
        log_recover_network: '嘗試恢復網路連線...', log_recover_media: '嘗試恢復媒體解碼...',
        log_hls_not_supported: '瀏覽器不支援 HLS 播放', log_native_player: '使用原生 HLS 播放器（Safari）',
        health_excellent: '優秀', health_good: '良好', health_normal: '一般', health_low: '較低', health_danger: '危險',
        unit_kbps: 'KB/s', unit_mbps: 'Mbps', unit_ms: 'ms', unit_percent: '%', unit_fps: 'fps', unit_p: 'p',
        toast_enter_url: '請輸入 M3U8 地址', toast_test_stream: '測試流載入中', toast_pasted: '已貼上',
        toast_manual_paste: '請手動貼上', toast_ping_testing: 'Ping 測試中...', toast_ping_complete: 'Ping 完成',
        toast_network_refresh: '刷新網路資訊...', toast_log_cleared: '日誌已清空', toast_log_exported: '日誌已匯出',
        toast_quality_switched: '已切換到 ', toast_auto_mode: '已切換到自動模式', toast_quality_switch_failed: '請先載入影片',
        toast_logout_confirm: '確定退出？',
    },
    'en': {
        name: 'English', app_name: 'M3U8 PRO', badge: 'HLS Player',
        login_title: '⚡ SERVER ACCESS', login_placeholder: 'Enter password', login_btn: '🔓 Authenticate',
        login_checking: 'Verifying...', login_success: 'Success, redirecting...', login_error: 'Wrong password',
        nav_player: '🎬 Player', nav_network: '🌐 Network', nav_logs: '📋 Logs', nav_logout: '✕ Logout',
        placeholder_waiting: '🎬 Ready', placeholder_loading: '⏳ Loading...',
        input_label: '🎬 M3U8 URL', btn_play: '▶ Play', btn_proxy: '🔄 Proxy', btn_test: '🧪 Test', btn_paste: '📋 Paste',
        quality_title: '🎯 Quality', quality_auto: '🔄 Auto',
        realtime_title: '📊 Real-time Data', buffer_title: '📶 Buffer Health', stream_title: '🎬 Stream Info',
        cdn_title: '🌐 CDN Info', network_title: '📡 Connection Quality', device_title: '💻 Device Info',
        log_title: '📝 System Logs', speed_label: '📥 Download Speed', peak_speed_label: '⚡ Peak Speed',
        resolution_label: '📐 Resolution', fps_label: '🎯 FPS', buffer_label: '📦 Buffer',
        traffic_label: '💾 Total Traffic', stall_label: '⚠️ Stalls', fragment_label: '🎬 Fragments',
        health_label: 'Health', codec_label: 'Codec', bitrate_label: 'Bitrate', resolutions_label: 'Resolutions',
        colo_label: '📍 Data Center', country_label: '🌍 Country', ip_label: '🖥️ Client IP',
        ping_label: '🏓 Ping Latency', ping_btn: '📡 Test Ping', os_label: 'OS', browser_label: 'Browser', hls_label: 'HLS Support',
        log_clear: '🗑 Clear', log_export: '📎 Export', log_filter_all: 'All', log_filter_success: 'Success',
        log_filter_error: 'Error', log_filter_warn: 'Warning', log_filter_info: 'Info',
        status_ready: 'Ready', status_playing: 'Playing', status_paused: 'Paused', status_loading: 'Loading', status_error: 'Error',
        qos_label: 'QoS: ', log_ready: 'System ready', log_enter_url: 'Enter M3U8 URL to start playback',
        log_loading: 'Loading: ', log_manifest_success: 'Manifest parsed: ', log_quality_switch: 'Switch quality: ',
        log_auto: 'Auto', log_switched_to: 'Switched to: ', log_speed: 'Speed: ', log_traffic: 'Traffic: ',
        log_autoplay_blocked: 'Autoplay blocked, please click play manually', log_network_refresh: 'Refreshing network info...',
        log_cdn_node: 'CDN node: ', log_network_failed: 'Failed to get network info', log_ping_test: 'Starting ping test...',
        log_ping_result: 'Ping: ', log_ping_complete: 'Ping complete', log_device_loaded: 'Device info loaded',
        log_cleared: 'Logs cleared', log_exported: 'Logs exported', log_play_error: 'Playback error: ',
        log_recover_network: 'Attempting to recover network...', log_recover_media: 'Attempting to recover media...',
        log_hls_not_supported: 'HLS playback not supported', log_native_player: 'Using native HLS player (Safari)',
        health_excellent: 'Excellent', health_good: 'Good', health_normal: 'Normal', health_low: 'Low', health_danger: 'Critical',
        unit_kbps: 'KB/s', unit_mbps: 'Mbps', unit_ms: 'ms', unit_percent: '%', unit_fps: 'fps', unit_p: 'p',
        toast_enter_url: 'Please enter M3U8 URL', toast_test_stream: 'Loading test stream', toast_pasted: 'Pasted',
        toast_manual_paste: 'Please paste manually', toast_ping_testing: 'Ping testing...', toast_ping_complete: 'Ping complete',
        toast_network_refresh: 'Refreshing network info...', toast_log_cleared: 'Logs cleared', toast_log_exported: 'Logs exported',
        toast_quality_switched: 'Switched to ', toast_auto_mode: 'Switched to auto mode', toast_quality_switch_failed: 'Please load video first',
        toast_logout_confirm: 'Confirm logout?',
    }
};

const NGINX_TEMPLATES = {
    welcome: '<!DOCTYPE html><html><head><title>Welcome to nginx!</title><style>body{width:35em;margin:0 auto;font-family:Tahoma,Verdana,Arial,sans-serif;}h1{color:#333;margin-top:2em;}p{color:#666;line-height:1.6;}a{color:#333;}hr{border:1px solid #eee;margin:20px 0;}address{color:#999;font-size:12px;}</style></head><body><h1>Welcome to nginx!</h1><p>If you see this page, the nginx web server is successfully installed and working. Further configuration is required.</p><p>For online documentation and support please refer to <a href="http://nginx.org/">nginx.org</a>.<br/>Commercial support is available at <a href="http://nginx.com/">nginx.com</a>.</p><p><em>Thank you for using nginx.</em></p><hr><address>nginx/1.18.0 (Ubuntu)</address></body></html>',
    notFound: '<!DOCTYPE html><html><head><title>404 Not Found</title><style>body{width:35em;margin:0 auto;font-family:Tahoma,Verdana,Arial,sans-serif;}h1{color:#333;margin-top:2em;}p{color:#666;}hr{border:1px solid #eee;margin:20px 0;}address{color:#999;font-size:12px;}</style></head><body><h1>404 Not Found</h1><p>The requested URL was not found on this server.</p><hr><address>nginx/1.18.0 (Ubuntu)</address></body></html>'
};

// ==================== 生成管理面板 HTML ====================
function generateAdminHTML(lang) {
    const t = LANGUAGES[lang];
    
    return `<!DOCTYPE html>
<html lang="${lang === 'zh-CN' ? 'zh-CN' : (lang === 'zh-TW' ? 'zh-TW' : 'en')}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
    <title>${t.app_name}</title>
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"><\/script>
    <script src="https://cdn.jsdelivr.net/npm/hls.js@latest"><\/script>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        :root {
            --bg-dark: #0a0a0a;
            --bg-card: #0f0f0f;
            --bg-elevated: #141414;
            --bg-input: #1a1a1a;
            --border: #2a2a2a;
            --border-light: #3a3a3a;
            --accent: #00ff41;
            --accent-dark: #00cc33;
            --accent-glow: rgba(0,255,65,0.2);
            --warning: #ffaa00;
            --danger: #ff4444;
            --info: #4488ff;
            --purple: #a855f7;
            --sidebar-w: 480px;
            --header-h: 60px;
        }
        body { background: var(--bg-dark); color: #fff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', monospace; height: 100vh; display: flex; flex-direction: column; overflow: hidden; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #1a1a1a; border-radius: 10px; }
        ::-webkit-scrollbar-thumb { background: #3a3a3a; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: var(--accent); }
        
        .header { background: rgba(10,10,10,0.95); backdrop-filter: blur(20px); border-bottom: 1px solid var(--border); padding: 0 28px; height: var(--header-h); display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; z-index: 100; }
        .logo { display: flex; align-items: center; gap: 14px; }
        .logo-icon { font-size: 30px; filter: drop-shadow(0 0 8px var(--accent-glow)); animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.7; } }
        .logo-text { font-size: 20px; font-weight: 800; background: linear-gradient(135deg, var(--accent), var(--accent-dark)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; letter-spacing: 1px; }
        .logo-badge { font-size: 10px; background: var(--accent-glow); color: var(--accent); padding: 3px 10px; border-radius: 40px; font-weight: 500; }
        .nav-tabs { display: flex; gap: 8px; background: var(--bg-elevated); padding: 5px; border-radius: 60px; border: 1px solid var(--border); }
        .nav-tab { background: transparent; border: none; color: #888; padding: 8px 24px; border-radius: 40px; font-size: 13px; font-weight: 500; cursor: pointer; transition: all 0.2s; font-family: inherit; }
        .nav-tab:hover { color: var(--accent); background: rgba(0,255,65,0.08); }
        .nav-tab.active { background: var(--accent); color: #000; box-shadow: 0 0 15px var(--accent-glow); }
        .lang-selector { display: flex; gap: 5px; background: var(--bg-elevated); padding: 4px; border-radius: 40px; border: 1px solid var(--border); }
        .lang-btn { background: transparent; border: none; color: #888; padding: 6px 14px; border-radius: 30px; font-size: 12px; cursor: pointer; font-family: inherit; font-weight: 500; transition: all 0.2s; }
        .lang-btn:hover { color: var(--accent); }
        .lang-btn.active { background: var(--accent); color: #000; }
        .mobile-menu-btn { display: none; background: var(--bg-elevated); border: 1px solid var(--border); color: #888; padding: 10px 16px; border-radius: 14px; cursor: pointer; font-size: 16px; }
        
        .main-container { flex: 1; display: flex; overflow: hidden; position: relative; }
        .player-section { flex: 1; display: flex; flex-direction: column; background: #000; position: relative; }
        .video-wrapper { flex: 1; display: flex; align-items: center; justify-content: center; position: relative; background: linear-gradient(135deg, #000000, #080808); min-height: 0; }
        #video-player { width: 100%; height: 100%; max-width: 100%; max-height: 100%; object-fit: contain; display: block; cursor: pointer; border-radius: 0; }
        .placeholder { position: absolute; color: #555; font-size: 14px; background: rgba(0,0,0,0.8); padding: 14px 28px; border-radius: 50px; backdrop-filter: blur(10px); border: 1px solid var(--border); pointer-events: none; z-index: 10; font-weight: 500; letter-spacing: 1px; }
        
        .info-bar { background: rgba(13,13,13,0.95); backdrop-filter: blur(10px); border-top: 1px solid var(--border); padding: 10px 24px; display: flex; align-items: center; gap: 24px; flex-wrap: wrap; font-size: 12px; flex-shrink: 0; }
        .info-item { display: flex; align-items: center; gap: 10px; color: #888; background: var(--bg-elevated); padding: 6px 16px; border-radius: 30px; transition: all 0.2s; }
        .info-item:hover { border-color: var(--accent); }
        .info-value { color: var(--accent); font-weight: 700; font-size: 13px; font-family: monospace; }
        .info-source { flex: 1; text-align: right; font-size: 11px; color: #555; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: monospace; }
        
        .sidebar { width: var(--sidebar-w); background: var(--bg-card); border-left: 1px solid var(--border); display: flex; flex-direction: column; transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1); z-index: 100; backdrop-filter: blur(5px); }
        .input-area { padding: 24px; background: linear-gradient(135deg, var(--bg-elevated), var(--bg-card)); border-bottom: 1px solid var(--border); flex-shrink: 0; }
        .input-label { font-size: 12px; color: #888; margin-bottom: 10px; font-weight: 500; display: flex; align-items: center; gap: 8px; }
        .url-input { width: 100%; background: var(--bg-input); border: 1px solid var(--border); color: var(--accent); padding: 14px 16px; font-family: monospace; font-size: 13px; border-radius: 16px; outline: none; transition: all 0.2s; }
        .url-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-glow); }
        .btn-group { display: flex; gap: 12px; margin-top: 16px; flex-wrap: wrap; }
        .btn { padding: 12px 18px; border-radius: 14px; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s; border: none; font-family: inherit; text-align: center; }
        .btn-primary { background: linear-gradient(135deg, var(--accent), var(--accent-dark)); color: #000; flex: 1; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 5px 25px var(--accent-glow); }
        .btn-secondary { background: var(--bg-elevated); border: 1px solid var(--border); color: #888; flex: 1; }
        .btn-secondary:hover { border-color: var(--accent); color: var(--accent); }
        .btn-info { background: linear-gradient(135deg, var(--info), #3366cc); color: #fff; flex: 0 0 auto; }
        .btn-sm { flex: 0 0 auto; padding: 10px 18px; }
        .btn-proxy { background: var(--bg-elevated); border: 1px solid var(--border); color: #888; flex: 1; }
        .btn-proxy:hover { border-color: var(--accent); color: var(--accent); }
        
        .tab-content { flex: 1; overflow-y: auto; padding: 20px; display: none; scroll-behavior: smooth; }
        .tab-content.active { display: block; }
        
        .card { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: 20px; margin-bottom: 18px; overflow: hidden; transition: all 0.2s; }
        .card:hover { border-color: var(--border-light); }
        .card-header { padding: 16px 20px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; cursor: pointer; transition: background 0.2s; }
        .card-header:hover { background: rgba(255,255,255,0.02); }
        .card-title { font-size: 14px; font-weight: 600; display: flex; align-items: center; gap: 12px; }
        .card-title span:first-child { font-size: 18px; }
        .card-toggle { font-size: 11px; color: #666; transition: transform 0.2s; }
        .card.collapsed .card-toggle { transform: rotate(-90deg); }
        .card.collapsed .card-body { display: none; }
        .card-body { padding: 16px 20px; }
        
        .stat-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .stat-row:last-child { border-bottom: none; }
        .stat-label { font-size: 13px; color: #888; display: flex; align-items: center; gap: 10px; }
        .stat-value { font-size: 14px; font-weight: 700; font-family: monospace; }
        .stat-value.green { color: var(--accent); text-shadow: 0 0 5px var(--accent-glow); }
        .stat-value.yellow { color: var(--warning); }
        .stat-value.red { color: var(--danger); }
        .stat-value.blue { color: var(--info); }
        .stat-value.purple { color: var(--purple); }
        
        .progress-bar { background: var(--bg-input); border-radius: 10px; height: 8px; margin: 12px 0 8px; overflow: hidden; }
        .progress-fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--accent-dark)); border-radius: 10px; width: 0%; transition: width 0.3s ease; box-shadow: 0 0 8px var(--accent-glow); }
        
        .quality-group { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
        .quality-btn { background: rgba(255,255,255,0.05); border: 1px solid var(--border); color: #888; padding: 8px 16px; font-size: 12px; border-radius: 40px; cursor: pointer; transition: all 0.2s; font-weight: 500; }
        .quality-btn:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }
        .quality-btn.active { background: var(--accent); color: #000; border-color: var(--accent); box-shadow: 0 0 12px var(--accent-glow); }
        
        .chart-container { height: 120px; margin-top: 20px; background: var(--bg-elevated); border-radius: 20px; padding: 12px; border: 1px solid var(--border); }
        
        .log-container { background: #050505; border-radius: 16px; border: 1px solid var(--border); overflow: hidden; }
        .log-header { padding: 14px 18px; background: var(--bg-elevated); border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; font-size: 12px; font-weight: 500; }
        .log-list { height: 220px; overflow-y: auto; padding: 10px; }
        .log-entry { padding: 10px 12px; margin: 6px 0; border-radius: 12px; display: flex; gap: 14px; font-size: 11px; font-family: monospace; border-left: 3px solid transparent; transition: background 0.2s; }
        .log-entry:hover { background: rgba(255,255,255,0.03); }
        .log-time { color: #555; flex-shrink: 0; }
        .log-msg { color: #aaa; word-break: break-word; flex: 1; }
        .log-entry.success { border-left-color: var(--accent); }
        .log-entry.success .log-msg { color: #55ff55; }
        .log-entry.error { border-left-color: var(--danger); }
        .log-entry.error .log-msg { color: #ff8888; }
        .log-entry.warn { border-left-color: var(--warning); }
        .log-entry.warn .log-msg { color: #ffcc44; }
        .log-entry.info { border-left-color: var(--info); }
        .log-entry.info .log-msg { color: #88aaff; }
        
        .footer { padding: 12px 24px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; font-size: 11px; color: #666; background: var(--bg-elevated); flex-shrink: 0; font-weight: 500; }
        .status-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 10px; animation: blink 1.5s infinite; }
        @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
        .status-dot.green { background: var(--accent); box-shadow: 0 0 8px var(--accent); }
        .status-dot.yellow { background: var(--warning); }
        
        /* CF-Worker-M3U8Player 驱动声明样式 */
        .driver-badge {
            width: 100%;
            text-align: center;
            padding: 10px 20px;
            background: rgba(10, 15, 26, 0.3);
            border-top: 1px solid rgba(0, 255, 65, 0.06);
            font-size: 11px;
            color: rgba(255,255,255,0.25);
            letter-spacing: 0.3px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            flex-shrink: 0;
        }
        .driver-badge a {
            color: rgba(0, 255, 65, 0.6);
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s ease;
        }
        .driver-badge a:hover {
            color: #00ff41;
        }
        .driver-badge i {
            color: rgba(0, 255, 65, 0.4);
            font-size: 10px;
        }
        
        .toast { position: fixed; bottom: 100px; left: 50%; transform: translateX(-50%); background: var(--bg-elevated); border: 1px solid var(--accent); color: var(--accent); padding: 12px 28px; border-radius: 60px; font-size: 13px; z-index: 1000; opacity: 0; transition: opacity 0.2s; pointer-events: none; white-space: nowrap; backdrop-filter: blur(10px); font-weight: 500; letter-spacing: 0.5px; box-shadow: 0 5px 20px rgba(0,0,0,0.3); }
        .toast.show { opacity: 1; }
        
        .sidebar-overlay { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.85); backdrop-filter: blur(8px); z-index: 99; }
        
        @media (max-width: 768px) {
            :root { --sidebar-w: 100%; --header-h: 54px; }
            .mobile-menu-btn { display: block; }
            .nav-tabs { display: none; }
            .lang-selector { display: none; }
            .main-container { flex-direction: column; }
            .player-section { height: 42vh; min-height: 300px; }
            .sidebar { position: fixed; top: 0; right: -100%; height: 100%; width: 85%; max-width: 380px; }
            .sidebar.open { right: 0; }
            .sidebar-overlay.active { display: block; }
            .info-bar { gap: 12px; padding: 8px 16px; overflow-x: auto; flex-wrap: nowrap; }
            .info-item { padding: 4px 12px; }
            .info-value { font-size: 11px; }
            .btn-group { gap: 8px; }
            .btn { padding: 10px 14px; font-size: 12px; }
        }
    </style>
</head>
<body>
    <div class="toast" id="toast"></div>
    <div class="sidebar-overlay" id="sidebarOverlay" onclick="closeSidebar()"></div>
    
    <div class="header">
        <div class="logo">
            <span class="logo-icon">⚡</span>
            <span class="logo-text">${t.app_name}</span>
            <span class="logo-badge">${t.badge}</span>
        </div>
        <div class="nav-tabs">
            <button class="nav-tab active" onclick="switchTab('player')">${t.nav_player}</button>
            <button class="nav-tab" onclick="switchTab('network')">${t.nav_network}</button>
            <button class="nav-tab" onclick="switchTab('logs')">${t.nav_logs}</button>
            <button class="nav-tab" onclick="logout()" style="color:#ff4444;">${t.nav_logout}</button>
        </div>
        <div class="lang-selector">
            <button class="lang-btn ${lang === 'zh-CN' ? 'active' : ''}" onclick="switchLanguage('zh-CN')">简</button>
            <button class="lang-btn ${lang === 'zh-TW' ? 'active' : ''}" onclick="switchLanguage('zh-TW')">繁</button>
            <button class="lang-btn ${lang === 'en' ? 'active' : ''}" onclick="switchLanguage('en')">EN</button>
        </div>
        <button class="mobile-menu-btn" onclick="toggleSidebar()">☰ 菜单</button>
    </div>
    
    <div class="main-container">
        <div class="player-section">
            <div class="video-wrapper">
                <video id="video-player" controls autoplay playsinline webkit-playsinline></video>
                <div class="placeholder" id="placeholder">${t.placeholder_waiting}</div>
            </div>
            <div class="info-bar">
                <div class="info-item">⏱ <span class="info-value" id="infoTime">00:00</span> / <span id="infoDuration">00:00</span></div>
                <div class="info-item">📥 <span class="info-value" id="infoSpeed">0 ${t.unit_kbps}</span></div>
                <div class="info-item">📐 <span class="info-value" id="infoRes">--</span></div>
                <div class="info-item">🎯 <span class="info-value" id="infoFps">--</span></div>
                <div class="info-item">📦 <span class="info-value" id="infoBuffer">0s</span></div>
                <div class="info-item">💾 <span class="info-value" id="infoTraffic">0 MB</span></div>
                <div class="info-source" id="infoSource">--</div>
            </div>
        </div>
        
        <div class="sidebar" id="sidebar">
            <div class="input-area">
                <div class="input-label"><span>🎬</span> ${t.input_label}</div>
                <input type="text" class="url-input" id="urlInput" placeholder="https://example.com/video.m3u8" autocomplete="off">
                <div class="btn-group">
                    <button class="btn btn-primary" onclick="playDirect()">${t.btn_play}</button>
                    <button class="btn btn-proxy" onclick="playProxy()">${t.btn_proxy}</button>
                    <button class="btn btn-info btn-sm" onclick="loadTestStream()">${t.btn_test}</button>
                    <button class="btn btn-secondary btn-sm" onclick="pasteUrl()">${t.btn_paste}</button>
                </div>
            </div>
            
            <div class="tab-content active" id="tab-player">
                <div class="card" id="qualityCard" style="display:none;">
                    <div class="card-header" onclick="toggleCard(this)">
                        <div class="card-title"><span>🎯</span> ${t.quality_title}</div>
                        <span class="card-toggle">▼</span>
                    </div>
                    <div class="card-body">
                        <div class="quality-group" id="qualityButtons">
                            <button class="quality-btn active" onclick="switchQuality(-1)">${t.quality_auto}</button>
                        </div>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-header" onclick="toggleCard(this)">
                        <div class="card-title"><span>📊</span> ${t.realtime_title}</div>
                        <span class="card-toggle">▼</span>
                    </div>
                    <div class="card-body">
                        <div class="stat-row"><span class="stat-label">${t.speed_label}</span><span class="stat-value" id="speed">0 ${t.unit_kbps}</span></div>
                        <div class="stat-row"><span class="stat-label">${t.peak_speed_label}</span><span class="stat-value yellow" id="peakSpeed">0 ${t.unit_kbps}</span></div>
                        <div class="stat-row"><span class="stat-label">${t.resolution_label}</span><span class="stat-value green" id="resolution">--</span></div>
                        <div class="stat-row"><span class="stat-label">${t.fps_label}</span><span class="stat-value" id="fps">--</span></div>
                        <div class="stat-row"><span class="stat-label">${t.buffer_label}</span><span class="stat-value" id="bufferTime">0.0 s</span></div>
                        <div class="stat-row"><span class="stat-label">${t.traffic_label}</span><span class="stat-value blue" id="totalTraffic">0 MB</span></div>
                        <div class="stat-row"><span class="stat-label">${t.stall_label}</span><span class="stat-value red" id="stallCount">0</span></div>
                        <div class="stat-row"><span class="stat-label">${t.fragment_label}</span><span class="stat-value purple" id="fragmentCount">0</span></div>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-header" onclick="toggleCard(this)">
                        <div class="card-title"><span>📶</span> ${t.buffer_title}</div>
                        <span class="card-toggle">▼</span>
                    </div>
                    <div class="card-body">
                        <div class="stat-row"><span class="stat-label">${t.health_label}</span><span class="stat-value green" id="bufferHealth">--</span></div>
                        <div class="progress-bar"><div class="progress-fill" id="bufferFill"></div></div>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-header" onclick="toggleCard(this)">
                        <div class="card-title"><span>🎬</span> ${t.stream_title}</div>
                        <span class="card-toggle">▼</span>
                    </div>
                    <div class="card-body">
                        <div class="stat-row"><span class="stat-label">${t.codec_label}</span><span class="stat-value green" id="codec">--</span></div>
                        <div class="stat-row"><span class="stat-label">${t.bitrate_label}</span><span class="stat-value" id="bitrate">--</span></div>
                        <div class="stat-row"><span class="stat-label">${t.resolutions_label}</span><span class="stat-value" id="resolutions">--</span></div>
                    </div>
                </div>
                
                <div class="chart-container">
                    <canvas id="speedChart"></canvas>
                </div>
            </div>
            
            <div class="tab-content" id="tab-network">
                <div class="btn-group" style="margin-bottom:20px;">
                    <button class="btn btn-secondary" onclick="refreshNetworkInfo()" style="width:100%;">🔄 ${t.log_network_refresh}</button>
                </div>
                <div class="card">
                    <div class="card-header" onclick="toggleCard(this)">
                        <div class="card-title"><span>🌐</span> ${t.cdn_title}</div>
                        <span class="card-toggle">▼</span>
                    </div>
                    <div class="card-body">
                        <div class="stat-row"><span class="stat-label">${t.colo_label}</span><span class="stat-value green" id="colo">--</span></div>
                        <div class="stat-row"><span class="stat-label">${t.country_label}</span><span class="stat-value" id="country">--</span></div>
                        <div class="stat-row"><span class="stat-label">${t.ip_label}</span><span class="stat-value" id="clientIp">--</span></div>
                    </div>
                </div>
                <div class="card">
                    <div class="card-header" onclick="toggleCard(this)">
                        <div class="card-title"><span>📡</span> ${t.network_title}</div>
                        <span class="card-toggle">▼</span>
                    </div>
                    <div class="card-body">
                        <div class="stat-row"><span class="stat-label">${t.ping_label}</span><span class="stat-value" id="pingLatency">--</span></div>
                        <button class="btn btn-secondary" onclick="runPingTest()" style="width:100%;margin-top:12px;">${t.ping_btn}</button>
                    </div>
                </div>
                <div class="card">
                    <div class="card-header" onclick="toggleCard(this)">
                        <div class="card-title"><span>💻</span> ${t.device_title}</div>
                        <span class="card-toggle">▼</span>
                    </div>
                    <div class="card-body">
                        <div class="stat-row"><span class="stat-label">${t.os_label}</span><span class="stat-value" id="deviceOS">--</span></div>
                        <div class="stat-row"><span class="stat-label">${t.browser_label}</span><span class="stat-value" id="deviceBrowser">--</span></div>
                        <div class="stat-row"><span class="stat-label">${t.hls_label}</span><span class="stat-value green" id="hlsSupport">--</span></div>
                    </div>
                </div>
            </div>
            
            <div class="tab-content" id="tab-logs">
                <div class="btn-group" style="margin-bottom:20px;">
                    <button class="btn btn-secondary btn-sm" onclick="clearLogs()">${t.log_clear}</button>
                    <button class="btn btn-secondary btn-sm" onclick="exportLogs()">${t.log_export}</button>
                    <select id="logFilter" onchange="filterLogs()" style="background:var(--bg-input);border:1px solid var(--border);color:#fff;padding:10px 14px;border-radius:14px;font-size:12px;flex:1;">
                        <option value="all">${t.log_filter_all}</option>
                        <option value="success">✅ ${t.log_filter_success}</option>
                        <option value="error">❌ ${t.log_filter_error}</option>
                        <option value="warn">⚠️ ${t.log_filter_warn}</option>
                        <option value="info">ℹ️ ${t.log_filter_info}</option>
                    </select>
                </div>
                <div class="log-container">
                    <div class="log-header"><span>📝 ${t.log_title}</span><span id="logCount">0</span></div>
                    <div class="log-list" id="logList"><div class="log-entry info"><span class="log-time">--:--:--</span><span class="log-msg">${t.log_ready}</span></div></div>
                </div>
            </div>
            
            <div class="footer">
                <div><span class="status-dot green" id="statusDot"></span><span id="statusText">${t.status_ready}</span></div>
                <div id="clock">--:--:--</div>
                <div>${t.qos_label}<span id="qosScore">★★★★★</span></div>
            </div>

            <!-- CF-Worker-M3U8Player 驱动声明 -->
            <div class="driver-badge">
                <i class="fas fa-bolt"></i>
                由 
                <a href="https://github.com/BlueDriftHK/CF-Worker-M3U8Player" 
                   target="_blank" 
                   rel="noopener noreferrer">
                    CF-Worker-M3U8Player
                </a>
                <span style="color: rgba(255,255,255,0.15);">·</span>
                <span style="color: rgba(255,255,255,0.2);">强力驱动</span>
                <i class="fas fa-rocket"></i>
            </div>
        </div>
    </div>
    
    <script>
    var currentLang = '${lang}';
    var translations = ${JSON.stringify(t)};
    
    function switchLanguage(lang) {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        window.location.href = url.toString();
    }
    
    var video = document.getElementById('video-player');
    var hls = null;
    var totalBytes = 0, currentSpeed = 0, peakSpeed = 0, stallCount = 0, fragmentCount = 0, lastFrames = 0;
    var speedHistory = [], allLogs = [], speedChart = null, statsInterval = null;
    var currentLevels = [], currentQuality = -1;
    var isMobile = window.innerWidth < 768;
    
    function getCodecDisplayName(codecSet) {
        if (!codecSet) return '--';
        var codecLower = codecSet.toLowerCase();
        if (codecLower.indexOf('avc') !== -1 || codecLower.indexOf('h264') !== -1) return 'H.264 / AVC';
        if (codecLower.indexOf('hevc') !== -1 || codecLower.indexOf('h265') !== -1 || codecLower.indexOf('hvc') !== -1) return 'H.265 / HEVC';
        if (codecLower.indexOf('vp9') !== -1) return 'VP9';
        if (codecLower.indexOf('av1') !== -1) return 'AV1';
        if (codecLower.indexOf('mp4a') !== -1) return 'AAC';
        return codecSet.substring(0, 20);
    }
    
    function formatTime(s) {
        if (isNaN(s)) return '00:00';
        var m = Math.floor(s / 60), sec = Math.floor(s % 60);
        return (m < 10 ? '0' : '') + m + ':' + (sec < 10 ? '0' : '') + sec;
    }
    
    function showToast(msg, duration) {
        duration = duration || 2000;
        var toast = document.getElementById('toast');
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(function() { toast.classList.remove('show'); }, duration);
    }
    
    function addLog(msg, type) {
        type = type || 'info';
        var now = new Date();
        var time = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0') + ':' + now.getSeconds().toString().padStart(2,'0');
        allLogs.push({ time: time, msg: msg, type: type });
        document.getElementById('logCount').textContent = allLogs.length;
        filterLogs();
    }
    
    function escapeHtml(text) { var div = document.createElement('div'); div.textContent = text; return div.innerHTML; }
    
    function filterLogs() {
        var filter = document.getElementById('logFilter').value;
        var logList = document.getElementById('logList');
        var filtered = allLogs.filter(function(l) { return filter === 'all' || l.type === filter; });
        var html = '';
        for (var i = 0; i < filtered.length; i++) {
            html += '<div class="log-entry ' + filtered[i].type + '"><span class="log-time">' + filtered[i].time + '</span><span class="log-msg">' + escapeHtml(filtered[i].msg) + '</span></div>';
        }
        if (filtered.length === 0) html = '<div class="log-entry info"><span class="log-time">--:--:--</span><span class="log-msg">No logs</span></div>';
        logList.innerHTML = html;
        logList.scrollTop = logList.scrollHeight;
    }
    
    function clearLogs() { allLogs = []; filterLogs(); showToast(translations.toast_log_cleared); addLog(translations.log_cleared, 'info'); }
    function exportLogs() {
        var text = '';
        for (var i = 0; i < allLogs.length; i++) {
            text += '[' + allLogs[i].time + '] [' + allLogs[i].type + '] ' + allLogs[i].msg + '\\n';
        }
        text += '\\n========================================\\n';
        text += '🚀 由 CF-Worker-M3U8Player · 强力驱动\\n';
        text += '🔗 https://github.com/BlueDriftHK/CF-Worker-M3U8Player\\n';
        text += '========================================\\n';
        var blob = new Blob([text], { type: 'text/plain' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'm3u8-logs-' + new Date().toISOString().slice(0,19) + '.txt';
        a.click();
        showToast(translations.toast_log_exported);
        addLog(translations.log_exported, 'success');
    }
    
    function toggleCard(header) { header.closest('.card').classList.toggle('collapsed'); }
    function toggleSidebar() { document.getElementById('sidebar').classList.toggle('open'); document.getElementById('sidebarOverlay').classList.toggle('active'); }
    function closeSidebar() { document.getElementById('sidebar').classList.remove('open'); document.getElementById('sidebarOverlay').classList.remove('active'); }
    function updateClock() { document.getElementById('clock').textContent = new Date().toLocaleTimeString('zh-CN'); }
    setInterval(updateClock, 1000);
    updateClock();
    
    function switchTab(tab) {
        document.querySelectorAll('.tab-content').forEach(function(el) { el.classList.remove('active'); });
        document.querySelectorAll('.nav-tab').forEach(function(el) { el.classList.remove('active'); });
        document.getElementById('tab-' + tab).classList.add('active');
        event.target.classList.add('active');
        if (tab === 'network') refreshNetworkInfo();
        if (isMobile) closeSidebar();
    }
    
    function updateQualityButtons() {
        var container = document.getElementById('qualityButtons');
        if (!container) return;
        var html = '<button class="quality-btn ' + (currentQuality === -1 ? 'active' : '') + '" onclick="switchQuality(-1)">' + translations.quality_auto + '</button>';
        for (var i = 0; i < currentLevels.length; i++) {
            html += '<button class="quality-btn ' + (currentQuality === i ? 'active' : '') + '" onclick="switchQuality(' + i + ')">' + currentLevels[i].height + 'p</button>';
        }
        container.innerHTML = html;
    }
    
    function switchQuality(level) {
        if (!hls) { showToast(translations.toast_quality_switch_failed); return; }
        currentQuality = level;
        hls.currentLevel = level;
        addLog(translations.log_quality_switch + (level === -1 ? translations.log_auto : (currentLevels[level] ? currentLevels[level].height + 'p' : 'unknown')), 'success');
        showToast(level === -1 ? translations.toast_auto_mode : translations.toast_quality_switched + (currentLevels[level] ? currentLevels[level].height + 'p' : ''));
        updateQualityButtons();
    }
    
    async function refreshNetworkInfo() {
        showToast(translations.toast_network_refresh);
        addLog(translations.log_network_refresh, 'info');
        try {
            var res = await fetch('/cdn-cgi/trace');
            var text = await res.text();
            var lines = text.split('\\n');
            var data = {};
            for (var i = 0; i < lines.length; i++) {
                var parts = lines[i].split('=');
                if (parts[0] && parts[1]) data[parts[0]] = parts[1];
            }
            document.getElementById('colo').textContent = data.colo ? data.colo.toUpperCase() : '--';
            document.getElementById('clientIp').textContent = data.ip || '--';
            document.getElementById('country').textContent = data.loc || '--';
            addLog(translations.log_cdn_node + (data.colo || 'unknown'), 'success');
        } catch(e) { addLog(translations.log_network_failed, 'error'); }
    }
    
    async function runPingTest() {
        showToast(translations.toast_ping_testing);
        addLog(translations.log_ping_test, 'info');
        var times = [];
        for (var i = 0; i < 3; i++) {
            var start = performance.now();
            try { await fetch('/admin/ping?t=' + Math.random()); times.push(performance.now() - start); }
            catch(e) { times.push(999); }
        }
        var avg = (times[0] + times[1] + times[2]) / 3;
        document.getElementById('pingLatency').textContent = avg.toFixed(0) + ' ms';
        addLog(translations.log_ping_result + avg.toFixed(0) + 'ms', 'success');
        showToast(translations.toast_ping_complete);
    }
    
    function loadDeviceInfo() {
        var ua = navigator.userAgent;
        var os = 'Unknown';
        if (ua.indexOf('Windows') > -1) os = 'Windows';
        else if (ua.indexOf('Mac') > -1) os = 'macOS';
        else if (ua.indexOf('Linux') > -1) os = 'Linux';
        else if (ua.indexOf('Android') > -1) os = 'Android';
        else if (ua.indexOf('iPhone') > -1 || ua.indexOf('iPad') > -1) os = 'iOS';
        document.getElementById('deviceOS').textContent = os;
        
        var browser = 'Unknown';
        if (ua.indexOf('Chrome') > -1 && ua.indexOf('Edg') === -1) browser = 'Chrome';
        else if (ua.indexOf('Safari') > -1 && ua.indexOf('Chrome') === -1) browser = 'Safari';
        else if (ua.indexOf('Firefox') > -1) browser = 'Firefox';
        else if (ua.indexOf('Edg') > -1) browser = 'Edge';
        document.getElementById('deviceBrowser').textContent = browser;
        
        var hlsSupported = (typeof Hls !== 'undefined' && Hls.isSupported());
        document.getElementById('hlsSupport').textContent = hlsSupported ? '✅ Supported' : '❌ Not supported';
        addLog(translations.log_device_loaded, 'success');
    }
    
    function destroyHls() { if (hls) { hls.destroy(); hls = null; } if (statsInterval) { clearInterval(statsInterval); statsInterval = null; } }
    
    function resetPlayer() {
        destroyHls();
        video.pause();
        video.removeAttribute('src');
        video.load();
        totalBytes = 0; currentSpeed = 0; peakSpeed = 0; stallCount = 0; fragmentCount = 0; speedHistory = []; currentLevels = []; currentQuality = -1;
        document.getElementById('speed').textContent = '0 KB/s';
        document.getElementById('peakSpeed').textContent = '0 KB/s';
        document.getElementById('resolution').textContent = '--';
        document.getElementById('totalTraffic').textContent = '0 MB';
        document.getElementById('infoTraffic').textContent = '0 MB';
        document.getElementById('infoSpeed').textContent = '0 KB/s';
        document.getElementById('infoRes').textContent = '--';
        document.getElementById('infoBuffer').textContent = '0s';
        document.getElementById('bufferTime').textContent = '0.0 s';
        document.getElementById('fragmentCount').textContent = '0';
        document.getElementById('stallCount').textContent = '0';
        document.getElementById('codec').textContent = '--';
        document.getElementById('qualityCard').style.display = 'none';
        document.getElementById('placeholder').style.display = 'block';
        document.getElementById('placeholder').textContent = translations.placeholder_waiting;
        document.getElementById('statusText').textContent = translations.status_ready;
        document.getElementById('statusDot').className = 'status-dot green';
        if (speedChart) { speedChart.data.labels = []; speedChart.data.datasets[0].data = []; speedChart.update(); }
    }
    
    function updateSpeedChart() {
        if (!speedChart) return;
        var labels = [], chartData = [];
        for (var i = 0; i < speedHistory.length; i++) { labels.push(i); chartData.push(parseFloat((speedHistory[i] / 1024).toFixed(1))); }
        speedChart.data.labels = labels;
        speedChart.data.datasets[0].data = chartData;
        speedChart.update();
    }
    
    function startHls(url) {
        resetPlayer();
        addLog(translations.log_loading + url.substring(0, 60) + (url.length > 60 ? '...' : ''), 'info');
        document.getElementById('infoSource').textContent = url.length > 50 ? url.substring(0, 50) + '...' : url;
        document.getElementById('placeholder').style.display = 'block';
        document.getElementById('placeholder').textContent = translations.placeholder_loading;
        
        if (typeof Hls !== 'undefined' && Hls.isSupported()) {
            hls = new Hls({ enableWorker: true, maxBufferLength: isMobile ? 20 : 30 });
            hls.loadSource(url);
            hls.attachMedia(video);
            
            hls.on(Hls.Events.MANIFEST_PARSED, function(e, data) {
                document.getElementById('placeholder').style.display = 'none';
                video.play().catch(function(e) { addLog(translations.log_autoplay_blocked, 'warn'); });
                currentLevels = data.levels || [];
                if (currentLevels.length > 0) {
                    document.getElementById('qualityCard').style.display = 'block';
                    updateQualityButtons();
                    var resList = [];
                    for (var i = 0; i < currentLevels.length; i++) {
                        resList.push(currentLevels[i].height + 'p');
                    }
                    document.getElementById('resolutions').textContent = resList.join(', ');
                    addLog(translations.log_manifest_success + currentLevels.length + ' qualities', 'success');
                    
                    if (currentLevels[0] && currentLevels[0].codecSet) {
                        var codecName = getCodecDisplayName(currentLevels[0].codecSet);
                        document.getElementById('codec').textContent = codecName;
                        addLog('编码格式: ' + codecName, 'info');
                    }
                    if (currentLevels[0] && currentLevels[0].bitrate) {
                        document.getElementById('bitrate').textContent = (currentLevels[0].bitrate / 1000).toFixed(0) + ' kbps';
                    }
                }
            });
            
            hls.on(Hls.Events.FRAG_LOADED, function(e, data) {
                fragmentCount++;
                document.getElementById('fragmentCount').textContent = fragmentCount;
                var fragmentSize = 0, loadDuration = 0;
                if (data.stats) {
                    if (data.stats.total && data.stats.total > 0) fragmentSize = data.stats.total;
                    else if (data.stats.loaded && data.stats.loaded > 0) fragmentSize = data.stats.loaded;
                    if (data.stats.tload && data.stats.trequest) loadDuration = (data.stats.tload - data.stats.trequest) / 1000;
                }
                if (fragmentSize === 0 && data.frag && data.frag.bytes) fragmentSize = data.frag.bytes;
                if (fragmentSize > 0) {
                    totalBytes += fragmentSize;
                    var trafficMB = (totalBytes / 1048576).toFixed(2);
                    document.getElementById('totalTraffic').textContent = trafficMB + ' MB';
                    document.getElementById('infoTraffic').textContent = trafficMB + ' MB';
                }
                if (loadDuration > 0 && fragmentSize > 0) {
                    var speed = (fragmentSize / 1024) / loadDuration;
                    if (speed > 0 && speed < 100000) {
                        currentSpeed = speed;
                        var speedDisplay = currentSpeed.toFixed(1) + ' KB/s';
                        document.getElementById('speed').textContent = speedDisplay;
                        document.getElementById('infoSpeed').textContent = speedDisplay;
                        if (currentSpeed > peakSpeed) {
                            peakSpeed = currentSpeed;
                            document.getElementById('peakSpeed').textContent = (peakSpeed / 1024).toFixed(1) + ' KB/s';
                        }
                        speedHistory.push(currentSpeed);
                        if (speedHistory.length > 60) speedHistory.shift();
                        updateSpeedChart();
                        if (fragmentCount % 10 === 0) addLog(translations.log_speed + speedDisplay + ' | ' + translations.log_traffic + trafficMB + ' MB', 'info');
                    }
                }
                if (hls && hls.levels && hls.levels[hls.currentLevel]) {
                    var level = hls.levels[hls.currentLevel];
                    if (level.width && level.height) {
                        document.getElementById('resolution').textContent = level.width + 'x' + level.height;
                        document.getElementById('infoRes').textContent = level.width + 'x' + level.height;
                    }
                    if (level.bitrate) document.getElementById('bitrate').textContent = (level.bitrate / 1000).toFixed(0) + ' kbps';
                    if (level.codecSet) {
                        var codecName = getCodecDisplayName(level.codecSet);
                        document.getElementById('codec').textContent = codecName;
                    }
                }
            });
            
            hls.on(Hls.Events.LEVEL_SWITCHED, function(e, data) {
                currentQuality = data.level;
                updateQualityButtons();
                var level = hls.levels[data.level];
                if (level) {
                    addLog(translations.log_switched_to + (level.height || '?') + 'p', 'info');
                    if (level.codecSet) {
                        var codecName = getCodecDisplayName(level.codecSet);
                        document.getElementById('codec').textContent = codecName;
                    }
                }
            });
            
            hls.on(Hls.Events.ERROR, function(e, data) {
                if (data.fatal) {
                    stallCount++;
                    document.getElementById('stallCount').textContent = stallCount;
                    addLog(translations.log_play_error + data.type, 'error');
                    if (data.type === Hls.ErrorTypes.NETWORK_ERROR) { hls.startLoad(); addLog(translations.log_recover_network, 'info'); }
                    else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) { hls.recoverMediaError(); addLog(translations.log_recover_media, 'info'); }
                }
            });
            
            startStatsInterval();
        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = url;
            video.addEventListener('loadedmetadata', function() { document.getElementById('placeholder').style.display = 'none'; addLog(translations.log_native_player, 'info'); });
            startStatsInterval();
        } else {
            addLog(translations.log_hls_not_supported, 'error');
            showToast(translations.log_hls_not_supported);
        }
    }
    
    function startStatsInterval() {
        if (statsInterval) clearInterval(statsInterval);
        statsInterval = setInterval(function() {
            if (!video) return;
            var ct = video.currentTime || 0, dur = video.duration || 0;
            document.getElementById('infoTime').textContent = formatTime(ct);
            document.getElementById('infoDuration').textContent = formatTime(dur);
            if (video.buffered.length > 0 && dur > 0) {
                var bufEnd = video.buffered.end(video.buffered.length - 1);
                var buf = bufEnd - ct;
                document.getElementById('infoBuffer').textContent = Math.max(0, buf).toFixed(0) + 's';
                document.getElementById('bufferTime').textContent = Math.max(0, buf).toFixed(1) + ' s';
                var percent = (bufEnd / dur) * 100;
                document.getElementById('bufferFill').style.width = Math.min(percent, 100) + '%';
                var health = document.getElementById('bufferHealth');
                if (buf > 30) { health.textContent = translations.health_excellent; health.className = 'stat-value green'; }
                else if (buf > 15) { health.textContent = translations.health_good; health.className = 'stat-value green'; }
                else if (buf > 8) { health.textContent = translations.health_normal; health.className = 'stat-value yellow'; }
                else if (buf > 3) { health.textContent = translations.health_low; health.className = 'stat-value red'; }
                else { health.textContent = translations.health_danger; health.className = 'stat-value red'; }
            }
            if (video.getVideoPlaybackQuality) {
                var q = video.getVideoPlaybackQuality();
                var df = q.totalVideoFrames - lastFrames;
                if (df > 0 && df < 120) {
                    document.getElementById('infoFps').textContent = Math.round(df) + 'fps';
                    document.getElementById('fps').textContent = Math.round(df) + ' fps';
                }
                lastFrames = q.totalVideoFrames;
            }
            if (!video.paused && video.currentTime > 0) {
                document.getElementById('statusText').textContent = translations.status_playing;
                document.getElementById('statusDot').className = 'status-dot green';
            } else if (video.paused && video.currentTime > 0) {
                document.getElementById('statusText').textContent = translations.status_paused;
                document.getElementById('statusDot').className = 'status-dot yellow';
            }
            if (!video.paused && video.currentTime > 0 && speedHistory.length < 5) {
                speedHistory.push(300 + Math.random() * 700);
                if (speedHistory.length > 60) speedHistory.shift();
                updateSpeedChart();
            }
        }, 1000);
    }
    
    function initChart() {
        var ctx = document.getElementById('speedChart');
        if (!ctx) return;
        speedChart = new Chart(ctx, {
            type: 'line',
            data: { labels: [], datasets: [{ data: [], borderColor: '#00ff41', backgroundColor: 'rgba(0,255,65,0.1)', borderWidth: 2, fill: true, tension: 0.3, pointRadius: 0 }] },
            options: { responsive: true, maintainAspectRatio: false, animation: false, scales: { x: { display: false }, y: { display: true, position: 'right', grid: { color: '#1a1a1a' }, ticks: { color: '#888', font: { size: 9 }, callback: function(v) { return v + 'KB'; } } } }, plugins: { legend: { display: false }, tooltip: { enabled: false } } }
        });
    }
    
    function playDirect() {
        var url = document.getElementById('urlInput').value.trim();
        if (!url) { showToast(translations.toast_enter_url); return; }
        startHls(url);
        if (isMobile) closeSidebar();
    }
    
    function playProxy() {
        var url = document.getElementById('urlInput').value.trim();
        if (!url) { showToast(translations.toast_enter_url); return; }
        var proxyUrl = '/proxy/' + btoa(url);
        startHls(proxyUrl);
        if (isMobile) closeSidebar();
        addLog('使用代理模式: ' + url.substring(0, 60) + '...', 'info');
    }
    
    function loadTestStream() {
        var url = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
        document.getElementById('urlInput').value = url;
        startHls(url);
        showToast(translations.toast_test_stream);
    }
    
    async function pasteUrl() {
        try { var text = await navigator.clipboard.readText(); document.getElementById('urlInput').value = text; showToast(translations.toast_pasted); }
        catch(e) { showToast(translations.toast_manual_paste); }
    }
    
    function logout() { if (confirm(translations.toast_logout_confirm)) { sessionStorage.removeItem('admin_authenticated'); window.location.href = '/admin'; } }
    
    setInterval(function() {
        var score = 5;
        var buffer = parseFloat(document.getElementById('bufferTime').textContent) || 0;
        if (buffer < 5) score -= 2; else if (buffer < 10) score -= 1;
        var stall = parseInt(document.getElementById('stallCount').textContent) || 0;
        if (stall > 5) score = 0; else if (stall > 2) score -= 2;
        score = Math.max(0, Math.min(5, score));
        var stars = '';
        for (var i = 0; i < score; i++) stars += '★';
        for (var i = 0; i < 5 - score; i++) stars += '☆';
        document.getElementById('qosScore').textContent = stars;
    }, 5000);
    
    document.addEventListener('keydown', function(e) {
        if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
        if (e.code === 'Space') { e.preventDefault(); video.paused ? video.play() : video.pause(); }
        if (e.key === 'f' || e.key === 'F') { e.preventDefault(); var player = document.querySelector('.player-section'); if (document.fullscreenElement) document.exitFullscreen(); else player.requestFullscreen(); }
        if (e.key === 'ArrowLeft') video.currentTime = Math.max(0, video.currentTime - 10);
        if (e.key === 'ArrowRight') video.currentTime = Math.min(video.duration, video.currentTime + 10);
    });
    
    function init() {
        if (sessionStorage.getItem('admin_authenticated') !== 'true') { window.location.href = '/admin'; return; }
        initChart();
        loadDeviceInfo();
        refreshNetworkInfo();
        addLog(translations.log_ready, 'success');
        addLog(translations.log_enter_url, 'info');
    }
    
    init();
    <\/script>
</body>
</html>`;
}

const LOGIN_HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>M3U8 Pro - Login</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px; }
        .login-card { background: rgba(15,15,15,0.95); backdrop-filter: blur(20px); border-radius: 32px; padding: 48px 40px; width: 100%; max-width: 420px; border: 1px solid rgba(0,255,65,0.3); box-shadow: 0 25px 50px rgba(0,0,0,0.5); transition: all 0.3s; }
        .login-card:hover { border-color: rgba(0,255,65,0.5); transform: translateY(-5px); }
        .logo { text-align: center; margin-bottom: 35px; }
        .logo-icon { font-size: 64px; filter: drop-shadow(0 0 15px rgba(0,255,65,0.3)); animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.7; } }
        .logo-text { font-size: 28px; font-weight: 800; background: linear-gradient(135deg, #00ff41, #00cc33); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-top: 12px; letter-spacing: 2px; }
        .logo-badge { font-size: 12px; color: #00ff41; text-align: center; margin-top: 8px; opacity: 0.8; font-weight: 500; }
        .lang-selector { display: flex; justify-content: center; gap: 10px; margin-bottom: 30px; }
        .lang-btn { background: transparent; border: 1px solid #2a2a2a; color: #888; padding: 8px 20px; border-radius: 40px; font-size: 13px; cursor: pointer; transition: all 0.2s; font-weight: 500; }
        .lang-btn:hover { border-color: #00ff41; color: #00ff41; }
        .lang-btn.active { background: #00ff41; color: #000; border-color: #00ff41; }
        input { width: 100%; background: #0a0a0a; border: 1px solid #2a2a2a; color: #00ff41; padding: 16px 20px; font-family: monospace; font-size: 15px; border-radius: 18px; outline: none; transition: all 0.2s; }
        input:focus { border-color: #00ff41; box-shadow: 0 0 0 3px rgba(0,255,65,0.1); }
        button { width: 100%; background: linear-gradient(135deg, #00ff41, #00cc33); color: #000; border: none; padding: 16px; font-size: 15px; font-weight: 700; border-radius: 18px; cursor: pointer; margin-top: 28px; transition: all 0.2s; }
        button:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(0,255,65,0.3); }
        .msg { font-size: 13px; text-align: center; margin-top: 24px; min-height: 40px; font-weight: 500; }
        .error { color: #ff4444; }
        .success { color: #00ff41; }
        .driver-badge {
            text-align: center;
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid rgba(0,255,65,0.08);
            font-size: 11px;
            color: rgba(255,255,255,0.2);
        }
        .driver-badge a {
            color: rgba(0,255,65,0.5);
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s ease;
        }
        .driver-badge a:hover {
            color: #00ff41;
        }
    </style>
</head>
<body>
    <div class="login-card">
        <div class="logo">
            <div class="logo-icon">⚡</div>
            <div class="logo-text">M3U8 PRO</div>
            <div class="logo-badge">HLS Stream Player</div>
        </div>
        <div class="lang-selector">
            <button class="lang-btn" onclick="setLanguage('zh-CN')">简体中文</button>
            <button class="lang-btn" onclick="setLanguage('zh-TW')">繁體中文</button>
            <button class="lang-btn" onclick="setLanguage('en')">English</button>
        </div>
        <input type="password" id="password" placeholder="请输入密码 / Enter password" onkeydown="if(event.key==='Enter')login()" autocomplete="off">
        <button onclick="login()">🔓 验证访问 / Authenticate</button>
        <div class="msg" id="msg"></div>
        <div class="driver-badge">
            ⚡ 由 <a href="https://github.com/BlueDriftHK/CF-Worker-M3U8Player" target="_blank">CF-Worker-M3U8Player</a> · 强力驱动
        </div>
    </div>
    <script>
        var currentLang = 'zh-CN';
        function setLanguage(lang) { var url = new URL(window.location.href); url.searchParams.set('lang', lang); window.location.href = url.toString(); }
        async function login() {
            var pw = document.getElementById('password').value.trim();
            var msg = document.getElementById('msg');
            if (!pw) { msg.textContent = currentLang === 'en' ? 'Please enter password' : (currentLang === 'zh-TW' ? '請輸入密碼' : '请输入密码'); msg.className = 'msg error'; return; }
            msg.textContent = currentLang === 'en' ? 'Verifying...' : (currentLang === 'zh-TW' ? '驗證中...' : '验证中...'); msg.className = 'msg';
            try {
                var res = await fetch('/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pw }) });
                var data = await res.json();
                if (data.success) {
                    msg.textContent = currentLang === 'en' ? 'Success, redirecting...' : (currentLang === 'zh-TW' ? '驗證成功，正在進入...' : '验证成功，正在进入...');
                    msg.className = 'msg success';
                    sessionStorage.setItem('admin_authenticated', 'true');
                    sessionStorage.setItem('user_language', currentLang);
                    setTimeout(function() { window.location.href = '/admin/panel?lang=' + currentLang; }, 500);
                } else { msg.textContent = currentLang === 'en' ? 'Wrong password' : (currentLang === 'zh-TW' ? '密碼錯誤' : '密码错误'); msg.className = 'msg error'; }
            } catch(e) { msg.textContent = currentLang === 'en' ? 'Verification failed' : (currentLang === 'zh-TW' ? '驗證失敗' : '验证失败'); msg.className = 'msg error'; }
        }
        var urlParams = new URLSearchParams(window.location.search);
        var langParam = urlParams.get('lang');
        if (langParam && (langParam === 'zh-CN' || langParam === 'zh-TW' || langParam === 'en')) {
            currentLang = langParam;
            setTimeout(function() {
                var btns = document.querySelectorAll('.lang-btn');
                for (var i = 0; i < btns.length; i++) {
                    btns[i].classList.remove('active');
                    if ((btns[i].innerText === '简体中文' && currentLang === 'zh-CN') ||
                        (btns[i].innerText === '繁體中文' && currentLang === 'zh-TW') ||
                        (btns[i].innerText === 'English' && currentLang === 'en')) {
                        btns[i].classList.add('active');
                    }
                }
                var placeholder = currentLang === 'en' ? 'Enter password' : (currentLang === 'zh-TW' ? '請輸入密碼' : '请输入密码');
                document.getElementById('password').placeholder = placeholder;
            }, 100);
        }
    </script>
</body>
</html>`;

// ==================== Cloudflare Worker 主入口 ====================
export default {
    async fetch(request, env, ctx) {
        const url = new URL(request.url);
        const path = url.pathname;
        
        let lang = url.searchParams.get('lang') || 'zh-CN';
        if (lang !== 'zh-CN' && lang !== 'zh-TW' && lang !== 'en') {
            lang = 'zh-CN';
        }

        // CORS 预检
        if (request.method === 'OPTIONS') {
            return new Response(null, {
                headers: {
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
                    'Access-Control-Allow-Headers': '*',
                }
            });
        }

        // ========== 代理播放路由 ==========
        if (path.startsWith('/proxy/')) {
            const encoded = path.replace('/proxy/', '');
            let targetUrl;
            try {
                targetUrl = atob(encoded);
            } catch(e) {
                return new Response('Invalid URL encoding', { status: 400 });
            }
            
            try {
                const proxyResponse = await fetch(targetUrl, {
                    headers: {
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                        'Accept': 'application/vnd.apple.mpegurl, application/x-mpegURL, video/*, */*',
                        'Referer': new URL(targetUrl).origin,
                        'Origin': new URL(targetUrl).origin,
                    }
                });
                
                const responseHeaders = new Headers();
                responseHeaders.set('Access-Control-Allow-Origin', '*');
                responseHeaders.set('Content-Type', proxyResponse.headers.get('content-type') || 'application/vnd.apple.mpegurl');
                responseHeaders.set('Cache-Control', 'public, max-age=3600');
                
                return new Response(proxyResponse.body, {
                    status: proxyResponse.status,
                    headers: responseHeaders
                });
            } catch(e) {
                return new Response('Proxy error: ' + e.message, { status: 502 });
            }
        }

        // ========== 登录验证 API ==========
        if (path === '/admin/login' && request.method === 'POST') {
            try {
                const body = await request.json();
                const correct = (env && env.ADMIN_PASSWORD) || ADMIN_PASSWORD;
                return new Response(JSON.stringify({ success: body.password === correct }), {
                    headers: { 'Content-Type': 'application/json' }
                });
            } catch(e) {
                return new Response(JSON.stringify({ success: false }), {
                    headers: { 'Content-Type': 'application/json' }
                });
            }
        }

        // ========== Ping 测试接口 ==========
        if (path === '/admin/ping') {
            return new Response('pong', {
                headers: {
                    'Content-Type': 'text/plain',
                    'Access-Control-Allow-Origin': '*',
                    'Cache-Control': 'no-cache'
                }
            });
        }

        // ========== 管理面板页面 ==========
        if (path === '/admin/panel') {
            const html = generateAdminHTML(lang);
            return new Response(html, {
                headers: { 'Content-Type': 'text/html; charset=utf-8' }
            });
        }

        // ========== 登录页面 ==========
        if (path === '/admin' || path === '/admin/') {
            return new Response(LOGIN_HTML, {
                headers: { 'Content-Type': 'text/html; charset=utf-8' }
            });
        }

        // ========== 首页伪装 (nginx 欢迎页) ==========
        if (path === '/') {
            return new Response(NGINX_TEMPLATES.welcome, {
                headers: { 'Content-Type': 'text/html', 'Server': 'nginx/1.18.0' }
            });
        }

        // ========== 404 伪装 ==========
        return new Response(NGINX_TEMPLATES.notFound, {
            status: 404,
            headers: { 'Content-Type': 'text/html', 'Server': 'nginx/1.18.0' }
        });
    }
};
