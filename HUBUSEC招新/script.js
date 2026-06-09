// 移动端检测
function isMobileDevice() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
         (window.innerWidth <= 768 && window.innerHeight <= 1024);
}

// 检查移动端并显示提示
function checkMobileAndShowWarning() {
  if (isMobileDevice()) {
    const mobileWarning = document.getElementById('mobileWarning');
    if (mobileWarning) {
      mobileWarning.style.display = 'flex';
      // 隐藏主要内容
      const desktop = document.getElementById('desktop');
      if (desktop) {
        desktop.style.display = 'none';
      }
    }
    return true;
  }
  return false;
}

// 页面加载时检查移动端
document.addEventListener('DOMContentLoaded', function() {
  checkMobileAndShowWarning();
});

// 窗口大小改变时重新检查
window.addEventListener('resize', function() {
  checkMobileAndShowWarning();
});

// 简单状态管理
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// 元素引用
const desktop = $('#desktop');
const browserWindow = $('#browserWindow');
const pageVideo = $('#pageVideo');
const pageMalicious = $('#pageMalicious');
const addressText = $('#addressText');
const btnRefresh = $('#btnRefresh');

const mailToast = $('#mailToast');
const mailModal = $('#mailModal');
const mailClose = $('#mailClose');
const mailHeader = $('#mailHeader');
const mailBody = $('#mailBody');
const mailActions = $('#mailActions');
const toastFrom = $('#toastFrom');
const toastSubject = $('#toastSubject');
const toastPreview = $('#toastPreview');
const btnDetail = $('#btnDetail');
const btnIgnore = $('#btnIgnore');

const xssOverlay = $('#xssOverlay');
const btnBackFromXss = $('#btnBackFromXss');
const userIp = $('#userIp');

const hubusecBoot = $('#hubusecBoot');
const hubuLogo = $('#hubuLogo');
const pressProgress = $('#pressProgress');
const whiteBlocks = $('#whiteBlocks');

const finalStage = $('#finalStage');
const whiteout = $('#whiteout');
const typing = $('#typing');
const colorBurst = $('#colorBurst');
const slashLines = $('#slashLines');
const graffiti = $('#graffiti');

// 保密协议相关元素
const agreementModal = $('#agreementModal');
const agreementInput = $('#agreementInput');
const nameInput = $('#nameInput');
const inputStatus = $('#inputStatus');
const confirmBtn = $('#confirmAgreement');
const cancelBtn = $('#cancelAgreement');

// 系统转场相关元素
const systemTransition = $('#systemTransition');
const codeMatrix = $('#codeMatrix');
const codeLines = $('#codeLines');
const systemMessage = $('#systemMessage');
const asciiArt = $('#asciiArt');
const loadingBar = $('#loadingBar');
const progressFill = $('#progressFill');
const progressPercent = $('#progressPercent');
const windowsBoot = $('#windowsBoot');

const clock = $('#clock');

let state = {
  emailStep: 0, // 0: 未来信 1: 第一封(陌生)发过 2: 第二封(HUBUSEC)
  inPhish: false,
  attackStarted: false,
  canExitAttack: false,
  longPress: false,
  progress: 0,
  pressTimer: null,
  agreementSigned: false,
};

function setClock() {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  clock.textContent = `${hh}:${mm}`;
}
setClock();
setInterval(setClock, 10_000);

// 页面切换
function showPage(page) {
  pageVideo.classList.remove('is-visible');
  pageMalicious.classList.remove('is-visible');
  page.classList.add('is-visible');
}

// 初始化：展示视频平台
showPage(pageVideo);
addressText.textContent = 'https://video.example.com';

// 第一封新邮件 toast
function showFirstMailToast() {
  toastFrom.textContent = '来自：unknown@strange-mail.xyz';
  toastSubject.textContent = '安全提醒';
  toastPreview.textContent = '点击查看详情';
  mailToast.classList.remove('hidden');
  state.emailStep = 1;
}

// 第二封新邮件 toast (HUBUSEC)
function showSecondMailToast() {
  toastFrom.textContent = '来自：HUBUSEC';
  toastSubject.textContent = '接入协会内网';
  toastPreview.textContent = '我们来帮你对抗匿名黑客';
  mailToast.classList.remove('hidden');
  state.emailStep = 2;
}

// 打开邮件详情（根据 step 渲染不同内容）
function openMailDetail() {
  mailToast.classList.add('hidden');
  mailModal.classList.remove('hidden');
  if (state.emailStep === 1) {
    mailHeader.textContent = '来自：unknown@strange-mail.xyz';
    mailBody.textContent = '新生你好，匿名黑客愈发猖狂，湖大网络安全岌岌可危，我们怀疑你可能卷入了网络安全事件当中，请协助我们进行调查！';
    mailActions.innerHTML = '<button id="btnDetail" class="btn-primary">查看详细</button><button id="btnIgnore" class="btn-ghost">忽略</button>';
  } else if (state.emailStep === 2) {
    mailHeader.textContent = '来自：HUBUSEC';
    mailBody.textContent = '新生你好，我们发现你可能正在遭受匿名黑客的网络攻击，我们是来自湖北大学网络空间安全学院的安全组织：HUBUSEC（湖北大学网络空间安全协会），请你和我们一起，拯救湖北大学的网络安全！';
    mailActions.innerHTML = '<button id="btnJoin" class="btn-primary">接入协会内网</button>';
  }
}

// 事件：toast 点击打开邮件
mailToast?.addEventListener('click', openMailDetail);

// 事件：关闭弹窗
mailClose?.addEventListener('click', () => {
  mailModal.classList.add('hidden');
});

// 显示胜利对话框
function showVictoryDialog() {
  // 恢复正常背景
  document.body.style.background = '';
  document.body.style.transform = '';
  
  // 隐藏所有可能的弹窗
  const mailModal = document.getElementById('mailModal');
  const mailToast = document.querySelector('.mail-toast');
  if (mailModal) mailModal.classList.add('hidden');
  if (mailToast) mailToast.classList.add('hidden');
  
  // 直接显示胜利弹窗，不重新加载页面
    // 创建胜利弹窗
    const victoryDialog = document.createElement('div');
    victoryDialog.id = 'victoryDialog';
    victoryDialog.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 10000;
      font-family: 'Microsoft YaHei', sans-serif;
    `;
    
    const dialogContent = document.createElement('div');
    dialogContent.style.cssText = `
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 40px;
      border-radius: 20px;
      max-width: 600px;
      text-align: center;
      color: white;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
      animation: victorySlideIn 0.8s ease-out;
    `;
    
    dialogContent.innerHTML = `
      <h1 style="font-size: 32px; margin-bottom: 20px; color: #FFD700;">🎉 胜利！🎉</h1>
      <p style="font-size: 18px; line-height: 1.6; margin-bottom: 15px;">太好了！黑客的系统被完全破坏！我们取得了胜利！</p>
      <p style="font-size: 16px; line-height: 1.6; margin-bottom: 15px;">你顺利完成了本次行动的所有挑战，成功解决了湖大的网络危机！</p>
      <p style="font-size: 16px; line-height: 1.6; margin-bottom: 15px;">本次行动中，我们通过破解密码，从黑客的钓鱼链接入手成功反击，但是网络空间中还存在着无数无数的漏洞，有无数无数的危机还在潜伏或者肆虐！</p>
      <p style="font-size: 16px; line-height: 1.6; margin-bottom: 15px;">你作为计算机界冉冉升起的新星，请一定和我们一起守护网络安全！</p>
      <p style="font-size: 18px; line-height: 1.6; margin-bottom: 30px; color: #FFD700;">湖北大学网络空间安全协会（HUBUSEC）正式向你发出邀请！请你和我们一起，守护网络世界的安全！</p>
      <button id="invitationBtn" style="
        background: linear-gradient(45deg, #FF6B6B, #4ECDC4);
        color: white;
        border: none;
        padding: 15px 30px;
        font-size: 20px;
        border-radius: 10px;
        cursor: pointer;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
        font-weight: bold;
      ">【邀请函】</button>
    `;
    
    victoryDialog.appendChild(dialogContent);
    document.body.appendChild(victoryDialog);
    
    // 添加动画CSS
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
      @keyframes victorySlideIn {
        from {
          transform: translateY(-100px);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }
      #invitationBtn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
      }
    `;
    document.head.appendChild(animationStyle);
    
    // 邀请函按钮点击事件
    document.getElementById('invitationBtn').addEventListener('click', () => {
      // 创建过渡动画容器
      const transitionOverlay = document.createElement('div');
      transitionOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: linear-gradient(135deg, #f5f5f7 0%, #ececef 100%);
        z-index: 25000;
        opacity: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      `;
      
      // 添加加载动画
      transitionOverlay.innerHTML = `
        <div style="
          width: 60px;
          height: 60px;
          border: 3px solid #e0e0e0;
          border-top: 3px solid #007aff;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: 20px;
        "></div>
        <div style="
          color: #666;
          font-size: 16px;
          font-weight: 500;
          text-align: center;
        ">正在进入邀请函...</div>
      `;
      
      document.body.appendChild(transitionOverlay);
      
      // 添加旋转动画CSS
      const spinStyle = document.createElement('style');
      spinStyle.textContent = `
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `;
      document.head.appendChild(spinStyle);
      
      // 淡入过渡效果
      transitionOverlay.style.transition = 'opacity 0.5s ease-out';
      setTimeout(() => {
        transitionOverlay.style.opacity = '1';
      }, 50);
      
      // 延迟跳转，确保动画流畅
      setTimeout(() => {
        // 跳转到邀请函页面
        window.location.href = '邀请函/invitation.html';
      }, 1500);
    });
}

// 启动破坏序列
function startDestructionSequence(output) {
  const resultLine = document.createElement('div');
  resultLine.className = 'terminal-line';
  resultLine.textContent = '警告：正在执行系统破坏操作...';
  output.appendChild(resultLine);
  
  // 创建破坏效果容器
  const destructionContainer = document.createElement('div');
  destructionContainer.id = 'destructionContainer';
  destructionContainer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    pointer-events: none;
    z-index: 9999;
  `;
  document.body.appendChild(destructionContainer);
  
  // 创建进度条
  const progressContainer = document.createElement('div');
  progressContainer.style.cssText = `
    position: fixed;
    bottom: 50px;
    left: 50%;
    transform: translateX(-50%);
    width: 400px;
    height: 30px;
    background: #333;
    border: 2px solid #ff0000;
    border-radius: 5px;
    z-index: 10000;
  `;
  
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    width: 0%;
    height: 100%;
    background: linear-gradient(90deg, #ff0000, #ff6600);
    border-radius: 3px;
    transition: width 0.1s;
  `;
  
  const progressText = document.createElement('div');
  progressText.style.cssText = `
    position: absolute;
    top: -25px;
    left: 50%;
    transform: translateX(-50%);
    color: #ff0000;
    font-weight: bold;
    font-size: 14px;
  `;
  progressText.textContent = '系统破坏进度: 0%';
  
  progressContainer.appendChild(progressBar);
  progressContainer.appendChild(progressText);
  document.body.appendChild(progressContainer);
  
  let progress = 0;
  let shakeIntensity = 1;
  
  // 震动和白色方块效果
  const destructionInterval = setInterval(() => {
    // 屏幕震动
    const shakeX = (Math.random() - 0.5) * shakeIntensity * 10;
    const shakeY = (Math.random() - 0.5) * shakeIntensity * 10;
    document.body.style.transform = `translate(${shakeX}px, ${shakeY}px)`;
    
    // 创建白色方块
    for (let i = 0; i < Math.floor(shakeIntensity * 3); i++) {
      const block = document.createElement('div');
      const size = Math.random() * 50 + 10;
      block.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: white;
        left: ${Math.random() * 100}vw;
        top: ${Math.random() * 100}vh;
        opacity: ${Math.random() * 0.8 + 0.2};
        animation: flicker 0.1s infinite;
      `;
      destructionContainer.appendChild(block);
      
      // 移除方块
      setTimeout(() => {
        if (block.parentNode) {
          block.parentNode.removeChild(block);
        }
      }, 200);
    }
    
    // 更新进度
    progress += Math.random() * 2;
    if (progress > 100) progress = 100;
    
    progressBar.style.width = progress + '%';
    progressText.textContent = `系统破坏进度: ${Math.floor(progress)}%`;
    
    // 增加震动强度
    shakeIntensity = 1 + (progress / 100) * 4;
    
    // 完成破坏
    if (progress >= 100) {
      clearInterval(destructionInterval);
      
      setTimeout(() => {
        // 模拟电脑重启
        document.body.style.background = 'black';
        document.body.innerHTML = '<div style="color: white; text-align: center; padding-top: 45vh; font-size: 24px;">系统正在重启...</div>';
        
        setTimeout(() => {
          showVictoryDialog();
        }, 3000);
      }, 1000);
    }
  }, 50);
  
  // 添加闪烁动画CSS
  const style = document.createElement('style');
  style.textContent = `
    @keyframes flicker {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }
  `;
  document.head.appendChild(style);
}

// 浏览器页面切换函数
function showBrowserPage(pageId) {
  // 隐藏所有页面
  const allPages = document.querySelectorAll('.browser-content .page');
  allPages.forEach(page => {
    page.classList.remove('is-visible');
  });
  
  // 显示指定页面
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('is-visible');
  }
}

// 代理按钮事件（因为 actions 会被重新渲染）
mailActions?.addEventListener('click', (e) => {
  const target = e.target;
  if (!(target instanceof HTMLElement)) return;
  if (target.id === 'btnIgnore') {
    mailModal.classList.add('hidden');
    // 忽略 -> 直接触发HUBUSEC邮件
    setTimeout(showSecondMailToast, 600);
  }
  if (target.id === 'btnDetail') {
    mailModal.classList.add('hidden');
    // 进入“恶意网站”
    goToMaliciousSite();
  }
  if (target.id === 'btnJoin') {
    mailModal.classList.add('hidden');
    // 清理攻击状态（只有点击HUBUSEC邮件后才清理）
    if (state.canExitAttack) {
      cleanupAttackState();
    }
    // 进入 HUBUSEC 启动/长按层
    bootToHubusec();
  }
});

// 初始化桌面文件编辑器
initDesktopFileEditor();

// 反攻序列函数
function startCounterAttackSequence() {
  // 直接打开cmd窗口，不显示箭头提示
  openCmdWindow();
}

// 显示Windows开始菜单箭头提示
function showStartMenuArrow() {
  const arrow = document.createElement('div');
  arrow.id = 'startMenuArrow';
  arrow.innerHTML = '👆';
  arrow.style.cssText = `
    position: fixed;
    bottom: 60px;
    left: 20px;
    font-size: 32px;
    color: #ff0000;
    animation: bounce 1s infinite;
    z-index: 1000;
    pointer-events: none;
  `;
  document.body.appendChild(arrow);
  
  // 3秒后移除箭头
  setTimeout(() => {
    if (arrow.parentNode) {
      arrow.remove();
    }
  }, 3000);
}

// 打开CMD窗口
function openCmdWindow() {
  // 移除开始菜单箭头
  const arrow = document.getElementById('startMenuArrow');
  if (arrow) arrow.remove();
  
  // 创建CMD窗口
  const cmdWindow = document.createElement('div');
  cmdWindow.id = 'cmdWindow';
  cmdWindow.className = 'cmd-window';
  cmdWindow.innerHTML = `
    <div class="cmd-titlebar">
      <div class="cmd-title">
        <div class="cmd-icon"></div>
        <span>命令提示符</span>
      </div>
      <div class="cmd-controls">
        <button class="cmd-control-btn minimize" title="最小化">−</button>
        <button class="cmd-control-btn maximize" title="最大化">□</button>
        <button class="cmd-control-btn close" title="关闭">×</button>
      </div>
    </div>
    <div class="cmd-content" id="cmdContent">
      <div class="cmd-output" id="cmdOutput">Microsoft Windows [版本 10.0.19041.508]\n(c) Microsoft Corporation. 保留所有权利。\n\nC:\\Users\\Student></div>
      <div class="cmd-input-line">
        <span class="cmd-prompt">C:\\Users\\Student></span>
        <input type="text" class="cmd-input" id="cmdInput" autocomplete="off" spellcheck="false">
        <span class="cmd-cursor"></span>
      </div>
    </div>
  `;
  
  document.body.appendChild(cmdWindow);
  
  // 使窗口可拖拽
  makeDraggable(cmdWindow);
  
  // 聚焦到输入框
  const cmdInput = cmdWindow.querySelector('#cmdInput');
  cmdInput.focus();
  
  // 添加窗口控制事件
  cmdWindow.querySelector('.close').addEventListener('click', () => {
    cmdWindow.remove();
  });
  
  cmdWindow.querySelector('.minimize').addEventListener('click', () => {
    cmdWindow.style.display = 'none';
  });
  
  cmdWindow.querySelector('.maximize').addEventListener('click', () => {
    if (cmdWindow.classList.contains('maximized')) {
      cmdWindow.classList.remove('maximized');
      cmdWindow.style.top = '10%';
      cmdWindow.style.left = '10%';
      cmdWindow.style.width = '80%';
      cmdWindow.style.height = '70%';
    } else {
      cmdWindow.classList.add('maximized');
      cmdWindow.style.top = '0';
      cmdWindow.style.left = '0';
      cmdWindow.style.width = '100%';
      cmdWindow.style.height = '100%';
    }
  });
  
  // 添加命令输入处理
  cmdInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = cmdInput.value.trim();
      processCommand(command);
      cmdInput.value = '';
    }
  });
  
  // 点击内容区域时聚焦输入框
  cmdWindow.querySelector('.cmd-content').addEventListener('click', () => {
    cmdInput.focus();
  });
  
  // 显示Sorin提示
  setTimeout(() => {
    if (window.hubusecScanMode) {
      createSorinDialog('请输入HUBUSEC -u 10.0.0.50探测内网', [
        { text: '好的', action: 'close' }
      ]);
    } else {
      createSorinDialog('输入HUBUSEC --help获取提示', [
        { text: '好的', action: 'close' }
      ]);
    }
  }, 1000);
}

// 使窗口可拖拽
function makeDraggable(element) {
  const titlebar = element.querySelector('.cmd-titlebar');
  let isDragging = false;
  let currentX;
  let currentY;
  let initialX;
  let initialY;
  let xOffset = 0;
  let yOffset = 0;

  titlebar.addEventListener('mousedown', dragStart);
  document.addEventListener('mousemove', dragMove);
  document.addEventListener('mouseup', dragEnd);

  function dragStart(e) {
    initialX = e.clientX - xOffset;
    initialY = e.clientY - yOffset;

    if (e.target === titlebar || titlebar.contains(e.target)) {
      isDragging = true;
    }
  }

  function dragMove(e) {
    if (isDragging) {
      e.preventDefault();
      currentX = e.clientX - initialX;
      currentY = e.clientY - initialY;

      xOffset = currentX;
      yOffset = currentY;

      element.style.transform = `translate(${currentX}px, ${currentY}px)`;
    }
  }

  function dragEnd() {
    initialX = currentX;
    initialY = currentY;
    isDragging = false;
  }
}

// 处理命令输入
function processCommand(command) {
  const cmdOutput = document.getElementById('cmdOutput');
  
  // 添加用户输入的命令到输出
  const currentOutput = cmdOutput.textContent;
  cmdOutput.textContent = currentOutput + command + '\n';
  
  // 处理不同的命令
  if (command.toLowerCase() === 'hubusec --help' || command.toLowerCase() === 'hubusec -h') {
    showHubusecHelp();
  } else if (command.toLowerCase().startsWith('hubusec -u ') || command.toLowerCase().startsWith('hubusec -U ')) {
    const target = command.substring(11).trim();
    if (target === 'http://hubu-portal-login.security-check.net/login') {
      startUrlScan(target);
      hubusecErrorCount = 0; // 重置错误计数
    } else if (window.hubusecScanMode && target === '10.0.0.50') {
      startIPScan(target);
      hubusecErrorCount = 0; // 重置错误计数
    } else if (window.hubusecScanMode) {
      addCmdOutput('错误：无效的IP地址，请输入正确的内网IP：10.0.0.50');
      hubusecErrorCount++;
      checkHubusecErrorCount();
    } else {
      addCmdOutput('错误：无效的URL或不支持的目标');
      hubusecErrorCount++;
      checkHubusecErrorCount();
    }
  } else if (command.toLowerCase().startsWith('hubusec')) {
    if (window.hubusecScanMode) {
      addCmdOutput('请输入HUBUSEC -u 10.0.0.50探测内网');
    } else {
      addCmdOutput('输入HUBUSEC --help获取提示');
    }
    hubusecErrorCount++;
    checkHubusecErrorCount();
  } else if (command === '') {
    // 空命令，不做任何处理
  } else {
    addCmdOutput(`'${command}' 不是内部或外部命令，也不是可运行的程序或批处理文件。`);
    // 如果用户输入了其他命令但之前有HUBUSEC相关错误，也增加计数
    if (hubusecErrorCount > 0) {
      hubusecErrorCount++;
      checkHubusecErrorCount();
    }
  }
}

// 显示HUBUSEC帮助信息
// 错误计数器
let hubusecErrorCount = 0;

// 检查HUBUSEC错误计数
function checkHubusecErrorCount() {
  if (hubusecErrorCount >= 3) {
    setTimeout(() => {
      createSorinDialog('在cmd输入HUBUSEC -u http://hubu-portal-login.security-check.net/login试试看', [
        { text: '明白了', action: 'close' }
      ]);
    }, 500);
    hubusecErrorCount = 0; // 重置计数
  }
}

function showHubusecHelp() {
  addCmdOutput('');
  addCmdOutput('HUBUSEC 网络安全工具 v1.0');
  addCmdOutput('');
  addCmdOutput('用法:');
  addCmdOutput('  HUBUSEC -u url    扫描指定URL的安全漏洞');
  addCmdOutput('');
  addCmdOutput('选项:');
  addCmdOutput('  -u, --url         指定要扫描的目标URL');
  addCmdOutput('  -h, --help        显示此帮助信息');
  addCmdOutput('');
  
  // 重置错误计数
  hubusecErrorCount = 0;
  
  // 立即显示Sorin提示
  setTimeout(() => {
    createSorinDialog('看来我们需要有一个url接口来作为我们反攻的入口，想起之前你点击的恶意网站了吗，我们用它的网址作为url试试看<br><br>网站链接如下：http://hubu-portal-login.security-check.net/login', [
      { text: '明白了', action: 'close' }
    ]);
  }, 1000);
}

// 开始URL扫描
function startUrlScan(url) {
  addCmdOutput('');
  addCmdOutput('正在初始化HUBUSEC扫描引擎...');
  
  setTimeout(() => {
    // 显示HUBUSEC艺术字
    showHubusecAsciiArt();
    
    setTimeout(() => {
      addCmdOutput('');
      addCmdOutput(`正在扫描目标: ${url}`);
      addCmdOutput('正在检测端口开放状态...');
      
      setTimeout(() => {
        addCmdOutput('端口扫描完成: 80, 443 开放');
        addCmdOutput('正在进行目录枚举...');
        
        setTimeout(() => {
          addCmdOutput('发现目录: /login, /admin, /editor');
          addCmdOutput('正在检测常见漏洞...');
          
          setTimeout(() => {
            addCmdOutput('正在测试文件上传功能...');
            
            setTimeout(() => {
              addCmdOutput('');
              addCmdOutput('扫描完成！');
              addCmdOutput('');
              addCmdOutput('发现漏洞:');
              addCmdOutput(`http://hubu-portal-login.security-check.net/editor 页面存在文件上传漏洞`);
              addCmdOutput('');
              
              // 显示Sorin询问选项
              setTimeout(() => {
                createSorinDialog('扫描到文件上传漏洞，我们访问试试看。', [
                  { text: '打开网页', action: 'openEditor' },
                  { text: '明白了', action: 'close' }
                ]);
              }, 1000);
            }, 1500);
          }, 1000);
        }, 1000);
      }, 1000);
    }, 2000);
  }, 1000);
}

// 开始IP扫描
function startIPScan(ip) {
  // 显示HUBUSEC艺术字
  showHubusecAsciiArt();
  
  setTimeout(() => {
    addCmdOutput(`正在扫描目标IP: ${ip}`);
    addCmdOutput('');
    
    setTimeout(() => {
      addCmdOutput('检测IP存活状态...');
      
      setTimeout(() => {
        addCmdOutput(`${ip} 存活 ✓`);
        addCmdOutput('');
        addCmdOutput('开始SSH服务爆破...');
        
        setTimeout(() => {
          addCmdOutput('正在尝试常用用户名和密码组合...');
          addCmdOutput('admin:admin - 失败');
          addCmdOutput('root:root - 失败');
          addCmdOutput('admin:123456 - 失败');
          
          setTimeout(() => {
            addCmdOutput('root:toor - 成功! ✓');
            addCmdOutput('');
            addCmdOutput('SSH爆破完成，密码是: toor');
            addCmdOutput('正在尝试SSH连接...');
            
            setTimeout(() => {
              addCmdOutput('SSH连接成功!');
              addCmdOutput('');
              
              // 显示Sorin祝贺并打开黑客内网终端
              setTimeout(() => {
                createSorinDialog('太好了！我们成功攻击到黑客的内网了！接下来我们来摧毁黑客的一切吧！输入 rm -rf / 来彻底摧毁他们的系统！', [
                  { text: '进入黑客系统', action: 'enterHackerSystem' },
                  { text: '了解了', action: 'close' }
                ]);
              }, 1000);
            }, 2000);
          }, 2000);
        }, 1500);
      }, 1500);
    }, 1000);
  }, 1000);
}

// 显示HUBUSEC ASCII艺术字
function showHubusecAsciiArt() {
  const asciiArt = [
    '██╗  ██╗██╗   ██╗██████╗ ██╗   ██╗███████╗███████╗ ██████╗',
    '██║  ██║██║   ██║██╔══██╗██║   ██║██╔════╝██╔════╝██╔════╝',
    '███████║██║   ██║██████╔╝██║   ██║███████╗█████╗  ██║     ',
    '██╔══██║██║   ██║██╔══██╗██║   ██║╚════██║██╔══╝  ██║     ',
    '██║  ██║╚██████╔╝██████╔╝╚██████╔╝███████║███████╗╚██████╗',
    '╚═╝  ╚═╝ ╚═════╝ ╚═════╝  ╚═════╝ ╚══════╝╚══════╝ ╚═════╝'
  ];
  
  addCmdOutput('');
  asciiArt.forEach(line => {
    addCmdOutput(line);
  });
  addCmdOutput('');
}

// 添加命令输出
function addCmdOutput(text) {
  const cmdOutput = document.getElementById('cmdOutput');
  const cmdContent = document.getElementById('cmdContent');
  
  // 检测文本中是否包含URL链接
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  
  if (urlRegex.test(text)) {
    // 将URL转换为可点击的链接
    const processedText = text.replace(urlRegex, (url) => {
      return `<a href="#" class="cmd-link" data-url="${url}">${url}</a>`;
    });
    
    // 创建新的div元素来包含HTML内容
    const newLine = document.createElement('div');
    newLine.innerHTML = processedText;
    cmdOutput.appendChild(newLine);
    
    // 为新添加的链接添加点击事件
    const links = newLine.querySelectorAll('.cmd-link');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const url = link.getAttribute('data-url');
        // 如果是editor页面，在桌面浏览器窗口中打开文件编辑器
        if (url.includes('/editor')) {
          // 显示浏览器窗口
          document.getElementById('browserWindow').style.display = 'block';
          // 切换到文件编辑器页面
          showBrowserPage('pageFileEditor');
          // 更新地址栏
          document.getElementById('addressText').textContent = url;
        } else {
          // 其他链接在新窗口中打开
          window.open(url, '_blank');
        }
      });
    });
  } else {
    // 添加纯文本
    const textNode = document.createTextNode(text + '\n');
    cmdOutput.appendChild(textNode);
  }
  
  // 滚动到底部
  cmdContent.scrollTop = cmdContent.scrollHeight;
}

// 在createSorinDialog函数中添加新的动作处理
// 需要修改现有的按钮动作处理部分

// 恶意网站页面逻辑
function goToMaliciousSite() {
  showPage(pageMalicious);
  addressText.textContent = 'http://hubu-portal-login.security-check.net/login';
  $('.lock-indicator')?.classList.remove('lock-safe');
  $('.lock-indicator')?.classList.add('lock-unsafe');
  $('.lock-indicator').textContent = '🔴';
  state.inPhish = true;
  
  // 监听输入框，用户输入时触发攻击
  const usernameInput = $('#pageMalicious input[type="text"]');
  const passwordInput = $('#pageMalicious input[type="password"]');
  
  const triggerAttack = () => {
    if (!state.inPhish) return;
    setTimeout(() => {
      startMaliciousAttack();
    }, 800 + Math.random() * 1200);
  };
  
  usernameInput?.addEventListener('input', triggerAttack, { once: true });
  passwordInput?.addEventListener('input', triggerAttack, { once: true });
  
  // 备用：如果用户不输入，5秒后自动触发
  setTimeout(() => {
    if (state.inPhish && !state.attackStarted) {
      startMaliciousAttack();
    }
  }, 5000);
}

// 恶意攻击序列：多重弹窗 + 系统警告 + 最终XSS
function startMaliciousAttack() {
  if (state.attackStarted) return;
  state.attackStarted = true;
  
  // 1. 页面开始闪烁/卡顿
  pageMalicious.classList.add('page-glitch');
  
  // 2. 第一波恶意弹窗
  setTimeout(() => createMaliciousPopup('警告：检测到恶意脚本正在运行！', 'danger'), 300);
  setTimeout(() => createMaliciousPopup('系统即将崩溃，正在尝试修复...', 'warning'), 800);
  setTimeout(() => createMaliciousPopup('您的计算机可能已被感染', 'error'), 1400);
  
  // 2.5. 添加病毒错误弹窗
  setTimeout(() => createVirusErrorPopup(), 1800);
  setTimeout(() => createVirusErrorPopup(), 2500);
  setTimeout(() => createVirusErrorPopup(), 3200);
  
  // 3. 浏览器"卡死"效果
  setTimeout(() => {
    browserWindow.classList.add('browser-freeze');
    createSystemAlert();
  }, 2200);
  
  // 4. 最终XSS覆盖
  setTimeout(() => {
    xssOverlay.classList.remove('hidden');
    fetchUserIp();
    // 5秒后自动触发HUBUSEC邮件（电脑"彻底崩溃"）
    setTimeout(() => {
      autoTriggerHubusecMail();
    }, 5000);
  }, 3800);
}

function createMaliciousPopup(text, type) {
  const popup = document.createElement('div');
  popup.className = `malicious-popup ${type}`;
  popup.innerHTML = `
    <div class="popup-header">
      <span class="popup-icon">${type === 'danger' ? '⚠️' : type === 'warning' ? '⚡' : '💀'}</span>
      <span class="popup-title">${type === 'danger' ? '安全警告' : type === 'warning' ? '系统通知' : '严重错误'}</span>
      <button class="popup-close">×</button>
    </div>
    <div class="popup-body">${text}</div>
  `;
  
  // 随机位置
  popup.style.left = `${Math.random() * 60 + 10}%`;
  popup.style.top = `${Math.random() * 40 + 20}%`;
  
  desktop.appendChild(popup);
  
  // 关闭按钮（但点击会产生更多弹窗）
  popup.querySelector('.popup-close').addEventListener('click', () => {
    popup.remove();
    // 恶意：关闭一个弹出两个
    if (Math.random() > 0.3) {
      setTimeout(() => createMaliciousPopup('系统文件已损坏', 'error'), 200);
      setTimeout(() => createMaliciousPopup('正在上传您的数据...', 'danger'), 600);
    }
  });
  
  // 自动移除
  setTimeout(() => popup.remove(), 8000);
}

function createSystemAlert() {
  const alert = document.createElement('div');
  alert.className = 'system-alert';
  alert.innerHTML = `
    <div class="alert-icon">🚨</div>
    <div class="alert-text">
      <div class="alert-title">Windows 安全中心</div>
      <div class="alert-msg">检测到恶意软件正在尝试访问您的个人信息</div>
      <div class="alert-detail">威胁级别：严重 | 建议立即断网</div>
    </div>
  `;
  
  desktop.appendChild(alert);
  setTimeout(() => alert.remove(), 6000);
}

async function fetchUserIp() {
  try {
    // 仅用于演示：从公开服务获取。若失败则用占位。
    const r = await fetch('https://api.ipify.org?format=json');
    const data = await r.json();
    userIp.textContent = data.ip || '192.168.1.100';
  } catch (e) {
    userIp.textContent = '192.168.1.100';
  }
}

// 自动触发HUBUSEC邮件（恶意攻击后或用户点击忽略）
// 清理攻击状态的函数
function cleanupAttackState() {
  xssOverlay.classList.add('hidden');
  pageMalicious.classList.remove('page-glitch');
  browserWindow.classList.remove('browser-freeze');
  document.querySelectorAll('.malicious-popup, .system-alert').forEach(el => el.remove());
  // 回到视频页
  showPage(pageVideo);
  addressText.textContent = 'https://video.example.com';
  $('.lock-indicator')?.classList.add('lock-safe');
  $('.lock-indicator')?.classList.remove('lock-unsafe');
  $('.lock-indicator').textContent = '🟢';
  state.inPhish = false;
  state.attackStarted = false;
  state.canExitAttack = false;
}

function autoTriggerHubusecMail() {
  // 先触发第二封邮件，但保持攻击状态直到邮件被处理
  setTimeout(() => {
    showSecondMailToast();
    // 只有当用户点击HUBUSEC邮件后才清理攻击状态
    state.canExitAttack = true;
  }, 1200);
}

btnRefresh?.addEventListener('click', () => {
  // 刷新当前“页面”
  if (state.inPhish) {
    goToMaliciousSite();
  } else {
    showPage(pageVideo);
    addressText.textContent = 'https://video.example.com';
  }
});

// HUBUSEC 启动层
function bootToHubusec() {
  // 屏幕闪烁/关机 -> 显示 HUBUSEC 层
  desktop.classList.add('flicker');
  setTimeout(() => {
    desktop.classList.remove('flicker');
    hubusecBoot.classList.remove('hidden');
  }, 900);
}

// 长按逻辑：按下时增长进度，生成白块，抬起时回退
let growInterval;
function onPressStart() {
  if (state.longPress) return;
  state.longPress = true;
  hubusecBoot.classList.remove('shake-small', 'shake-medium', 'shake-large');
  hubusecBoot.classList.add('shake-small');
  growInterval = setInterval(() => {
    state.progress = Math.min(100, state.progress + 1.6);
    pressProgress.style.width = `${state.progress}%`;
    spawnWhiteBlocks(Math.ceil(state.progress / 10));
    if (state.progress > 35) hubusecBoot.classList.replace('shake-small', 'shake-medium');
    if (state.progress > 72) hubusecBoot.classList.replace('shake-medium', 'shake-large');
    if (state.progress >= 100) {
      clearInterval(growInterval);
      setTimeout(runFinalSequence, 180);
    }
  }, 30);
}

function onPressEnd() {
  if (!state.longPress || state.progress >= 100) return;
  state.longPress = false;
  hubusecBoot.classList.remove('shake-small', 'shake-medium', 'shake-large');
  // 回退
  const t = setInterval(() => {
    state.progress = Math.max(0, state.progress - 2.4);
    pressProgress.style.width = `${state.progress}%`;
    fadeWhiteBlocks();
    if (state.progress <= 0) clearInterval(t);
  }, 24);
}

hubuLogo?.addEventListener('mousedown', onPressStart);
document.addEventListener('mouseup', onPressEnd);
hubuLogo?.addEventListener('touchstart', (e) => { e.preventDefault(); onPressStart(); }, { passive: false });
document.addEventListener('touchend', onPressEnd);

function spawnWhiteBlocks(count) {
  for (let i = 0; i < count; i++) {
    const b = document.createElement('div');
    b.className = 'white-block';
    const size = Math.random() * 24 + 6;
    b.style.width = `${size}px`;
    b.style.height = `${size}px`;
    b.style.left = `${Math.random() * 100}%`;
    b.style.top = `${Math.random() * 100}%`;
    b.style.opacity = String(0.03 + Math.random() * 0.08);
    whiteBlocks.appendChild(b);
    // 渐隐
    setTimeout(() => { b.style.transition = 'opacity .8s ease'; b.style.opacity = '0'; }, 400 + Math.random()*600);
    setTimeout(() => { b.remove(); }, 1600);
  }
}

function fadeWhiteBlocks() {
  $$('.white-block').forEach((b) => { b.style.opacity = '0'; });
}

// 最终序列：白场 -> 打字 HUBUSEC -> 色块爆发 -> 叛逆主页
function runFinalSequence() {
  hubusecBoot.classList.add('hidden');
  finalStage.classList.remove('hidden');
  // 白场拉满
  requestAnimationFrame(() => { whiteout.style.opacity = '1'; });
  // 打字
  typeHubusecText('HUBUSEC', () => {
    // 两侧色块爆发
    burstColors();
    // 色块覆盖后隐藏白场，显示涂鸦主页
    setTimeout(() => {
      // 隐藏白场，让色块背景显示出来
      whiteout.style.opacity = '0';
      
      // 显示折线组并播放动画
      setTimeout(() => {
        slashLines.classList.remove('hidden');
        // 依次触发各条折线的动画
        const lines = slashLines.querySelectorAll('.slash-line');
        lines.forEach((line, index) => {
          line.classList.add(`animate-${index + 1}`);
        });
      }, 200);
      
      // 折线完成后显示HUBUSEC
      setTimeout(() => {
        $('#graffiti').classList.remove('hidden');
        // 所有字母动画完成后显示开始任务按钮
        setTimeout(() => {
          const btn = document.getElementById('startMissionBtn');
          if (btn) {
            btn.classList.remove('hidden');
            btn.style.display = 'block'; // 强制显示
            // 开始任务按钮已显示
      } else {
        // 找不到开始任务按钮
          }
        }, 2000); // 稍微延长等待时间
      }, 1200); // 等待所有折线动画完成
    }, 600); // 等待色块动画完成
  });
}

function typeHubusecText(text, done) {
  const container = typing;
  container.innerHTML = '';
  const caret = document.createElement('span');
  caret.className = 'typing-caret';
  container.appendChild(caret);
  let i = 0;
  const t = setInterval(() => {
    container.insertBefore(document.createTextNode(text[i]), caret);
    i++;
    if (i >= text.length) {
      clearInterval(t);
      done && done();
    }
  }, 120);
}

function burstColors() {
  // 斜向分割：左上 + 右下各覆盖一半
  const leftTriangle = document.createElement('div');
  leftTriangle.className = 'diagonal-burst left-triangle';
  leftTriangle.style.background = 'linear-gradient(135deg, #000000, #ff0000, #000000)';
  
  const rightTriangle = document.createElement('div');
  rightTriangle.className = 'diagonal-burst right-triangle';
  rightTriangle.style.background = 'linear-gradient(315deg, #ffffff, #cccccc, #666666)';
  
  colorBurst.appendChild(leftTriangle);
  colorBurst.appendChild(rightTriangle);
  
  // 斜向覆盖动画
  setTimeout(() => {
    leftTriangle.style.transform = 'translateX(0) translateY(0)';
    rightTriangle.style.transform = 'translateX(0) translateY(0)';
  }, 10);
}

// 开始任务按钮点击事件
document.addEventListener('click', (e) => {
  if (e.target.id === 'startMissionBtn') {
    showAgreementModal();
  }
});

// 保密协议相关逻辑
function showAgreementModal() {
  agreementModal.classList.remove('hidden');
  agreementInput.value = '';
  nameInput.value = '';
  inputStatus.textContent = '';
  inputStatus.className = 'input-status';
  confirmBtn.disabled = true;
}

// 输入验证
function validateAgreementInput() {
  const expectedText = '我同意协议并按照要求保密';
  const userInput = agreementInput.value.trim();
  const nameValue = nameInput.value.trim();
  
  if (userInput === expectedText && nameValue.length > 0) {
    inputStatus.textContent = '✓ 输入正确';
    inputStatus.className = 'input-status success';
    confirmBtn.disabled = false;
  } else if (userInput.length > 0 && userInput !== expectedText) {
    inputStatus.textContent = '✗ 请准确键入：我同意协议并按照要求保密';
    inputStatus.className = 'input-status error';
    confirmBtn.disabled = true;
  } else {
    inputStatus.textContent = '';
    inputStatus.className = 'input-status';
    confirmBtn.disabled = true;
  }
}

// 绑定输入事件
agreementInput?.addEventListener('input', validateAgreementInput);
nameInput?.addEventListener('input', validateAgreementInput);

// 确认协议
confirmBtn?.addEventListener('click', () => {
  if (!confirmBtn.disabled) {
    state.agreementSigned = true;
    hideAgreementAndTransition();
  }
});

// 取消协议
cancelBtn?.addEventListener('click', () => {
  agreementModal.classList.add('hidden');
});

// 隐藏协议弹窗并执行转场动画
function hideAgreementAndTransition() {
  // 先隐藏弹窗
  agreementModal.classList.add('hidden');
  
  // 开始新的转场序列
  startSystemTransition();
}

// 开始系统转场序列
function startSystemTransition() {
  // 开始系统转场
  
  // 先隐藏finalStage
  finalStage.classList.add('hidden');
  
  setTimeout(() => {
    // 闪烁结束，显示转场界面
    
    // 显示转场界面
    systemTransition.classList.remove('hidden');
    systemTransition.style.display = 'block';
    
    // 2. 开始代码滚动
    startCodeMatrix();
  }, 1000);
}

// 生成代码滚动效果
function startCodeMatrix() {
  
  codeMatrix.classList.remove('hidden');
  
  // 强制设置样式
  codeMatrix.style.display = 'flex';
  codeMatrix.style.zIndex = '160';
  
  // 确保codeLines可见
  codeLines.style.display = 'block';
  codeLines.style.zIndex = '165';
  
  // 生成随机代码行
  const codeTexts = [
    'Scanning network interfaces...',
    'eth0: Link encap:Ethernet  HWaddr 00:1B:44:11:3A:B7',
    'inet addr:192.168.1.100  Bcast:192.168.1.255  Mask:255.255.255.0',
    'UP BROADCAST RUNNING MULTICAST  MTU:1500  Metric:1',
    'RX packets:1234567 errors:0 dropped:0 overruns:0 frame:0',
    'TX packets:987654 errors:0 dropped:0 overruns:0 carrier:0',
    'Initiating stealth mode...',
    'Bypassing firewall restrictions...',
    'Establishing secure tunnel...',
    'SSL handshake complete',
    'Authentication: ████████████████ SUCCESS',
    'Access granted to HUBUSEC internal network',
    'Downloading security protocols...',
    'Injecting backdoor detection tools...',
    'Running vulnerability scans...',
    'CVE-2023-1234: DETECTED',
    'CVE-2023-5678: PATCHED',
    'Network topology mapping... 78% complete',
    'Intrusion detection system: BYPASSED',
    'Root access acquired',
    'Privilege escalation: SUCCESS',
    'System files accessed',
    'Memory dump initiated...',
    'Registry keys modified',
    'Boot sector analysis... COMPLETE',
    'Kernel module injection: SUCCESS',
    'Network packet analysis...',
    'DNS spoofing detected and countered',
    'Proxy chains established',
    'VPN tunnel encrypted',
    'Connection secured',
    'Establishing connection to HUBUSEC servers...',
    'Server response: 200 OK',
    'Downloading security protocols...',
    'Protocol verification: SUCCESS',
    'Network encryption: AES-256-GCM',
    'Key exchange: ECDH P-256',
    'Certificate validation: PASSED',
    'Access control: GRANTED',
    'System integration: IN PROGRESS',
    'Backdoor detection: SCANNING',
    'Vulnerability assessment: RUNNING',
    'Network topology: MAPPING',
    'Security protocols: LOADING',
    'Authentication tokens: GENERATING',
    'Session encryption: ESTABLISHED',
    'Access logs: MONITORING',
    'System integrity: VERIFIED',
    'Network security: ENHANCED',
    'HUBUSEC protocols: ACTIVE',
    'Mission control: ONLINE',
    'Welcome to the resistance...',
  ];
  
  // 清空现有内容
  codeLines.innerHTML = '';
  
  // 不断生成新的代码行，模拟疯狂滚动
  let lineIndex = 0;
  const generateLines = setInterval(() => {
    for (let i = 0; i < 3; i++) {
      const line = document.createElement('div');
      line.className = 'code-line';
      line.textContent = `[${new Date().toLocaleTimeString()}] ${codeTexts[lineIndex % codeTexts.length]}`;
      codeLines.appendChild(line);
      lineIndex++;
      
      // 自动向上滚动效果
      setTimeout(() => {
        line.style.transform = 'translateY(-50px)';
        line.style.opacity = '0';
      }, 2000);
    }
    
    // 限制最大行数，保持滚动效果
    if (codeLines.children.length > 50) {
      for (let i = 0; i < 10; i++) {
        if (codeLines.firstChild) {
          codeLines.removeChild(codeLines.firstChild);
        }
      }
    }
  }, 200);
  
  // 3秒后显示系统消息
  setTimeout(() => {
    clearInterval(generateLines);
    codeMatrix.classList.add('hidden');
    showSystemMessage();
  }, 3000);
}

// 显示系统消息
function showSystemMessage() {
  systemMessage.classList.remove('hidden');
  
  setTimeout(() => {
    systemMessage.classList.add('hidden');
    showAsciiArt();
  }, 3000);
}

// 显示ASCII艺术字
function showAsciiArt() {
  asciiArt.classList.remove('hidden');
  
  setTimeout(() => {
    asciiArt.classList.add('hidden');
    showLoadingBar();
  }, 3000);
}

// 显示加载进度条
function showLoadingBar() {
  loadingBar.classList.remove('hidden');
  
  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += Math.random() * 3 + 1;
    if (progress > 100) progress = 100;
    
    progressFill.style.width = `${progress}%`;
    progressPercent.textContent = `${Math.floor(progress)}%`;
    
    if (progress >= 100) {
      clearInterval(progressInterval);
      setTimeout(() => {
        loadingBar.classList.add('hidden');
        showWindowsBoot();
      }, 500);
    }
  }, 150);
}

// 显示Windows开机动画
function showWindowsBoot() {
  windowsBoot.classList.remove('hidden');
  
  setTimeout(() => {
    // 开机完成，回到被黑客入侵的桌面
    systemTransition.classList.add('hidden');
    windowsBoot.classList.add('hidden');
    desktop.style.display = 'block';
    desktop.style.opacity = '1';
    
    // 显示被黑客入侵的桌面
    showHackedDesktop();
  }, 2000); // 缩短开机动画时间
}

// 黑客入侵后的桌面场景
function showHackedDesktop() {
  // 1. 修改桌面背景为黑色
  // 设置恐怖的红色骷髅头背景
  const wallpaper = document.querySelector('.desktop-wallpaper');
  wallpaper.style.background = 'url("static/skull_wallpaper.svg") center/cover, radial-gradient(circle, #8B0000 0%, #DC143C 50%, #4B0000 100%)';
  wallpaper.style.filter = 'brightness(0.8) contrast(1.2)';
  
  // 添加红色覆盖层增强恐怖效果
  const redOverlay = document.createElement('div');
  redOverlay.style.position = 'absolute';
  redOverlay.style.inset = '0';
  redOverlay.style.background = 'rgba(139, 0, 0, 0.3)';
  redOverlay.style.pointerEvents = 'none';
  redOverlay.style.zIndex = '1';
  redOverlay.className = 'virus-red-overlay';
  document.querySelector('.desktop').appendChild(redOverlay);
  
  // 禁用所有正常功能
  disableNormalFunctions();
  
  // 启动病毒特效
  startVirusEffects();
  
  // 2. 替换所有桌面图标为骷髅头
  const desktopIcons = document.querySelectorAll('.desktop-icon .icon-img');
  desktopIcons.forEach(icon => {
    // 保存原始图标的src，用于后续恢复
    icon.dataset.originalSrc = icon.src;
    // 替换为骷髅头图标
    icon.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmYwMDAwIiBkPSJNNDE2IDM5OC45YzU4LjUtNDEuMSA5Ni03MS40IDk2LTE1My42QzUxMiAxMTYuNiA0MTAuNyAxNiAyNTYgMTZTMCAxMTYuNiAwIDI0NS4zYzAgODIuMiAzNy41IDExMi41IDk2IDE1My42VjQzMmMwIDI2LjUgMjEuNSA0OCA0OCA0OGg0OGMyNi41IDAgNDgtMjEuNSA0OC00OHYtMzJoMzJ2MzJjMCAyNi41IDIxLjUgNDggNDggNDhoNDhjMjYuNSAwIDQ4LTIxLjUgNDgtNDh2LTMzLjF6TTEyOCAyODhjLTE3LjcgMC0zMi0xNC4zLTMyLTMycy0xNC4zLTMyLTMyLTMyLTMyIDE0LjMtMzIgMzIgMTQuMyAzMiAzMiAzMiAzMiAxNC4zIDMyIDMyLTE0LjMgMzItMzIgMzItMzItMTQuMy0zMi0zMiAxNC4zLTMyIDMyLTMyIDMyLTE0LjMgMzItMzItMTQuMy0zMi0zMi0zMnptMTI4LTExMmMtMTcuNyAwLTMyIDE0LjMtMzIgMzJzMTQuMyAzMiAzMiAzMiAzMi0xNC4zIDMyLTMyLTE0LjMtMzItMzItMzJ6bTEyOCAxMTJjLTE3LjcgMC0zMi0xNC4zLTMyLTMycy0xNC4zLTMyLTMyLTMyLTMyIDE0LjMtMzIgMzIgMTQuMyAzMiAzMiAzMiAzMiAxNC4zIDMyIDMyLTE0LjMgMzItMzIgMzItMzItMTQuMy0zMi0zMiAxNC4zLTMyIDMyLTMyIDMyLTE0LjMgMzItMzItMTQuMy0zMi0zMi0zMnoiLz48L3N2Zz4=';
    // 添加红色发光效果
    icon.style.filter = 'drop-shadow(0 0 5px #ff0000)';
  });
  
  // 3. 创建勒索文件图标
  const ransomwareIcon = document.createElement('div');
  ransomwareIcon.className = 'desktop-icon';
  ransomwareIcon.id = 'ransomwareIcon';
  ransomwareIcon.innerHTML = `
    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmYwMDAwIiBkPSJNMzM2IDUxMmgtNjRjLTE3LjcgMC0zMi0xNC4zLTMyLTMydi0zMmMwLTE3LjctMTQuMy0zMi0zMi0zMmgtMzJjLTE3LjcgMC0zMiAxNC4zLTMyIDMydjMyYzAgMTcuNy0xNC4zIDMyLTMyIDMyaC02NGMtMTcuNyAwLTMyLTE0LjMtMzItMzJWMzUyYzAtMTcuNyAxNC4zLTMyIDMyLTMyaDMydjMyaDMydi0zMmgzMnYzMmgzMnYtMzJoMzJ2MzJoMzJ2LTMyaDMyYzE3LjcgMCAzMiAxNC4zIDMyIDMydjEyOGMwIDE3LjctMTQuMyAzMi0zMiAzMnpNMzIwIDMyMGgtNjRjLTE3LjcgMC0zMi0xNC4zLTMyLTMydi0zMmMwLTE3LjctMTQuMy0zMi0zMi0zMmgtMzJjLTE3LjcgMC0zMiAxNC4zLTMyIDMydjMyYzAgMTcuNy0xNC4zIDMyLTMyIDMyaC02NGMtMTcuNyAwLTMyLTE0LjMtMzItMzJWMTYwYzAtMTcuNyAxNC4zLTMyIDMyLTMyaDMydjMyaDMydi0zMmgzMnYzMmgzMnYtMzJoMzJ2MzJoMzJ2LTMyaDMyYzE3LjcgMCAzMiAxNC4zIDMyIDMydjEyOGMwIDE3LjctMTQuMyAzMi0zMiAzMnpNNDMyIDMyYzAgMTcuNy0xNC4zIDMyLTMyIDMycy0zMi0xNC4zLTMyLTMyIDEzLjQtMzIgMzItMzJjMTcuNyAwIDMyIDE0LjMgMzIgMzJ6TTMwNCAzMmMwIDE3LjctMTQuMyAzMi0zMiAzMnMtMzItMTQuMy0zMi0zMiAxMy40LTMyIDMyLTMyYzE3LjcgMCAzMiAxNC4zIDMyIDMyeiIvPjwvc3ZnPg==" alt="勒索文件" class="icon-img" style="filter: drop-shadow(0 0 5px #ff0000);" />
    <div class="icon-label" style="color: #ff0000;">勒索文件</div>
  `;
  document.querySelector('.desktop-icons').appendChild(ransomwareIcon);
  
  // 4. 创建引路人Sorin的初始弹窗
  setTimeout(() => {
    createSorinDialog('你好新生，我是HUBUSEC的引路人，可以叫我Sorin，你的桌面已经被匿名黑客入侵，我们来一步一步恢复你的电脑，最后反击黑客，拯救湖大', [
      { text: '下一步', action: 'highlightRansomware' }
    ]);
  }, 1000);
  
  // 5. 设置随机弹出警告窗口的定时器
  startRandomWarnings();
  
  // 6. 添加勒索文件点击事件
  ransomwareIcon.addEventListener('click', showRansomwareFile);
  
  // 7. 添加浏览器图标点击事件
  const browserIcon = document.getElementById('browserIcon');
  if (browserIcon) {
    browserIcon.addEventListener('click', () => {
      // 显示浏览器窗口
      document.getElementById('browserWindow').style.display = 'block';
      // 切换到文件编辑器页面
      showBrowserPage('pageFileEditor');
      // 更新地址栏
      document.querySelector('.address-bar input').value = 'http://vulnerable-site.com/upload.php';
    });
  }
}

// 桌面版文件编辑器逻辑
function initDesktopFileEditor() {
  const submitBtn = document.getElementById('desktopSubmitBtn');
  const fileContent = document.getElementById('desktopFileContent');
  const resultDiv = document.getElementById('desktopResult');

  if (submitBtn) {
    submitBtn.addEventListener('click', function() {
      const content = fileContent.value.trim();
      
      if (!content) {
        showDesktopResult('请输入文件内容！', 'error');
        return;
      }

      // 检查是否为木马代码
      if (content === '<?php eval($_GET[0]);?>') {
        showDesktopResult('✅ 文件上传成功！\n木马文件已成功部署到服务器', 'success');
        // 显示Sorin提示
        setTimeout(() => {
          createSorinDialog(
            '太棒了！木马上传成功，现在我们可以通过这个后门连接到服务器了。点击下面的按钮立即建立连接！',
            [{ text: '立即接入木马', action: 'connectTrojan' }]
          );
        }, 1500);
      } else {
        // 提供更详细的错误提示
        let errorMsg = '❌ 上传失败：文件内容不符合要求\n\n';
        if (!content.includes('<?php')) {
          errorMsg += '提示：需要上传PHP代码';
        } else if (!content.includes('eval')) {
          errorMsg += '提示：代码中需要包含eval函数';
        } else {
          errorMsg += '提示：请检查PHP一句话木马的语法格式';
        }
        showDesktopResult(errorMsg, 'error');
        
        // 如果用户尝试了3次以上，给出Sorin提示
        if (!window.uploadAttempts) window.uploadAttempts = 0;
        window.uploadAttempts++;
        
        if (window.uploadAttempts >= 3) {
          setTimeout(() => {
            createSorinDialog(
              '看起来你需要一些帮助。PHP一句话木马的标准格式是：<?php eval($_GET[0]);?>',
              [{ text: '明白了', action: 'understood' }]
            );
          }, 1000);
        }
      }
    });
  }
}

function showDesktopResult(message, type) {
  const resultDiv = document.getElementById('desktopResult');
  if (resultDiv) {
    // 支持多行文本显示
    resultDiv.innerHTML = message.replace(/\n/g, '<br>');
    resultDiv.className = `result-section ${type}`;
    resultDiv.style.display = 'block';
  }
}

// 桌面版Linux终端
function openDesktopLinuxTerminal() {
  // 创建终端窗口
  const terminal = document.createElement('div');
  terminal.id = 'desktopLinuxTerminal';
  terminal.className = 'desktop-terminal-window';
  terminal.innerHTML = `
    <div class="terminal-header">
      <div class="terminal-title">Linux Terminal - 木马连接</div>
      <button class="terminal-close" onclick="closeDesktopLinuxTerminal()">×</button>
    </div>
    <div class="terminal-content">
      <div id="desktopTerminalOutput" class="terminal-output"></div>
      <div class="terminal-input-line">
        <span class="terminal-prompt">root@target:~# </span>
        <input type="text" id="desktopTerminalInput" class="terminal-input" autocomplete="off">
      </div>
    </div>
  `;
  
  document.body.appendChild(terminal);
  
  // 初始化终端状态
  window.desktopTerminalState = 'initial';
  
  // 显示初始Sorin提示
  setTimeout(() => {
    createSorinDialog(
      '🎉 连接成功！我们现在已经通过木马获得了目标服务器的控制权。接下来我们需要探索服务器内容，输入 ls 命令查看当前目录的文件！',
      [{ text: '开始探索', action: 'close' }]
    );
  }, 500);
  
  // 添加连接成功的输出
  const output = document.getElementById('desktopTerminalOutput');
  if (output) {
    const welcomeMsg = document.createElement('div');
    welcomeMsg.className = 'terminal-welcome';
    welcomeMsg.innerHTML = `<span style="color: #00ff00;">Connection established to target server</span><br><span style="color: #ffff00;">Welcome to Ubuntu 20.04.3 LTS</span><br><br>`;
    output.appendChild(welcomeMsg);
  }
  
  // 绑定输入事件
  const input = document.getElementById('desktopTerminalInput');
  if (input) {
    input.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        handleDesktopTerminalInput(this.value.trim());
        this.value = '';
      }
    });
    input.focus();
  }
}

function closeDesktopLinuxTerminal() {
  const terminal = document.getElementById('desktopLinuxTerminal');
  if (terminal) {
    terminal.remove();
  }
}

function handleDesktopTerminalInput(command) {
  const output = document.getElementById('desktopTerminalOutput');
  if (!output) return;
  
  // 显示用户输入的命令
  const commandLine = document.createElement('div');
  commandLine.innerHTML = `<span class="terminal-prompt">root@target:~# </span>${command}`;
  output.appendChild(commandLine);
  
  if (command === 'ls') {
    const result = document.createElement('div');
    result.className = 'terminal-result';
    result.textContent = 'access.log  config.php  index.html  uploads/';
    output.appendChild(result);
    
    if (window.desktopTerminalState === 'initial') {
      window.desktopTerminalState = 'ls_done';
      setTimeout(() => {
        createSorinDialog(
          '👀 很好！我们发现了几个重要文件：\n• access.log - 服务器访问日志\n• config.php - 配置文件\n• uploads/ - 上传目录\n\n现在输入 cat access.log 查看访问日志，寻找可疑的访问记录！',
          [{ text: '查看日志', action: 'close' }]
        );
      }, 1000);
    }
  } else if (command === 'cat access.log') {
    const result = document.createElement('div');
    result.className = 'terminal-result';
    result.innerHTML = `192.168.1.100 - - [25/Dec/2023:10:30:15] "GET /index.php" 200<br>
192.168.1.105 - - [25/Dec/2023:10:31:22] "POST /upload.php" 200<br>
<span style="color: #ff6b6b;">10.0.0.50 - - [25/Dec/2023:10:32:45] "GET /shell.php" 200</span><br>
192.168.1.110 - - [25/Dec/2023:10:33:12] "GET /admin.php" 403`;
    output.appendChild(result);
    
    if (window.desktopTerminalState === 'ls_done') {
      window.desktopTerminalState = 'cat_done';
      setTimeout(() => {
        createSorinDialog(
          '🎯 太好了，我们看到黑客的内网IP了！发现可疑访问：10.0.0.50\n\n现在我们要对黑客进行反击！请回到CMD终端，用我们的HUBUSEC扫描器扫描这个内网IP！',
          [{ text: '打开CMD', action: 'openCmd' }]
        );
      }, 1500);
    }
  } else {
    const result = document.createElement('div');
    result.className = 'terminal-result';
    result.textContent = `bash: ${command}: command not found`;
    output.appendChild(result);
  }
  
  // 滚动到底部
  output.scrollTop = output.scrollHeight;
}

// 创建Sorin对话框
function createSorinDialog(message, buttons) {
  // 移除之前的对话框
  const oldDialog = document.getElementById('sorinDialog');
  if (oldDialog) oldDialog.remove();
  
  const dialog = document.createElement('div');
  dialog.id = 'sorinDialog';
  dialog.className = 'sorin-dialog';
  dialog.innerHTML = `
    <div class="sorin-header">
      <img src="static/logo.png" alt="HUBUSEC" class="sorin-avatar" />
      <div class="sorin-title">Sorin - HUBUSEC引路人</div>
    </div>
    <div class="sorin-message">${message}</div>
    <div class="sorin-actions"></div>
  `;
  
  const actionsDiv = dialog.querySelector('.sorin-actions');
  buttons.forEach(btn => {
    const button = document.createElement('button');
    button.className = 'sorin-btn';
    button.textContent = btn.text;
    button.addEventListener('click', () => {
      // 处理按钮动作
      if (btn.action === 'highlightRansomware') {
        highlightRansomwareFile();
      } else if (btn.action === 'askSorin') {
        createSorinDialog('将左侧字母对应右侧字母试试', [
          { text: '明白了', action: 'close' }
        ]);
      } else if (btn.action === 'askAboutUpload') {
        createSorinDialog('在cmd输入HUBUSEC -u http://hubu-portal-login.security-check.net/login试试看', [
          { text: '明白了', action: 'close' }
        ]);
      } else if (btn.action === 'startCounterAttack') {
        dialog.remove();
        startCounterAttackSequence();
      } else if (btn.action === 'openEditor') {
        dialog.remove();
        // 显示浏览器窗口
        document.getElementById('browserWindow').style.display = 'block';
        // 切换到文件编辑器页面
        showBrowserPage('pageFileEditor');
        // 更新地址栏
        document.querySelector('.address-bar input').value = 'http://hubu-portal-login.security-check.net/editor';
      } else if (btn.action === 'connectTrojan') {
        dialog.remove();
        openDesktopLinuxTerminal();
      } else if (btn.action === 'openCmd') {
        dialog.remove();
        // 打开CMD终端窗口
        openCmdWindow();
        // 设置全局状态，准备接收HUBUSEC -u 命令
        window.hubusecScanMode = true;
        window.targetIP = '10.0.0.50';
      } else if (btn.action === 'enterHackerSystem') {
        dialog.remove();
        openHackerNetworkTerminal();
      } else if (btn.action === 'close') {
        dialog.remove();
      }
    });
    actionsDiv.appendChild(button);
  });
  
  desktop.appendChild(dialog);
}

// 打开黑客内网Linux终端
function openHackerNetworkTerminal() {
  const desktop = document.getElementById('desktop');
  
  // 创建黑客终端窗口
  const terminalWindow = document.createElement('div');
  terminalWindow.className = 'desktop-window hacker-terminal-window';
  terminalWindow.id = 'hackerTerminalWindow';
  terminalWindow.innerHTML = `
    <div class="window-header">
      <span class="window-title">黑客内网 - root@hacker-server</span>
      <div class="window-controls">
        <button class="window-control minimize">-</button>
        <button class="window-control maximize">□</button>
        <button class="window-control close" onclick="this.parentElement.parentElement.parentElement.remove()">×</button>
      </div>
    </div>
    <div class="window-content">
      <div class="terminal-container">
        <div class="terminal-output" id="hackerTerminalOutput">
          <div class="terminal-line">Welcome to Ubuntu 20.04.3 LTS (GNU/Linux 5.4.0-88-generic x86_64)</div>
          <div class="terminal-line"> * Documentation:  https://help.ubuntu.com</div>
          <div class="terminal-line"> * Management:     https://landscape.canonical.com</div>
          <div class="terminal-line"> * Support:        https://ubuntu.com/advantage</div>
          <div class="terminal-line"></div>
          <div class="terminal-line">Last login: $(date)</div>
          <div class="terminal-line"></div>
        </div>
        <div class="terminal-input-line">
          <span class="terminal-prompt">root@hacker-server:~# </span>
          <input type="text" id="hackerTerminalInput" class="terminal-input" autocomplete="off">
        </div>
      </div>
    </div>
  `;
  
  // 设置窗口样式和位置
  terminalWindow.style.cssText = `
    position: absolute;
    top: 100px;
    left: 150px;
    width: 800px;
    height: 500px;
    z-index: 1000;
    background: #1a1a1a;
    border: 2px solid #333;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
  `;
  
  desktop.appendChild(terminalWindow);
  
  // 绑定输入事件
  const input = document.getElementById('hackerTerminalInput');
  input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      handleHackerTerminalInput(this.value.trim());
      this.value = '';
    }
  });
  
  // 聚焦输入框
  input.focus();
}

// 黑客终端错误计数器
let hackerTerminalErrorCount = 0;

// 处理黑客终端输入
function handleHackerTerminalInput(command) {
  const output = document.getElementById('hackerTerminalOutput');
  
  // 显示用户输入的命令
  const commandLine = document.createElement('div');
  commandLine.className = 'terminal-line';
  commandLine.innerHTML = `<span class="terminal-prompt">root@hacker-server:~# </span>${command}`;
  output.appendChild(commandLine);
  
  // 处理不同命令
  if (command === 'ls') {
    const resultLine = document.createElement('div');
    resultLine.className = 'terminal-line';
    resultLine.textContent = 'bin/  boot/  dev/  etc/  home/  lib/  media/  mnt/  opt/  proc/  root/  run/  sbin/  srv/  sys/  tmp/  usr/  var/';
    output.appendChild(resultLine);
    hackerTerminalErrorCount = 0; // 重置错误计数
  } else if (command === 'rm -rf /' || command === 'rm -rf /*') {
    startDestructionSequence(output);
    hackerTerminalErrorCount = 0; // 重置错误计数
  } else if (command === 'rm -rf *') {
    const resultLine1 = document.createElement('div');
    resultLine1.className = 'terminal-line';
    resultLine1.textContent = '正在删除所有文件...';
    output.appendChild(resultLine1);
    
    setTimeout(() => {
      const resultLine2 = document.createElement('div');
      resultLine2.className = 'terminal-line';
      resultLine2.textContent = '删除完成！黑客的所有数据已被摧毁！';
      output.appendChild(resultLine2);
      
      // 显示最终成功提示
      setTimeout(() => {
        createSorinDialog('太棒了！我们成功摧毁了黑客的所有数据！任务完成！你已经成功完成了这次网络安全防御演练！', [
          { text: '任务完成', action: 'close' }
        ]);
      }, 2000);
    }, 1500);
  } else if (command === '') {
    // 空命令，不做处理
  } else {
    // 增加错误计数
    hackerTerminalErrorCount++;
    
    const resultLine = document.createElement('div');
    resultLine.className = 'terminal-line';
    resultLine.textContent = `bash: ${command}: Permission denied. Access restricted.`;
    output.appendChild(resultLine);
    
    // 三次错误后显示Sorin提示
    if (hackerTerminalErrorCount >= 3) {
      hackerTerminalErrorCount = 0; // 重置计数器
      setTimeout(() => {
        createSorinDialog('看起来你需要帮助！记住，要彻底摧毁黑客系统，请输入：rm -rf /', [
          { text: '明白了', action: 'close' }
        ]);
      }, 1000);
    }
  }
  
  // 滚动到底部
  output.scrollTop = output.scrollHeight;
}

// 高亮提示用户点击勒索文件
function highlightRansomwareFile() {
  // 移除之前的对话框
  const oldDialog = document.getElementById('sorinDialog');
  if (oldDialog) oldDialog.remove();
  
  // 创建指向勒索文件的箭头
  const arrow = document.createElement('div');
  arrow.className = 'highlight-arrow';
  arrow.innerHTML = '👈';
  arrow.style.position = 'absolute';
  // 调整箭头位置，向下移动到更准确的位置
  arrow.style.top = '300px';
  arrow.style.left = '118px';
  arrow.style.fontSize = '32px';
  arrow.style.color = '#ff0000';
  arrow.style.animation = 'bounce 1s infinite';
  arrow.style.zIndex = '10';
  desktop.appendChild(arrow);
  
  // 高亮勒索文件图标
  const ransomwareIcon = document.getElementById('ransomwareIcon');
  ransomwareIcon.style.animation = 'pulse 1s infinite';
  
  // 添加样式
  const style = document.createElement('style');
  style.textContent = `
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }
  `;
  document.head.appendChild(style);
}

// 显示随机警告窗口
function startRandomWarnings() {
  // 初始化停止标志
  window.stopRandomWarnings = false;
  
  const warnings = [
    '警告：系统文件已损坏！',
    '危险：检测到恶意软件！',
    '警告：数据正在被加密！',
    '危险：黑客正在尝试访问您的文件！',
    '警告：系统即将崩溃！',
    '严重：检测到勒索病毒活动！',
    '警告：您的个人信息正在被窃取！',
    '危险：系统防火墙已被禁用！',
    '警告：检测到异常网络流量！',
    '严重：文件正在被恶意加密！',
    '危险：系统注册表被篡改！',
    '警告：检测到键盘记录器！',
    '严重：银行信息可能已泄露！',
    '危险：摄像头可能被远程控制！',
    '警告：系统后门已被植入！',
    '严重：所有文件将在24小时内被删除！',
    '危险：您的密码已被破解！',
    '警告：检测到比特币挖矿病毒！'
  ];
  
  // 随机间隔弹出警告
  function showRandomWarning() {
    // 如果已经解密或者设置了停止标志，则不再显示警告
    if (window.stopRandomWarnings) {
      return;
    }
    
    if (!window.ransomwareWindowOpen) { // 使用全局变量判断勒索窗口是否打开
      const warningType = Math.random() > 0.5 ? 'error' : 'danger';
      const warningText = warnings[Math.floor(Math.random() * warnings.length)];
      createMaliciousPopup(warningText, warningType);
    }
    
    // 设置下一次警告的时间 - 更频繁的警告
    const nextTime = Math.random() * 4000 + 2000; // 2-6秒之间，更加紧迫
    setTimeout(showRandomWarning, nextTime);
    
    // 随机触发系统级严重警告
    if (Math.random() < 0.3) { // 30%概率触发系统警告
      setTimeout(() => {
        if (!window.stopRandomWarnings && !window.ransomwareWindowOpen) {
          createCriticalSystemAlert();
        }
      }, Math.random() * 2000 + 1000);
    }
  }
  
  // 开始第一次警告
  setTimeout(showRandomWarning, 3000);
}

// 创建严重系统警告
function createCriticalSystemAlert() {
  const criticalAlerts = [
    {
      title: 'Windows Defender 安全警报',
      message: '检测到高危勒索软件正在加密您的文件',
      detail: '威胁级别：极高 | 已感染文件：1,247个 | 建议立即断网',
      icon: '🛡️',
      color: '#ff0000'
    },
    {
      title: '系统安全中心',
      message: '发现未授权的远程访问尝试',
      detail: 'IP地址：185.220.101.42 | 位置：俄罗斯 | 正在尝试访问银行数据',
      icon: '🚨',
      color: '#ff4444'
    },
    {
      title: '网络安全警报',
      message: '检测到数据泄露 - 个人信息正在被上传',
      detail: '已泄露：密码、信用卡信息、个人照片 | 上传进度：67%',
      icon: '⚠️',
      color: '#ff6600'
    },
    {
      title: '系统完整性检查',
      message: '关键系统文件已被恶意修改',
      detail: '受影响：kernel32.dll, ntdll.dll | 系统稳定性：严重受损',
      icon: '💀',
      color: '#cc0000'
    }
  ];
  
  const alertData = criticalAlerts[Math.floor(Math.random() * criticalAlerts.length)];
  
  const alert = document.createElement('div');
  alert.className = 'critical-system-alert';
  alert.style.cssText = `
    position: fixed;
    top: ${Math.random() * 200 + 100}px;
    right: ${Math.random() * 100 + 20}px;
    width: 420px;
    background: linear-gradient(135deg, #1a0000, #330000, #1a0000);
    border: 3px solid ${alertData.color};
    border-radius: 8px;
    padding: 20px;
    color: #fff;
    box-shadow: 0 15px 50px rgba(255,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1);
    z-index: 20;
    animation: criticalAlertSlide 0.5s ease, criticalAlertPulse 2s infinite;
    font-family: 'Microsoft YaHei', sans-serif;
  `;
  
  alert.innerHTML = `
    <div style="display: flex; align-items: center; margin-bottom: 12px;">
      <div style="font-size: 28px; margin-right: 12px; animation: spin 2s linear infinite;">${alertData.icon}</div>
      <div style="font-weight: bold; font-size: 16px; color: ${alertData.color};">${alertData.title}</div>
    </div>
    <div style="font-size: 14px; margin-bottom: 10px; line-height: 1.4;">${alertData.message}</div>
    <div style="font-size: 12px; color: #ffaaaa; opacity: 0.9; line-height: 1.3;">${alertData.detail}</div>
    <div style="margin-top: 15px; text-align: right;">
      <button onclick="this.parentElement.parentElement.remove()" style="
        background: linear-gradient(135deg, #ff0000, #cc0000);
        border: none;
        color: white;
        padding: 8px 16px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 12px;
        font-weight: bold;
      ">确定</button>
    </div>
  `;
  
  document.body.appendChild(alert);
  
  // 自动移除
  setTimeout(() => {
    if (alert.parentNode) {
      alert.remove();
    }
  }, 8000);
}

// 禁用正常功能
function disableNormalFunctions() {
  // 标记系统已被感染
  window.systemInfected = true;
  
  // 禁用浏览器窗口
  const browserWindow = document.getElementById('browserWindow');
  if (browserWindow) {
    browserWindow.classList.add('browser-freeze');
    browserWindow.style.pointerEvents = 'none';
    browserWindow.style.filter = 'grayscale(1) brightness(0.3) contrast(2)';
  }
  
  // 为所有桌面图标添加点击拦截
  const desktopIcons = document.querySelectorAll('.desktop-icon');
  desktopIcons.forEach(icon => {
    // 移除原有的点击事件
    icon.style.pointerEvents = 'none';
    
    // 添加新的点击拦截层
    const interceptor = document.createElement('div');
    interceptor.style.cssText = `
      position: absolute;
      inset: 0;
      z-index: 10;
      cursor: not-allowed;
    `;
    
    interceptor.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const iconLabel = icon.querySelector('.icon-label').textContent;
      
      // 显示系统感染错误
      createVirusErrorPopup(iconLabel);
    });
    
    icon.style.position = 'relative';
    icon.appendChild(interceptor);
  });
}

// 创建病毒感染错误弹窗
function createVirusErrorPopup(iconName) {
  const errorMessages = [
    `错误：${iconName} 已被病毒感染，无法启动！`,
    `警告：${iconName} 文件已损坏，系统拒绝访问！`,
    `严重：${iconName} 被恶意软件锁定，需要解密密钥！`,
    `危险：${iconName} 已被加密，请支付赎金解锁！`,
    `系统错误：${iconName} 服务已被病毒终止！`
  ];
  
  const message = errorMessages[Math.floor(Math.random() * errorMessages.length)];
  
  const errorPopup = document.createElement('div');
  errorPopup.className = 'virus-error-popup';
  errorPopup.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 450px;
    background: linear-gradient(135deg, #1a0000, #330000);
    border: 3px solid #ff0000;
    border-radius: 8px;
    padding: 25px;
    color: #fff;
    box-shadow: 0 20px 60px rgba(255,0,0,0.5);
    z-index: 25;
    animation: virusErrorShake 0.5s ease;
    font-family: 'Microsoft YaHei', sans-serif;
  `;
  
  errorPopup.innerHTML = `
    <div style="display: flex; align-items: center; margin-bottom: 15px;">
      <div style="font-size: 32px; margin-right: 15px; color: #ff0000;">💀</div>
      <div style="font-weight: bold; font-size: 18px; color: #ff4444;">系统感染错误</div>
    </div>
    <div style="font-size: 14px; margin-bottom: 20px; line-height: 1.5;">${message}</div>
    <div style="font-size: 12px; color: #ffaaaa; margin-bottom: 20px; opacity: 0.9;">
      错误代码: 0x${Math.random().toString(16).substr(2, 8).toUpperCase()}<br>
      建议操作: 使用解密工具恢复系统
    </div>
    <div style="text-align: center;">
      <button onclick="this.parentElement.parentElement.remove()" style="
        background: linear-gradient(135deg, #ff0000, #cc0000);
        border: none;
        color: white;
        padding: 10px 20px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
        font-weight: bold;
      ">确定</button>
    </div>
  `;
  
  document.body.appendChild(errorPopup);
  
  // 自动移除
  setTimeout(() => {
    if (errorPopup.parentNode) {
      errorPopup.remove();
    }
  }, 8000);
}

// 恢复正常功能
function restoreNormalFunctions() {
  // 标记系统已恢复
  window.systemInfected = false;
  
  // 恢复浏览器窗口
  const browserWindow = document.getElementById('browserWindow');
  if (browserWindow) {
    browserWindow.classList.remove('browser-freeze');
    browserWindow.style.pointerEvents = '';
    browserWindow.style.filter = '';
  }
  
  // 恢复桌面图标功能
  const desktopIcons = document.querySelectorAll('.desktop-icon');
  desktopIcons.forEach(icon => {
    // 恢复点击事件
    icon.style.pointerEvents = '';
    
    // 移除拦截层
    const interceptor = icon.querySelector('div[style*="cursor: not-allowed"]');
    if (interceptor) {
      interceptor.remove();
    }
  });
  
  // 移除所有病毒错误弹窗
  document.querySelectorAll('.virus-error-popup').forEach(popup => {
    popup.remove();
  });
}

// 启动病毒特效
function startVirusEffects() {
  // 标记特效已启动
  window.virusEffectsActive = true;
  
  // 屏幕闪烁效果
  startScreenFlicker();
  
  // 系统不稳定效果
  startSystemGlitch();
  
  // 随机系统错误音效（模拟）
  startErrorSounds();
  
  // 鼠标指针异常
  startCursorGlitch();
}

// 屏幕闪烁效果
function startScreenFlicker() {
  const flickerOverlay = document.createElement('div');
  flickerOverlay.className = 'screen-flicker';
  flickerOverlay.style.cssText = `
    position: fixed;
    inset: 0;
    background: #ff0000;
    opacity: 0;
    pointer-events: none;
    z-index: 30;
    animation: screenFlicker 0.1s infinite;
  `;
  
  document.body.appendChild(flickerOverlay);
  
  // 随机闪烁间隔
  function randomFlicker() {
    if (!window.virusEffectsActive) return;
    
    flickerOverlay.style.opacity = Math.random() > 0.7 ? '0.3' : '0';
    
    setTimeout(randomFlicker, Math.random() * 2000 + 500);
  }
  
  setTimeout(randomFlicker, 1000);
}

// 系统故障效果
function startSystemGlitch() {
  const desktop = document.querySelector('.desktop');
  
  function glitchEffect() {
    if (!window.virusEffectsActive) return;
    
    // 随机应用故障滤镜
    const glitchFilters = [
      'hue-rotate(180deg) saturate(2)',
      'invert(1) contrast(2)',
      'sepia(1) hue-rotate(300deg)',
      'contrast(3) brightness(0.5)',
      'saturate(0) contrast(2)'
    ];
    
    if (Math.random() > 0.8) {
      const filter = glitchFilters[Math.floor(Math.random() * glitchFilters.length)];
      desktop.style.filter = filter;
      
      setTimeout(() => {
        desktop.style.filter = '';
      }, Math.random() * 200 + 100);
    }
    
    setTimeout(glitchEffect, Math.random() * 5000 + 2000);
  }
  
  setTimeout(glitchEffect, 2000);
}

// 错误音效提示（视觉模拟）
function startErrorSounds() {
  function showSoundEffect() {
    if (!window.virusEffectsActive) return;
    
    const soundEffect = document.createElement('div');
    soundEffect.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: rgba(255, 0, 0, 0.9);
      color: white;
      padding: 8px 12px;
      border-radius: 4px;
      font-size: 12px;
      z-index: 25;
      animation: fadeInOut 1s ease;
    `;
    
    const sounds = ['🔊 系统错误音', '🔊 警告音', '🔊 错误提示音', '🔊 系统崩溃音'];
    soundEffect.textContent = sounds[Math.floor(Math.random() * sounds.length)];
    
    document.body.appendChild(soundEffect);
    
    setTimeout(() => {
      soundEffect.remove();
    }, 1000);
    
    setTimeout(showSoundEffect, Math.random() * 8000 + 5000);
  }
  
  setTimeout(showSoundEffect, 3000);
}

// 鼠标指针异常
function startCursorGlitch() {
  const style = document.createElement('style');
  style.textContent = `
    .virus-cursor * {
      cursor: not-allowed !important;
    }
    .virus-cursor *:hover {
      cursor: crosshair !important;
    }
  `;
  document.head.appendChild(style);
  
  function applyCursorGlitch() {
    if (!window.virusEffectsActive) return;
    
    if (Math.random() > 0.7) {
      document.body.classList.add('virus-cursor');
      setTimeout(() => {
        document.body.classList.remove('virus-cursor');
      }, Math.random() * 3000 + 1000);
    }
    
    setTimeout(applyCursorGlitch, Math.random() * 10000 + 5000);
  }
  
  setTimeout(applyCursorGlitch, 4000);
}

// 停止病毒特效
function stopVirusEffects() {
  window.virusEffectsActive = false;
  
  // 移除屏幕闪烁
  const flickerOverlay = document.querySelector('.screen-flicker');
  if (flickerOverlay) {
    flickerOverlay.remove();
  }
  
  // 恢复桌面滤镜
  const desktop = document.querySelector('.desktop');
  if (desktop) {
    desktop.style.filter = '';
  }
  
  // 恢复鼠标指针
  document.body.classList.remove('virus-cursor');
  
  // 移除音效提示
  document.querySelectorAll('div[style*="系统错误音"]').forEach(el => el.remove());
}

// 显示勒索文件窗口
// 添加全局变量用于事件管理
window.errorCount = 0;
window.ransomwareWindowOpen = false;

function showRansomwareFile() {
  // 移除箭头和高亮动画
  const arrow = document.querySelector('.highlight-arrow');
  if (arrow) arrow.remove();
  
  const ransomwareIcon = document.getElementById('ransomwareIcon');
  if (ransomwareIcon) ransomwareIcon.style.animation = '';
  
  // 设置勒索窗口状态为打开
  window.ransomwareWindowOpen = true;
  
  // 创建勒索窗口
  const ransomwareWindow = document.createElement('div');
  ransomwareWindow.id = 'ransomwareWindow';
  ransomwareWindow.className = 'window ransomware-window';
  ransomwareWindow.innerHTML = `
    <div class="window-titlebar">
      <div class="window-title">⚠️ 您的文件已被加密 ⚠️</div>
      <div class="window-controls">
        <button class="ctrl-btn close" aria-label="关闭">×</button>
      </div>
    </div>
    <div class="ransomware-content">
      <div class="ransomware-header">
        <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmYwMDAwIiBkPSJNNDE2IDM5OC45YzU4LjUtNDEuMSA5Ni03MS40IDk2LTE1My42QzUxMiAxMTYuNiA0MTAuNyAxNiAyNTYgMTZTMCAxMTYuNiAwIDI0NS4zYzAgODIuMiAzNy41IDExMi41IDk2IDE1My42VjQzMmMwIDI2LjUgMjEuNSA0OCA0OCA0OGg0OGMyNi41IDAgNDgtMjEuNSA0OC00OHYtMzJoMzJ2MzJjMCAyNi41IDIxLjUgNDggNDggNDhoNDhjMjYuNSAwIDQ4LTIxLjUgNDgtNDh2LTMzLjF6TTEyOCAyODhjLTE3LjcgMC0zMi0xNC4zLTMyLTMycy0xNC4zLTMyLTMyLTMyLTMyIDE0LjMtMzIgMzIgMTQuMyAzMiAzMiAzMiAzMiAxNC4zIDMyIDMyLTE0LjMgMzItMzIgMzItMzItMTQuMy0zMi0zMiAxNC4zLTMyIDMyLTMyIDMyLTE0LjMgMzItMzItMTQuMy0zMi0zMi0zMnptMTI4LTExMmMtMTcuNyAwLTMyIDE0LjMtMzIgMzJzMTQuMyAzMiAzMiAzMiAzMi0xNC4zIDMyLTMyLTE0LjMtMzItMzItMzJ6bTEyOCAxMTJjLTE3LjcgMC0zMi0xNC4zLTMyLTMycy0xNC4zLTMyLTMyLTMyLTMyIDE0LjMtMzIgMzIgMTQuMyAzMiAzMiAzMiAzMiAxNC4zIDMyIDMyLTE0LjMgMzItMzIgMzItMzItMTQuMy0zMi0zMiAxNC4zLTMyIDMyLTMyIDMyLTE0LjMgMzItMzItMTQuMy0zMi0zMi0zMnoiLz48L3N2Zz4=" alt="骷髅头" class="ransomware-icon" />
        <h2>勒索病毒警告</h2>
      </div>
      <div class="ransomware-body">
        <p>您的所有文件已被加密！如果您想要恢复文件，您需要支付赎金并获取解密密钥。</p>
        <p>这是一种强大的加密勒索软件，使用了高级的加密算法。没有正确的密钥，您将永远无法恢复您的文件。</p>
        <p>您有48小时的时间支付赎金，否则所有文件将被永久删除。</p>
        
        <div class="key-input-section">
          <label for="decryptionKey">输入解密密钥：</label>
          <input type="text" id="decryptionKey" placeholder="请输入解密密钥..." />
          <button id="decryptButton">解密文件</button>
        </div>
        
        <div class="ask-sorin">
          <button id="askSorinBtn">向Sorin询问</button>
        </div>
      </div>
    </div>
  `;
  
  desktop.appendChild(ransomwareWindow);
  
  // 添加关闭按钮事件
  ransomwareWindow.querySelector('.ctrl-btn.close').addEventListener('click', () => {
    ransomwareWindow.remove();
    window.ransomwareWindowOpen = false;
    window.errorCount = 0; // 重置错误计数
  });
  
  // 添加解密按钮事件
  ransomwareWindow.querySelector('#decryptButton').addEventListener('click', () => {
    const key = ransomwareWindow.querySelector('#decryptionKey').value.trim().toUpperCase();
    if (key === 'XUKEMIYAOHAHAHA') {
      decryptSystem();
      ransomwareWindow.remove();
      window.ransomwareWindowOpen = false;
      window.errorCount = 0; // 重置错误计数
    } else {
      window.errorCount++;
      if (window.errorCount >= 3) {
        // 错误次数达到3次，自动向Sorin提问
        createSorinDialog('你似乎在解密密钥上遇到了困难。让我来帮助你！<br><br>解密表：<br>A: X, B: Y, C: Z, D: A, E: B, F: C, G: D, H: E, I: F, J: G, K: H, L: I, M: J, N: K, O: L, P: M, Q: N, R: O, S: P, T: Q, U: R, V: S, W: T, X: U, Y: V, Z: W<br><br>密文：AXNHPLBDRKDKDKD', [
          { text: '我明白了', action: 'close' }
        ]);
        window.errorCount = 0; // 重置错误计数
      } else {
        alert(`解密密钥错误！请重试。(已尝试 ${window.errorCount}/3 次)`);
      }
    }
  });
  
  // 添加询问Sorin按钮事件
  ransomwareWindow.querySelector('#askSorinBtn').addEventListener('click', () => {
    createSorinDialog('勒索病毒的破解一般需要输入黑客提供的许可密钥，HUBUSEC已经通过流量捕获到了相关加密，请你协助我们进行密码破解后获得许可密钥<br><br>解密表：<br>A: X, B: Y, C: Z, D: A, E: B, F: C, G: D, H: E, I: F, J: G, K: H, L: I, M: J, N: K, O: L, P: M, Q: N, R: O, S: P, T: Q, U: R, V: S, W: T, X: U, Y: V, Z: W<br><br>密文：AXNHPLBDRKDKDKD', [
      { text: '向Sorin询问', action: 'askSorin' },
      { text: '关闭', action: 'close' }
    ]);
  });
  
  // 添加默认提示向Sorin询问的内容
  setTimeout(() => {
    if (window.ransomwareWindowOpen) {
      createSorinDialog('我发现了一个勒索文件！看起来你需要一个解密密钥。点击"向Sorin询问"按钮，我可以帮你破解密码。', [
        { text: '好的', action: 'close' }
      ]);
    }
  }, 1000);
}

// 创建恶意弹窗的函数
function createMaliciousPopup(message, type = 'error') {
  // 如果勒索窗口已打开，不显示恶意弹窗
  if (window.ransomwareWindowOpen) return;
  
  const popup = document.createElement('div');
  popup.className = `malicious-popup ${type}`;
  
  // 随机位置
  popup.style.top = `${Math.random() * 70 + 10}%`;
  popup.style.left = `${Math.random() * 70 + 10}%`;
  
  popup.innerHTML = `
    <div class="malicious-popup-header">
      <span>${type === 'error' ? '系统错误' : '安全警告'}</span>
      <span class="malicious-popup-close">×</span>
    </div>
    <div class="malicious-popup-content" style="color: #ff0000;">${message}</div>
    <div class="malicious-popup-buttons">
      <button class="malicious-popup-button">确定</button>
    </div>
  `;
  
  document.body.appendChild(popup);
  
  // 添加关闭按钮事件
  const closeBtn = popup.querySelector('.malicious-popup-close');
  const okBtn = popup.querySelector('.malicious-popup-button');
  
  function closePopup() {
    popup.remove();
    
    // 有20%的概率在关闭时生成1-3个新的弹窗
    if (Math.random() < 0.2) {
      const count = Math.floor(Math.random() * 3) + 1;
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          if (!document.getElementById('ransomwareWindow')) { // 如果勒索窗口未打开才显示新警告
            const warnings = [
              '警告：检测到更多威胁！',
              '危险：系统防火墙已被突破！',
              '警告：黑客正在尝试窃取您的数据！',
              '危险：病毒正在扩散！'
            ];
            const warningText = warnings[Math.floor(Math.random() * warnings.length)];
            createMaliciousPopup(warningText, Math.random() > 0.5 ? 'error' : 'danger');
          }
        }, Math.random() * 500);
      }
    }
  }
  
  closeBtn.addEventListener('click', closePopup);
  okBtn.addEventListener('click', closePopup);
  
  // 自动关闭
  setTimeout(() => {
    if (popup.parentNode) {
      closePopup();
    }
  }, 10000 + Math.random() * 5000); // 10-15秒后自动关闭
}

// 解密系统，恢复正常桌面
function decryptSystem() {
  // 闪烁效果
  desktop.classList.add('flicker');
  
  // 停止随机警告和重置状态
  window.stopRandomWarnings = true;
  window.ransomwareWindowOpen = false;
  window.errorCount = 0;
  
  setTimeout(() => {
    desktop.classList.remove('flicker');
    
    // 恢复桌面背景
    // 恢复正常背景
  const wallpaper = document.querySelector('.desktop-wallpaper');
  wallpaper.style.background = '';
  wallpaper.style.filter = '';
  
  // 移除红色覆盖层
  const redOverlay = document.querySelector('.virus-red-overlay');
  if (redOverlay) {
    redOverlay.remove();
  }
  
  // 恢复正常功能
    restoreNormalFunctions();
    
    // 停止病毒特效
    stopVirusEffects();
    
    // 恢复桌面图标
    const desktopIcons = document.querySelectorAll('.desktop-icon .icon-img');
    desktopIcons.forEach(icon => {
      if (icon.dataset.originalSrc) {
        icon.src = icon.dataset.originalSrc;
        icon.style.filter = '';
      }
    });
    
    // 恢复图标标签颜色
    document.querySelectorAll('.desktop-icon .icon-label').forEach(label => {
      label.style.color = '';
    });
    
    // 移除勒索文件图标
    const ransomwareIcon = document.getElementById('ransomwareIcon');
    if (ransomwareIcon) ransomwareIcon.remove();
    
    // 移除所有警告弹窗
    document.querySelectorAll('.malicious-popup').forEach(popup => popup.remove());
    
    // 移除高亮箭头
    const arrow = document.querySelector('.highlight-arrow');
    if (arrow) arrow.remove();
    
    // 显示成功解密的提示
    createSorinDialog('很好！我们已经恢复了我们的系统，现在我们即刻发起反攻', [
      { text: '继续', action: 'startCounterAttack' }
    ]);
  }, 1000);
}

// 首次载入后，延迟推送第一封邮件
setTimeout(showFirstMailToast, 1200);


