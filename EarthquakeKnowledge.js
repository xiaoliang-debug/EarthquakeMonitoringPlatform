// 地震知识数据
const earthquakeData = [
    {
        icon: "fa-magnifying-glass-chart",
        title: "地震成因",
        description: "地震是地壳快速释放能量造成的振动，主要由板块运动、断层活动引起。宁夏位于青藏高原东北缘，受印度板块与欧亚板块碰撞影响，构造运动活跃。",
        features: ["板块碰撞挤压", "断裂带活动", "地壳应力积累释放"]
    },
    {
        icon: "fa-ruler-combined",
        title: "震级与烈度",
        description: "震级表示地震释放能量大小，每增加1级，能量增加约32倍。烈度表示地震对地表及建筑物的破坏程度，受震源深度、距离、场地条件影响。",
        features: ["震级：能量释放指标", "烈度：破坏程度指标", "宁夏设防烈度VII-VIII度"]
    },
    {
        icon: "fa-chart-line",
        title: "地震波类型",
        description: "地震波分为纵波(P波)、横波(S波)和面波。P波速度最快但破坏小，S波破坏性大，预警系统利用时间差实现提前预警。",
        features: ["P波：纵波，最先到达", "S波：横波，破坏性强", "面波：造成地表震动"]
    },
    {
        icon: "fa-timeline",
        title: "宁夏历史强震",
        description: "宁夏历史上多次发生破坏性地震，1920年海原8.5级地震是中国有记录以来最大地震，造成严重灾害，是地震研究的典型案例。",
        features: ["1920年海原8.5级地震", "1739年银川-平罗8.0级地震", "1709年中卫7.0级地震"]
    }
];

// 动态生成地震知识卡片
function renderDisasterCards() {
    const grid = document.getElementById('disasterGrid');
    if (!grid) return;
    
    grid.innerHTML = earthquakeData.map(earthquake => `
        <div class="disaster-card">
            <div class="card-header">
                <i class="fas ${earthquake.icon}"></i>
                <h3>${earthquake.title}</h3>
            </div>
            <div class="card-content">
                <p>${earthquake.description}</p>
                <ul class="feature-list">
                    ${earthquake.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
                </ul>
            </div>
        </div>
    `).join('');
}

// 页面加载时执行
document.addEventListener('DOMContentLoaded', renderDisasterCards);