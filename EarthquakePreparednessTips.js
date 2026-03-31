// 防震建议数据
const adviceData = [
    {
        title: "震前预防 · 未雨绸缪",
        subtitle: "做好日常准备，降低地震风险",
        icon: "fa-shield-housed",
        items: [
            { icon: "fa-house", title: "加固房屋结构", desc: "检查房屋抗震能力，加固墙体、梁柱，清理阳台杂物，避免高空坠物。" },
            { icon: "fa-kit-medical", title: "准备应急物资", desc: "储备饮用水、干粮、手电筒、急救包、口哨等应急物品，放在易取位置。" },
            { icon: "fa-people-group", title: "制定家庭预案", desc: "确定家庭避险位置和疏散路线，约定震后集合地点，定期进行演练。" },
            { icon: "fa-mobile-screen", title: "开启手机预警", desc: "下载地震预警APP，开启手机地震预警功能，确保及时接收预警信息。" },
            { icon: "fa-chalkboard-user", title: "学习防震知识", desc: "了解地震基本知识，掌握“伏地、遮挡、抓牢”等避险原则。" }
        ],
        badge: "宁夏地震局 · 防震减灾中心 指导"
    },
    {
        title: "震时避险 · 科学应对",
        subtitle: "保持冷静，采取正确避险姿势",
        icon: "fa-bolt",
        items: [
            { icon: "fa-bed", title: "室内避险", desc: "迅速躲避到坚固的桌子下、墙角处，保护头部，远离窗户、吊灯等危险物。" },
            { icon: "fa-tree", title: "室外避险", desc: "远离建筑物、电线杆、广告牌，到开阔地带蹲下，保护头部。" },
            { icon: "fa-car", title: "行车避险", desc: "在安全地带靠边停车，避开桥梁、隧道、高架桥，留在车内直到震动停止。" },
            { icon: "fa-elevator", title: "禁用电梯", desc: "地震时切勿使用电梯，应从楼梯撤离。如已进入电梯，迅速按下所有楼层按钮离开。" },
            { icon: "fa-hand-fist", title: "伏地抓牢", desc: "牢记“伏地、遮挡、抓牢”原则，保持低头姿势，用双臂保护头颈。" }
        ],
        badge: "牢记：保持冷静，科学避险"
    },
    {
        title: "震后自救 · 互救互助",
        subtitle: "震后安全第一，科学开展救援",
        icon: "fa-hand-holding-heart",
        items: [
            { icon: "fa-person-walking-arrow-right", title: "有序撤离", desc: "震后迅速撤离到安全地带，注意余震风险，听从指挥有序疏散。" },
            { icon: "fa-hand", title: "互救原则", desc: "先救人后救物，先救近处后救远处，先救易救者，注意保护伤者。" },
            { icon: "fa-fire-extinguisher", title: "排除隐患", desc: "检查燃气、水电设施，如有泄漏立即关闭阀门并开窗通风，防止次生灾害。" },
            { icon: "fa-tower-broadcast", title: "关注官方信息", desc: "通过官方渠道获取灾情信息和应急指令，不信谣不传谣。" },
            { icon: "fa-heart", title: "心理疏导", desc: "关注自己和他人心理健康，必要时寻求专业心理援助。" }
        ],
        badge: "震后注意事项：警惕余震，注意卫生防疫"
    }
];

// 动态生成建议卡片
function renderAdviceCards() {
    const wrapper = document.getElementById('adviceWrapper');
    if (!wrapper) return;
    
    wrapper.innerHTML = adviceData.map(advice => `
        <div class="advice-card">
            <div class="card-title">
                <h2><i class="fas ${advice.icon}"></i> ${advice.title}</h2>
                <p>${advice.subtitle}</p>
            </div>
            <ul class="advice-list">
                ${advice.items.map(item => `
                    <li>
                        <i class="fas ${item.icon}"></i>
                        <div>
                            <strong>${item.title}</strong>
                            <span>${item.desc}</span>
                        </div>
                    </li>
                `).join('')}
            </ul>
            <div class="badge">${advice.badge}</div>
        </div>
    `).join('');
}

// 页面加载时执行
document.addEventListener('DOMContentLoaded', renderAdviceCards);