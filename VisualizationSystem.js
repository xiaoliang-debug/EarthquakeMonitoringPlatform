// 初始化地图
var map = L.map('map', { zoomControl: false }).setView([37.8, 106.0], 7.2);
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: '&copy; Esri'
}).addTo(map);

L.control.zoom({ position: 'topright' }).addTo(map);

// 初始化图表
var waveChart = echarts.init(document.getElementById('wave-chart'));
var seismicChart = echarts.init(document.getElementById('seismic-chart'));

// 五个市区的台站数据
const stations = {
    "石嘴山台": { 
        coords: [39.02, 106.38], vs30: 280, depth: 24, dist: 95.6, mag: 3.2, 
        fault: "贺兰山东麓断裂北段", hisMag: "8.0级(1739)", intensity: "VIII度", pga: "0.20g", 
        freqData: [0, 0, 0, 0, 0, 0, 0], city: "石嘴山市", region: "贺兰山北段",
        color: "#0091ff"
    },
    "银川台": { 
        coords: [38.47, 106.27], vs30: 220, depth: 22, dist: 80.0, mag: 3.5, 
        fault: "银川隐伏断裂", hisMag: "8.0级(1739)", intensity: "VIII度", pga: "0.20g", 
        freqData: [0, 0, 0, 1, 0, 0, 0], city: "银川市", region: "银川平原",
        color: "#0091ff"
    },
    "吴忠台": { 
        coords: [37.98, 106.20], vs30: 300, depth: 15, dist: 12.0, mag: 5.2, 
        fault: "牛首山-罗山断裂", hisMag: "6.5级", intensity: "VII度", pga: "0.10g", 
        freqData: [1, 0, 1, 2, 0, 2, 1], city: "吴忠市", region: "黄河平原",
        color: "#faad14"
    },
    "中卫台": { 
        coords: [37.51, 105.18], vs30: 450, depth: 18, dist: 45.0, mag: 4.5, 
        fault: "香山-天景山断裂", hisMag: "7.0级(1709)", intensity: "VIII度", pga: "0.15g", 
        freqData: [0, 1, 0, 1, 2, 0, 0], city: "中卫市", region: "腾格里沙漠边缘",
        color: "#faad14"
    },
    "固原台": { 
        coords: [36.01, 106.25], vs30: 250, depth: 12, dist: 5.2, mag: 6.8, 
        fault: "海原活动断裂带", hisMag: "8.5级(1920)", intensity: "VIII度", pga: "0.20g", 
        freqData: [3, 6, 2, 0, 9, 4, 2], city: "固原市", region: "南部黄土丘陵区",
        color: "#ff4d4f"
    }
};

let currentMarker = null;

// 添加标记和永久标签
Object.keys(stations).forEach(name => {
    const s = stations[name];
    const markerColor = s.color;
    
    // 创建圆形标记
    const marker = L.circleMarker(s.coords, { 
        radius: 14, 
        fillColor: markerColor, 
        color: '#fff', 
        weight: 2.5,
        fillOpacity: 0.9,
        opacity: 1
    }).addTo(map);
    
    // 创建永久标签
    const labelIcon = L.divIcon({
        className: 'label-marker',
        html: `<div class="station-label" style="border-left-color: ${markerColor};">${name}</div>`,
        iconSize: [80, 28],
        iconAnchor: [40, -15]
    });
    
    L.marker(s.coords, {
        icon: labelIcon,
        interactive: false
    }).addTo(map);
    
    // 工具提示（悬停显示）
    marker.bindTooltip(`
        <strong>${name}</strong><br>
        震级: ${s.mag}级 | 深度: ${s.depth}km<br>
        ${s.city} · ${s.region}
    `, { 
        permanent: false, 
        className: 'city-tooltip', 
        direction: 'top',
        offset: [0, -20]
    });
    
    // 优化的点击事件
    marker.on('click', () => {
        // 移除之前的选中效果
        if (currentMarker) {
            currentMarker.setStyle({ radius: 14, weight: 2.5 });
        }
        
        // 添加选中效果（放大标记）
        marker.setStyle({ radius: 18, weight: 3.5 });
        currentMarker = marker;
        
        // 添加波纹扩散动画
        const markerElement = marker._path;
        if (markerElement) {
            markerElement.classList.add('marker-click-effect');
            markerElement.classList.add('marker-glow');
            setTimeout(() => {
                markerElement.classList.remove('marker-click-effect');
                markerElement.classList.remove('marker-glow');
            }, 800);
        }
        
        // 平滑飞向选中点
        map.flyTo(s.coords, 9, { duration: 0.8 });
        
        // 加载动画
        const riskElement = document.getElementById('risk-num');
        riskElement.classList.add('loading');
        
        // 更新面板数据
        document.getElementById('city-name').innerHTML = `${name}<span style="font-size: 12px; color: #888; margin-left: 8px;">${s.city}</span>`;
        document.getElementById('v-mag').innerText = s.mag.toFixed(1);
        document.getElementById('v-depth').innerText = s.depth;
        document.getElementById('v-vs30').innerText = s.vs30 + " m/s";
        document.getElementById('v-dist').innerText = s.dist;
        document.getElementById('v-fault').innerText = s.fault;
        document.getElementById('v-his-mag').innerText = s.hisMag;
        document.getElementById('v-intensity').innerText = s.intensity;
        document.getElementById('v-pga').innerText = s.pga;
        
        // 更新微震频次图表
        updateSeismicChart(s.freqData, s.city);
        
        // 计算损伤评估
        setTimeout(() => {
            const damageRisk = calculateDamageRisk(s.mag, s.depth, s.dist, s.vs30);
            const rNum = document.getElementById('risk-num');
            rNum.innerText = damageRisk.toFixed(1);
            riskElement.classList.remove('loading');
            
            const themeColor = damageRisk > 60 ? '#ff4d4f' : (damageRisk > 30 ? '#faad14' : '#0091ff');
            rNum.style.color = themeColor;
            
            const waveEnvelope = generateWaveEnvelope(s.mag, s.depth, s.dist);
            updateWaveChart(waveEnvelope, themeColor);
            
            // 数值跳动效果
            rNum.style.transform = 'scale(1.1)';
            setTimeout(() => {
                rNum.style.transform = 'scale(1)';
            }, 200);
        }, 200);
    });
});

// 计算损伤风险指数
function calculateDamageRisk(mag, depth, dist, vs30) {
    let risk = 0;
    risk += Math.max(0, (mag - 3) * 18);
    risk += Math.max(0, (1 - depth / 30) * 12);
    risk += Math.max(0, (1 - dist / 100) * 15);
    risk += Math.max(0, (1 - vs30 / 500) * 15);
    risk += (mag > 6 ? 10 : 0);
    return Math.min(100, Math.max(0, risk));
}

// 生成地震波能量包络线
function generateWaveEnvelope(mag, depth, dist) {
    const envelope = [];
    const maxAmplitude = Math.min(1.5, (mag - 3) * 0.3 + 0.5);
    const arrivalTime = Math.max(2, Math.min(15, dist / 5 + depth / 10));
    
    for (let i = 0; i < 20; i++) {
        let value = 0;
        if (i >= arrivalTime && i < arrivalTime + 8) {
            const phase = (i - arrivalTime) / 8;
            value = maxAmplitude * Math.sin(phase * Math.PI) * (1 - Math.abs(phase - 0.5) * 0.5);
        }
        envelope.push(parseFloat((value * (mag / 5)).toFixed(2)));
    }
    return envelope;
}

// 渲染地震动包络线
function updateWaveChart(series, color) {
    waveChart.setOption({
        title: { 
            text: '预计地震动能量到达包络线', 
            textStyle: { color: '#888', fontSize: 10 }, 
            left: 'center' 
        },
        grid: { top: 25, bottom: 20, left: 25, right: 10, containLabel: true },
        tooltip: { trigger: 'axis' },
        xAxis: { 
            type: 'category', 
            data: Array.from({length: 20}, (_, i) => i+'s'), 
            axisLabel: { fontSize: 9, color: '#888' } 
        },
        yAxis: { 
            type: 'value', 
            splitLine: { show: false }, 
            axisLabel: { fontSize: 9, color: '#888' },
            name: '加速度(g)',
            nameTextStyle: { fontSize: 8, color: '#888' }
        },
        series: [{ 
            data: series, 
            type: 'line', 
            smooth: true, 
            symbol: 'circle',
            symbolSize: 4,
            lineStyle: { color: color, width: 2 }, 
            areaStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: color }, 
                    { offset: 1, color: 'transparent' }
                ]), 
                opacity: 0.3
            } 
        }]
    });
}

// 渲染微震频次图表
function updateSeismicChart(freqData, cityName) {
    let dates = [];
    for(let i=6; i>=0; i--) {
        let d = new Date(); 
        d.setDate(d.getDate() - i);
        dates.push((d.getMonth()+1) + '/' + d.getDate());
    }
    seismicChart.setOption({
        title: {
            text: cityName ? `${cityName}微震活动` : '微震活动',
            textStyle: { color: '#faad14', fontSize: 11 },
            left: 'center',
            top: 0
        },
        grid: { top: 35, bottom: 20, left: 35, right: 10, containLabel: true },
        tooltip: { trigger: 'axis' },
        xAxis: { 
            type: 'category', 
            data: dates, 
            axisLabel: { fontSize: 9, color: '#888', rotate: 30 } 
        },
        yAxis: { 
            type: 'value', 
            minInterval: 1, 
            splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } }, 
            axisLabel: { fontSize: 9, color: '#888' },
            name: '地震次数',
            nameTextStyle: { fontSize: 8, color: '#888' }
        },
        series: [{ 
            name: '频次', 
            data: freqData, 
            type: 'bar', 
            barWidth: '50%',
            itemStyle: { 
                color: '#faad14', 
                borderRadius: [4, 4, 0, 0],
                shadowColor: 'rgba(250,173,20,0.3)',
                shadowBlur: 5
            },
            label: {
                show: true,
                position: 'top',
                color: '#faad14',
                fontSize: 9
            }
        }]
    });
}

// 窗口大小调整
window.addEventListener('resize', () => { 
    waveChart.resize(); 
    seismicChart.resize(); 
});

// 初始化默认图表
updateWaveChart([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.45, 0.4, 0.35, 0.3, 0.25, 0.2, 0.15, 0.1, 0.05, 0.02, 0], '#0091ff');
updateSeismicChart([2, 3, 1, 0, 4, 2, 1], '全区平均');

console.log('宁夏地震监测系统已启动，共加载 5 个地市台站');