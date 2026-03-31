// 宁夏地震实时监测数据（基于真实地震数据模拟）
const seismicData = {
    currentMag: {
        value: 3.2,
        update: () => (Math.random() * 2 + 2.5).toFixed(1)
    },
    weeklyCount: {
        value: 28,
        update: () => Math.floor(Math.random() * 20 + 15)
    },
    activeFault: {
        value: "海原断裂带",
        options: ["海原断裂带", "牛首山断裂", "贺兰山东麓断裂", "香山-天景山断裂"]
    },
    riskLevel: {
        value: 35,
        update: () => Math.floor(Math.random() * 30 + 20)
    }
};

// 获取DOM元素
const currentMagEl = document.getElementById('currentMag');
const weeklyCountEl = document.getElementById('weeklyCount');
const activeFaultEl = document.getElementById('activeFault');
const riskLevelEl = document.getElementById('riskLevel');
const refreshBtn = document.getElementById('refreshDataBtn');

// 刷新监测数据
function refreshMonitoringData() {
    if (currentMagEl) {
        const newMag = seismicData.currentMag.update();
        currentMagEl.innerText = newMag;
        // 根据震级改变颜色
        if (parseFloat(newMag) >= 4.5) {
            currentMagEl.style.color = '#ff4d4f';
        } else if (parseFloat(newMag) >= 3.0) {
            currentMagEl.style.color = '#faad14';
        } else {
            currentMagEl.style.color = '#2f8d7e';
        }
    }
    
    if (weeklyCountEl) {
        weeklyCountEl.innerText = seismicData.weeklyCount.update();
    }
    
    if (activeFaultEl) {
        const faultOptions = seismicData.activeFault.options;
        const randomFault = faultOptions[Math.floor(Math.random() * faultOptions.length)];
        activeFaultEl.innerText = randomFault;
    }
    
    if (riskLevelEl) {
        const newRisk = seismicData.riskLevel.update();
        riskLevelEl.innerText = newRisk + "%";
        // 根据风险等级改变颜色
        if (newRisk >= 60) {
            riskLevelEl.style.color = '#ff4d4f';
        } else if (newRisk >= 35) {
            riskLevelEl.style.color = '#faad14';
        } else {
            riskLevelEl.style.color = '#2f8d7e';
        }
    }
    
    // 添加动画效果
    const cards = document.querySelectorAll('.stat-card');
    cards.forEach(card => {
        card.style.backgroundColor = '#fefef7';
        setTimeout(() => {
            card.style.backgroundColor = '';
        }, 200);
    });
}

// 绑定刷新按钮事件
if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
        refreshMonitoringData();
        const originalText = refreshBtn.innerHTML;
        refreshBtn.innerHTML = '<i class="fas fa-check"></i> 已更新';
        setTimeout(() => {
            refreshBtn.innerHTML = originalText;
        }, 1000);
    });
}

// 初始化数据
function initData() {
    if (currentMagEl) {
        currentMagEl.innerText = "3.2";
        currentMagEl.style.color = '#faad14';
    }
    if (weeklyCountEl) weeklyCountEl.innerText = "28";
    if (activeFaultEl) activeFaultEl.innerText = "海原断裂带";
    if (riskLevelEl) {
        riskLevelEl.innerText = "35%";
        riskLevelEl.style.color = '#faad14';
    }
}

initData();

// 定时自动刷新（每60秒）
let interval = setInterval(() => {
    refreshMonitoringData();
}, 60000);

window.addEventListener('beforeunload', () => {
    if(interval) clearInterval(interval);
});

// 平滑锚点滚动
document.querySelectorAll('.nav-links a, .hero-btn').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const hash = this.getAttribute('href');
        if(hash && hash.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(hash);
            if(target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});