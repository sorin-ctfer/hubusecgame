// 免责声明交互逻辑
class DisclaimerManager {
    constructor() {
        this.currentStage = 0;
        this.stages = document.querySelectorAll('.disclaimer-stage');
        this.modal = document.getElementById('confirmModal');
        this.agreeCheckbox = document.getElementById('agreeCheckbox');
        this.enterGameBtn = document.getElementById('enterGameBtn');
        this.returnPageBtn = document.getElementById('returnPageBtn');
        
        this.init();
    }
    
    init() {
        // 初始化事件监听器
        this.setupEventListeners();
        
        // 开始显示第一阶段
        setTimeout(() => {
            this.showStage(0);
        }, 500);
    }
    
    setupEventListeners() {
        // 复选框状态变化
        this.agreeCheckbox.addEventListener('change', () => {
            this.enterGameBtn.disabled = !this.agreeCheckbox.checked;
        });
        
        // 进入游戏按钮
        this.enterGameBtn.addEventListener('click', () => {
            this.enterGame();
        });
        
        // 返回页面按钮
        this.returnPageBtn.addEventListener('click', () => {
            this.returnToMain();
        });
        
        // 键盘事件
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.returnToMain();
            }
        });
    }
    
    showStage(stageIndex) {
        if (stageIndex >= this.stages.length) {
            // 所有阶段显示完毕，显示确认弹窗
            setTimeout(() => {
                this.showConfirmModal();
            }, 1000);
            return;
        }
        
        const stage = this.stages[stageIndex];
        stage.classList.add('active');
        
        // 根据阶段设置不同的显示时间
        const displayTime = stageIndex === 0 ? 8000 : 10000; // 第一阶段8秒，第二阶段10秒
        
        setTimeout(() => {
            this.hideStage(stageIndex);
        }, displayTime);
    }
    
    hideStage(stageIndex) {
        const stage = this.stages[stageIndex];
        stage.classList.add('fade-out');
        
        setTimeout(() => {
            stage.classList.remove('active', 'fade-out');
            this.currentStage++;
            
            // 短暂延迟后显示下一阶段
            setTimeout(() => {
                this.showStage(this.currentStage);
            }, 500);
        }, 800);
    }
    
    showConfirmModal() {
        this.modal.classList.add('active');
        
        // 添加打字机效果到模态框内容
        this.addTypewriterEffect();
    }
    
    addTypewriterEffect() {
        const modalContent = this.modal.querySelector('.modal-content');
        const textElements = modalContent.querySelectorAll('p, li');
        
        textElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.5s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
    
    enterGame() {
        if (!this.agreeCheckbox.checked) {
            this.showNotification('请先同意条款后再继续', 'warning');
            return;
        }
        
        // 创建闪烁过渡效果
        this.createFlashTransition(() => {
            // 跳转到游戏页面
            window.location.href = 'HUBUSEC招新/index.html';
        });
    }
    
    returnToMain() {
        // 创建闪烁过渡效果
        this.createFlashTransition(() => {
            // 返回主页面
            window.location.href = 'main.html';
        });
    }
    
    createFlashTransition(callback) {
        // 创建闪烁元素
        const flashElement = document.createElement('div');
        flashElement.className = 'flash-transition';
        document.body.appendChild(flashElement);
        
        // 触发闪烁动画
        setTimeout(() => {
            flashElement.classList.add('active');
        }, 10);
        
        // 第一次闪烁
        setTimeout(() => {
            flashElement.classList.remove('active');
        }, 300);
        
        // 第二次闪烁
        setTimeout(() => {
            flashElement.classList.add('active');
        }, 400);
        
        // 执行回调并清理
        setTimeout(() => {
            if (callback) callback();
            document.body.removeChild(flashElement);
        }, 700);
    }
    
    showNotification(message, type = 'info') {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${type === 'warning' ? '⚠️' : 'ℹ️'}</span>
                <span class="notification-message">${message}</span>
            </div>
        `;
        
        // 添加样式
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'warning' ? 'rgba(255, 107, 107, 0.9)' : 'rgba(0, 212, 255, 0.9)'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            font-family: 'Orbitron', monospace;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        // 显示动画
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // 自动隐藏
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new DisclaimerManager();
});

// 添加页面可见性变化监听
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // 页面隐藏时暂停动画
        document.body.style.animationPlayState = 'paused';
    } else {
        // 页面显示时恢复动画
        document.body.style.animationPlayState = 'running';
    }
});

// 添加窗口大小变化监听
window.addEventListener('resize', () => {
    // 重新计算模态框位置
    const modal = document.getElementById('confirmModal');
    if (modal && modal.classList.contains('active')) {
        const modalContainer = modal.querySelector('.modal-container');
        if (modalContainer) {
            modalContainer.style.transform = 'scale(1) translateY(0)';
        }
    }
});

// 防止页面刷新时的闪烁
window.addEventListener('beforeunload', () => {
    document.body.style.opacity = '0';
});

// 添加触摸设备支持
if ('ontouchstart' in window) {
    document.addEventListener('touchstart', () => {}, { passive: true });
}

// 性能优化：预加载下一页面资源
function preloadResources() {
    const resources = [
        'HUBUSEC招新/index.html',
        'HUBUSEC招新/script.js',
        'HUBUSEC招新/styles.css',
        'main.html',
        'main.css',
        'main.js'
    ];
    
    resources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = resource;
        document.head.appendChild(link);
    });
}

// 页面加载完成后预加载资源
window.addEventListener('load', () => {
    setTimeout(preloadResources, 2000);
});