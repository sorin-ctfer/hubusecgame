// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// 应用初始化
function initializeApp() {
    // 添加动态粒子效果
    createFloatingParticles();
    
    // 绑定按钮事件
    bindButtonEvents();
    
    // 启动背景动画
    startBackgroundAnimations();
    
    // 添加鼠标跟踪效果
    addMouseTrackingEffects();
    
    // 页面加载动画
    pageLoadAnimation();
}

// 创建浮动粒子效果
function createFloatingParticles() {
    const particlesContainer = document.querySelector('.floating-particles');
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: linear-gradient(45deg, #6c757d, #adb5bd);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatParticle ${Math.random() * 10 + 10}s infinite linear;
            animation-delay: ${Math.random() * 5}s;
            opacity: ${Math.random() * 0.7 + 0.3};
        `;
        particlesContainer.appendChild(particle);
    }
    
    // 添加粒子动画样式
    if (!document.querySelector('#particle-styles')) {
        const style = document.createElement('style');
        style.id = 'particle-styles';
        style.textContent = `
            @keyframes floatParticle {
                0% {
                    transform: translateY(100vh) rotate(0deg);
                    opacity: 0;
                }
                10%, 90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100px) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// 绑定按钮事件
function bindButtonEvents() {
    const gameBtn = document.getElementById('gameBtn');
    const invitationBtn = document.getElementById('invitationBtn');
    
    // 开始模拟游戏按钮
    gameBtn.addEventListener('click', function() {
        handleGameButtonClick();
    });
    
    // 直接进入邀请函按钮
    invitationBtn.addEventListener('click', function() {
        handleInvitationButtonClick();
    });
    
    // 添加按钮悬停效果
    addButtonHoverEffects(gameBtn);
    addButtonHoverEffects(invitationBtn);
}

// 处理游戏按钮点击
function handleGameButtonClick() {
    transitionManager.transitionToGame();
}

// 处理邀请函按钮点击
function handleInvitationButtonClick() {
    transitionManager.transitionToInvitation();
}

// 显示加载动画
function showLoadingAnimation(text, callback) {
    const loadingOverlay = document.getElementById('loadingOverlay');
    const loadingText = document.querySelector('.loading-text');
    const progressBar = document.getElementById('progressBar');
    
    // 更新加载文本
    loadingText.textContent = text;
    
    // 显示加载界面
    loadingOverlay.classList.add('active');
    
    // 进度条动画
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15 + 5;
        if (progress > 100) progress = 100;
        
        progressBar.style.width = progress + '%';
        
        if (progress >= 100) {
            clearInterval(progressInterval);
            setTimeout(() => {
                loadingOverlay.classList.remove('active');
                if (callback) callback();
            }, 500);
        }
    }, 100);
}

// 添加按钮悬停效果
function addButtonHoverEffects(button) {
    button.addEventListener('mouseenter', function() {
        createButtonParticles(this);
    });
    
    button.addEventListener('mouseleave', function() {
        removeButtonParticles(this);
    });
}

// 创建按钮粒子效果
function createButtonParticles(button) {
    const particlesContainer = button.querySelector('.button-particles');
    const particleCount = 8;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'btn-particle';
        particle.style.cssText = `
            position: absolute;
            width: 3px;
            height: 3px;
            background: #adb5bd;
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: btnParticleFloat 2s ease-out forwards;
            pointer-events: none;
        `;
        particlesContainer.appendChild(particle);
    }
    
    // 添加按钮粒子动画样式
    if (!document.querySelector('#btn-particle-styles')) {
        const style = document.createElement('style');
        style.id = 'btn-particle-styles';
        style.textContent = `
            @keyframes btnParticleFloat {
                0% {
                    transform: translate(0, 0) scale(0);
                    opacity: 1;
                }
                100% {
                    transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) scale(1);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// 移除按钮粒子效果
function removeButtonParticles(button) {
    const particles = button.querySelectorAll('.btn-particle');
    particles.forEach(particle => {
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 2000);
    });
}

// 启动背景动画
function startBackgroundAnimations() {
    // 动态调整丝线效果
    const silkThreads = document.querySelector('.silk-threads');
    let silkOpacity = 0.3;
    let silkDirection = 1;
    
    setInterval(() => {
        silkOpacity += silkDirection * 0.02;
        if (silkOpacity >= 0.5 || silkOpacity <= 0.1) {
            silkDirection *= -1;
        }
        silkThreads.style.opacity = silkOpacity;
    }, 100);
}

// 添加鼠标跟踪效果
function addMouseTrackingEffects() {
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // 更新装饰框架的位置
        updateDecorativeFrames(mouseX, mouseY);
        
        // 创建鼠标跟踪粒子
        createMouseTrailParticle(mouseX, mouseY);
    });
}

// 更新装饰框架
function updateDecorativeFrames(mouseX, mouseY) {
    const frames = document.querySelectorAll('.cyber-frame');
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    frames.forEach((frame, index) => {
        const offsetX = (mouseX - centerX) * 0.02 * (index % 2 === 0 ? 1 : -1);
        const offsetY = (mouseY - centerY) * 0.02 * (index < 2 ? 1 : -1);
        
        frame.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    });
}

// 创建鼠标跟踪粒子
function createMouseTrailParticle(x, y) {
    if (Math.random() > 0.95) { // 降低粒子生成频率
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 4px;
            height: 4px;
            background: radial-gradient(circle, #adb5bd, transparent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: mouseTrailFade 1s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        // 添加鼠标跟踪动画样式
        if (!document.querySelector('#mouse-trail-styles')) {
            const style = document.createElement('style');
            style.id = 'mouse-trail-styles';
            style.textContent = `
                @keyframes mouseTrailFade {
                    0% {
                        transform: scale(0);
                        opacity: 1;
                    }
                    100% {
                        transform: scale(2);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        // 1秒后移除粒子
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1000);
    }
}

// 页面加载动画
function pageLoadAnimation() {
    // 添加页面淡入效果
    document.body.style.opacity = '0';
    document.body.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        document.body.style.transition = 'all 1s ease-out';
        document.body.style.opacity = '1';
        document.body.style.transform = 'translateY(0)';
    }, 100);
    
    // 逐个显示元素
    const elements = [
        '.logo-container',
        '.title-container', 
        '.hubusec-logo-container',
        '.hero-title',
        '.subtitle',
        '.action-buttons'
    ];
    
    elements.forEach((selector, index) => {
        const element = document.querySelector(selector);
        if (element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.8s ease-out';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 200 + index * 150);
        }
    });
}

// 添加键盘快捷键支持
document.addEventListener('keydown', function(e) {
    // 按 G 键启动游戏
    if (e.key.toLowerCase() === 'g') {
        document.getElementById('gameBtn').click();
    }
    
    // 按 I 键进入邀请函
    if (e.key.toLowerCase() === 'i') {
        document.getElementById('invitationBtn').click();
    }
    
    // 按 ESC 键取消加载
    if (e.key === 'Escape') {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay.classList.contains('active')) {
            loadingOverlay.classList.remove('active');
        }
    }
});

// 窗口大小改变时重新调整效果
window.addEventListener('resize', function() {
    // 重新创建粒子效果
    const particlesContainer = document.querySelector('.floating-particles');
    const existingParticles = particlesContainer.querySelectorAll('.particle');
    existingParticles.forEach(particle => particle.remove());
    
    setTimeout(() => {
        createFloatingParticles();
    }, 100);
});

// 页面可见性改变时的处理
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // 页面隐藏时暂停动画
        document.body.style.animationPlayState = 'paused';
    } else {
        // 页面显示时恢复动画
        document.body.style.animationPlayState = 'running';
    }
});

// 页面预加载机制
class PagePreloader {
    constructor() {
        this.preloadedPages = new Map();
        this.preloadTargets = [
            'HUBUSEC招新/index.html',
            'HUBUSEC招新/邀请函/invitation.html'
        ];
        this.init();
    }

    init() {
        // 延迟预加载，避免影响主页面加载
        setTimeout(() => {
            this.preloadTargets.forEach(url => this.preloadPage(url));
        }, 2000);
    }

    preloadPage(url) {
        if (this.preloadedPages.has(url)) return;

        // 创建隐藏的iframe进行预加载
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.style.position = 'absolute';
        iframe.style.left = '-9999px';
        iframe.src = url;
        
        iframe.onload = () => {
            this.preloadedPages.set(url, true);
            console.log(`页面预加载完成: ${url}`);
        };
        
        iframe.onerror = () => {
            console.warn(`页面预加载失败: ${url}`);
        };
        
        document.body.appendChild(iframe);
        
        // 5秒后移除iframe
        setTimeout(() => {
            if (iframe.parentNode) {
                iframe.parentNode.removeChild(iframe);
            }
        }, 5000);
    }

    isPreloaded(url) {
        return this.preloadedPages.has(url);
    }
}

// 过渡动画管理器
class TransitionManager {
    constructor() {
        this.isTransitioning = false;
        this.createTransitionOverlay();
    }

    createTransitionOverlay() {
        // 创建过渡遮罩层
        this.overlay = document.createElement('div');
        this.overlay.className = 'transition-overlay';
        this.overlay.innerHTML = `
            <div class="transition-content">
                <div class="transition-animation"></div>
                <div class="loading-progress">
                    <div class="progress-bar"></div>
                    <div class="progress-text">加载中...</div>
                </div>
            </div>
        `;
        document.body.appendChild(this.overlay);
    }

    async transitionToGame() {
        if (this.isTransitioning) return;
        this.isTransitioning = true;

        // 显示黑色过渡动画
        this.overlay.classList.add('active', 'dark-transition');
        
        // 闪烁效果
        await this.flashEffect();
        
        // 显示加载进度
        await this.showLoadingProgress();
        
        // 跳转到免责声明页面
        window.location.href = 'disclaimer.html';
    }

    async transitionToInvitation() {
        if (this.isTransitioning) return;
        this.isTransitioning = true;

        // 显示白色过渡动画
        this.overlay.classList.add('active', 'light-transition');
        
        // 白色渐变效果
        await this.fadeEffect();
        
        // 显示加载进度
        await this.showLoadingProgress();
        
        // 跳转页面
        window.location.href = 'HUBUSEC招新/邀请函/invitation.html';
    }

    async flashEffect() {
        return new Promise(resolve => {
            const animation = this.overlay.querySelector('.transition-animation');
            animation.classList.add('flash-effect');
            setTimeout(resolve, 800);
        });
    }

    async fadeEffect() {
        return new Promise(resolve => {
            const animation = this.overlay.querySelector('.transition-animation');
            animation.classList.add('fade-effect');
            setTimeout(resolve, 600);
        });
    }

    async showLoadingProgress() {
        return new Promise(resolve => {
            const progressContainer = this.overlay.querySelector('.loading-progress');
            const progressBar = this.overlay.querySelector('.progress-bar');
            const progressText = this.overlay.querySelector('.progress-text');
            
            progressContainer.style.display = 'block';
            
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 15 + 5;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    setTimeout(resolve, 300);
                }
                
                progressBar.style.width = progress + '%';
                progressText.textContent = `加载中... ${Math.floor(progress)}%`;
            }, 100);
        });
    }
}

// 初始化预加载器和过渡管理器
const preloader = new PagePreloader();
const transitionManager = new TransitionManager();

// 错误处理
window.addEventListener('error', function(e) {
    console.warn('页面加载出现问题:', e.message);
    // 确保即使出错也能正常显示页面
    document.body.style.opacity = '1';
    document.body.style.transform = 'translateY(0)';
});