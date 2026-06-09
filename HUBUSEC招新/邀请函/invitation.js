// 邀请函动画控制脚本
class InvitationAnimation {
    constructor() {
        this.currentStage = 1;
        this.totalStages = 4;
        this.stageTimings = {
            1: 3000, // 流动文字阶段持续3秒
            2: 2500, // Logo淡入阶段持续2.5秒
            3: 2000, // 招新开启阶段持续2秒
            4: 2000  // 主题阶段持续2秒
        };
        
        this.init();
    }

    init() {
        // 等待页面加载完成
        window.addEventListener('load', () => {
            this.startAnimation();
        });

        // 添加点击跳过功能
        document.addEventListener('click', () => {
            this.skipToMain();
        });

        // 添加触摸跳过功能（移动端）
        document.addEventListener('touchstart', () => {
            this.skipToMain();
        });

        // 添加键盘跳过功能
        document.addEventListener('keydown', () => {
            this.skipToMain();
        });

        // 添加诗句动画观察器
        this.setupPoemAnimation();
    }

    startAnimation() {
        this.playStage(1);
    }

    playStage(stageNumber) {
        if (stageNumber > this.totalStages) {
            this.showMainContent();
            return;
        }
        
        // 隐藏所有阶段
        document.querySelectorAll('.stage').forEach(stage => {
            stage.classList.remove('active');
        });

        // 显示当前阶段
        const currentStageElement = document.getElementById(`stage${stageNumber}`);
        if (currentStageElement) {
            currentStageElement.classList.add('active');
        }

        // 设置下一阶段的定时器
        setTimeout(() => {
            this.playStage(stageNumber + 1);
        }, this.stageTimings[stageNumber]);

        this.currentStage = stageNumber;
    }

    skipToMain() {
        this.showMainContent();
    }

    showMainContent() {
        const introSequence = document.getElementById('intro-sequence');
        const mainContent = document.getElementById('main-content');
        
        // 淡出介绍序列
        introSequence.style.opacity = '0';
        introSequence.style.transition = 'opacity 1s ease-out';
        
        setTimeout(() => {
            introSequence.style.display = 'none';
            mainContent.classList.remove('hidden');
            mainContent.style.opacity = '0';
            
            // 淡入主内容
            setTimeout(() => {
                mainContent.style.transition = 'opacity 1.5s ease-out';
                mainContent.style.opacity = '1';
                
                // 触发诗句动画
                this.triggerPoemAnimation();
                
                // 初始化按钮交互（在主内容显示后）
                if (window.ButtonInteractions) {
                    new window.ButtonInteractions();
                }
            }, 100);
        }, 1000);
    }

    setupPoemAnimation() {
        // 创建交叉观察器来触发诗句动画
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, {
            threshold: 0.1
        });

        // 观察所有诗句
        document.querySelectorAll('.poem-line').forEach(line => {
            line.style.animationPlayState = 'paused';
            observer.observe(line);
        });
    }

    triggerPoemAnimation() {
        // 延迟触发诗句动画
        setTimeout(() => {
            document.querySelectorAll('.poem-line').forEach((line, index) => {
                setTimeout(() => {
                    line.style.animationPlayState = 'running';
                }, index * 100);
            });
        }, 500);
    }
}

// 粒子效果类（移动端优化版本）
class ParticleEffect {
    constructor() {
        this.particles = [];
        this.canvas = null;
        this.ctx = null;
        this.isMobile = window.innerWidth <= 768;
        this.init();
    }

    init() {
        // 移动端减少粒子数量以提升性能
        if (this.isMobile) {
            return; // 移动端暂时禁用粒子效果以提升性能
        }
        
        // 创建画布
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '0';
        
        document.body.appendChild(this.canvas);
        this.ctx = this.canvas.getContext('2d');
        
        this.resize();
        this.createParticles();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        const colors = ['#007aff', '#af52de', '#ff2d92', '#ff9500', '#30d158', '#64d2ff'];
        const particleCount = this.isMobile ? 20 : 50;
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 3 + 1,
                color: colors[Math.floor(Math.random() * colors.length)],
                opacity: Math.random() * 0.5 + 0.1
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            // 更新位置
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // 边界检测
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
            
            // 绘制粒子
            this.ctx.save();
            this.ctx.globalAlpha = particle.opacity;
            this.ctx.fillStyle = particle.color;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// 平滑滚动效果
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        // 为所有内部链接添加平滑滚动
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// 视差滚动效果（移动端优化）
class ParallaxEffect {
    constructor() {
        this.elements = [];
        this.isMobile = window.innerWidth <= 768;
        this.init();
    }

    init() {
        // 移动端禁用视差效果以提升性能
        if (this.isMobile) {
            return;
        }
        
        // 收集需要视差效果的元素
        this.elements = document.querySelectorAll('.tech-lines, .floating-particles');
        
        window.addEventListener('scroll', () => this.updateParallax(), { passive: true });
    }

    updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        this.elements.forEach(element => {
            element.style.transform = `translateY(${rate}px)`;
        });
    }
}

// 打字机效果
class TypewriterEffect {
    constructor(element, text, speed = 100) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.index = 0;
    }

    start() {
        this.element.textContent = '';
        this.type();
    }

    type() {
        if (this.index < this.text.length) {
            this.element.textContent += this.text.charAt(this.index);
            this.index++;
            setTimeout(() => this.type(), this.speed);
        }
    }
}

// 移动端触摸优化
class TouchOptimizer {
    constructor() {
        this.init();
    }

    init() {
        // 防止移动端双击缩放
        let lastTouchEnd = 0;
        document.addEventListener('touchend', (event) => {
            const now = (new Date()).getTime();
            if (now - lastTouchEnd <= 300) {
                event.preventDefault();
            }
            lastTouchEnd = now;
        }, false);

        // 优化移动端滚动性能
        document.addEventListener('touchmove', (event) => {
            // 允许正常滚动
        }, { passive: true });
    }
}

// 按钮交互控制类
class ButtonInteractions {
    constructor() {
        this.qrModal = null;
        this.loadingOverlay = null;
        this.init();
    }

    init() {
        // 直接设置元素和绑定事件，因为这个类已经在DOMContentLoaded中被实例化
        this.setupElements();
        this.bindEvents();
    }

    setupElements() {
        this.qrModal = document.getElementById('qrModal');
        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.getQRCodeBtn = document.getElementById('getQRCodeBtn');
        this.backBtn = document.getElementById('backBtn');
        this.closeModalBtn = document.getElementById('closeModal');
    }

    bindEvents() {
        // 获取招新群信息按钮点击事件
        if (this.getQRCodeBtn) {
            this.getQRCodeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.showQRModal();
            });
        }

        // 返回按钮点击事件
        if (this.backBtn) {
            this.backBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.handleBackClick();
            });
        }

        // 关闭弹窗按钮点击事件
        if (this.closeModalBtn) {
            this.closeModalBtn.addEventListener('click', () => {
                this.hideQRModal();
            });
        }

        // 点击弹窗背景关闭弹窗
        if (this.qrModal) {
            this.qrModal.addEventListener('click', (e) => {
                if (e.target === this.qrModal) {
                    this.hideQRModal();
                }
            });
        }

        // ESC键关闭弹窗
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.qrModal && this.qrModal.classList.contains('active')) {
                this.hideQRModal();
            }
        });
    }

    showQRModal() {
        if (this.qrModal) {
            this.qrModal.classList.add('active');
            // 防止背景滚动
            document.body.style.overflow = 'hidden';
        }
    }

    hideQRModal() {
        if (this.qrModal) {
            this.qrModal.classList.remove('active');
            // 恢复背景滚动
            document.body.style.overflow = '';
        }
    }

    handleBackClick() {
        // 显示加载动画
        this.showLoading();
        
        // 页面淡出动画
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.classList.add('page-fade-out');
        }

        // 延迟跳转，让动画完成
        setTimeout(() => {
            // 检查是否存在目标文件
            const targetPath = '../../main.html';
            
            // 尝试跳转到目标页面
            try {
                window.location.href = targetPath;
            } catch (error) {
                console.warn('跳转失败，使用后退功能:', error);
                // 如果跳转失败，使用浏览器后退
                this.hideLoading();
                if (mainContent) {
                    mainContent.classList.remove('page-fade-out');
                }
                window.history.back();
            }
        }, 1000);
    }

    showLoading() {
        if (this.loadingOverlay) {
            this.loadingOverlay.classList.add('active');
        }
    }

    hideLoading() {
        if (this.loadingOverlay) {
            this.loadingOverlay.classList.remove('active');
        }
    }
}

// 初始化所有效果
document.addEventListener('DOMContentLoaded', () => {
    // 启动主动画
    new InvitationAnimation();
    
    // 按钮交互将在主内容显示后初始化
    
    // 启动粒子效果（延迟启动以避免影响开场动画，桌面端）
    setTimeout(() => {
        new ParticleEffect();
    }, 5000);
    
    // 启动其他效果
    new SmoothScroll();
    new ParallaxEffect();
    new TouchOptimizer();
    
    // 添加页面可见性变化监听（性能优化）
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // 页面隐藏时暂停动画
            document.body.style.animationPlayState = 'paused';
        } else {
            // 页面显示时恢复动画
            document.body.style.animationPlayState = 'running';
        }
    });
    
    // 添加错误处理
    window.addEventListener('error', (e) => {
        console.warn('页面出现错误，但不影响基本功能:', e.error);
    });
    
    // 预加载关键资源
    const preloadImages = ['static/logo.png', 'static/招新QQ.png'];
    preloadImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
    
    // 添加鼠标移动效果（仅桌面端）
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            const cards = document.querySelectorAll('.position-card');
            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = (y - centerY) / 10;
                    const rotateY = (centerX - x) / 10;
                    
                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
                } else {
                    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
                }
            });
        });
    }
});

// 导出类供其他脚本使用
window.InvitationAnimation = InvitationAnimation;
window.ParticleEffect = ParticleEffect;
window.TypewriterEffect = TypewriterEffect;
window.ButtonInteractions = ButtonInteractions;