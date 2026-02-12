// blessing.js - 核心逻辑，简洁高效

// 配置区域（与Python版本一致）
const WORDS = [
    "未来可期！",
    "顺遂无虞，皆得所愿！",
    "天天开心！",
    "好运加成！",
    "冬凉添衣",
    "烦恼消失",
    "至若春和景明",
    "元气满满！",
    "新年快乐！",
    "梦想成真！"
];

const COLORS = [
    {bg: "#5BF1CE", fg: "rgba(0,4,11,0.73)"}, // 亮蓝
    {bg: "#BBDEFB", fg: "rgba(0,3,8,0.74)"}, // 深蓝
    {bg: "#FF79B5", fg: "#F2F4F6"}, // 高级灰
    {bg: "#8495F8", fg: "#F5F1F2"}, // 靛蓝
    {bg: "#4facfe", fg: "rgba(0,11,11,0.73)"}, // 青色
];

// 堆叠区域设置
const AREA_X_START = 100;
const AREA_Y_START = 100;
const AREA_X_END = window.innerWidth - 200;
const AREA_Y_END = window.innerHeight - 100;

// 全局变量
let windowList = [];
let isGenerating = false;

// 核心功能：开始生成
function startGeneration() {
    if (isGenerating) return;
    isGenerating = true;

    const count = 30; // 生成数量

    for (let i = 0; i < count; i++) {
        const text = WORDS[i % WORDS.length];
        const color = COLORS[i % COLORS.length];
        const delay = i * 100;

        setTimeout(() => createPopup(text, color.bg, color.fg), delay);
    }

    setTimeout(() => { isGenerating = false; }, count * 100);
}

// 创建单个弹窗
function createPopup(text, bgColor, fgColor) {
    const popup = document.createElement('div');
    popup.className = 'popup';
    popup.textContent = text;
    popup.style.backgroundColor = bgColor;
    popup.style.color = fgColor;

    // 随机位置（在指定区域内）
    const randX = Math.random() * (AREA_X_END - AREA_X_START) + AREA_X_START;
    const randY = Math.random() * (AREA_Y_END - AREA_Y_START) + AREA_Y_START;
    popup.style.left = randX + 'px';
    popup.style.top = randY + 'px';

    // 点击关闭
    popup.addEventListener('click', function() {
        closeSingle(popup);
    });

    document.body.appendChild(popup);
    windowList.push(popup);
}

// 关闭单个弹窗
function closeSingle(popup) {
    const index = windowList.indexOf(popup);
    if (index > -1) {
        windowList.splice(index, 1);
    }
    popup.remove();
}

// 清空所有
function clearAll() {
    windowList.forEach(popup => popup.remove());
    windowList = [];
}

// 事件绑定
document.getElementById('genBtn').addEventListener('click', startGeneration);
document.getElementById('clearBtn').addEventListener('click', clearAll);

// 移动端适配：调整区域范围
window.addEventListener('resize', function() {
    const newAreaXEnd = window.innerWidth - 200;
    const newAreaYEnd = window.innerHeight - 100;
    AREA_X_END = newAreaXEnd;
    AREA_Y_END = newAreaYEnd;
});
