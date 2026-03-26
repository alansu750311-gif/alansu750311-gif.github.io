const storyNodes = {
    start: {
        title: "第一章：轉角",
        text: "開學第一天，你因為睡過頭正咬著吐司狂奔去學校。突然，在轉角處你撞到了一個人！",
        choices: [
            { text: "伸手拉對方一把", target: "node2" },
            { text: "趕緊道歉並繼續跑", target: "node3" }
        ]
    },
    node2: {
        title: "第二章：高冷學霸",
        text: "你把對方拉了起來，才發現是班上的高冷學霸。他拍了拍衣服，看著你說：『下次小心點。』",
        choices: [
            { text: "遞給他一塊備用吐司", target: "node4" },
            { text: "害羞地道歉並跑走", target: "node5" },
            { text: "理直氣壯：『你走路也不看路！』", target: "end3" } // 提供3個選項
        ]
    },
    node3: {
        title: "第二章：神秘轉學生",
        text: "你一路狂奔到了教室，剛坐下就發現剛剛撞到的人也走進了教室，原來是剛轉來的神秘轉學生。老師剛好讓他坐在你旁邊。",
        choices: [
            { text: "主動搭話：『剛剛不好意思！』", target: "node6" },
            { text: "假裝不認識，一直看窗外", target: "node7" },
            { text: "盯著他看直到他發現", target: "node6" } // 提供3個選項
        ]
    },
    node4: {
        title: "第三章：意外的展開",
        text: "學霸愣了一下，接過吐司咬了一口，嘴角微微上揚：『還挺好吃的。』",
        choices: [
            { text: "『放學要不要一起去吃那家有名的甜點店？』", target: "end1" },
            { text: "『那就當作賠禮吧！』然後趕緊進教室", target: "end2" }
        ]
    },
    node5: {
        title: "第三章：放學後的堵截",
        text: "你滿臉通紅地跑回教室，結果整天都心神不寧。放學時，他在校門口堵住了你。",
        choices: [
            { text: "低著頭說：『對不起！早上撞到你！』", target: "end2" },
            { text: "太緊張了，轉身就往另一邊跑", target: "end3" }
        ]
    },
    node6: {
        title: "第三章：破冰",
        text: "轉學生笑了一下：『沒事，你跑得挺快的。對了，這題數學你會嗎？』",
        choices: [
            { text: "熱心教他，雖然自己也不太會", target: "end1" },
            { text: "冷淡地說：『我也考不及格。』", target: "end2" }
        ]
    },
    node7: {
        title: "第三章：失物招領",
        text: "他走到座位旁，突然輕輕敲了敲你的桌子：『同學，你的學生證剛剛掉在我那裡了。』",
        choices: [
            { text: "紅著臉道謝接過來", target: "end1" },
            { text: "快速搶過來然後趴在桌上裝死", target: "end3" }
        ]
    },
    end1: {
        title: "結局：【命運的邂逅】",
        text: "你們因為這個意外結下了不解之緣，從此一起度過了充滿粉紅泡泡的高中生活！這絕對是青春最美好的展開。",
        choices: []
    },
    end2: {
        title: "結局：【平淡的日常】",
        text: "雖然有一個特別的開局，但你們最終還是成為了普通的同班同學。或許未來的某一天，還有機會擦出火花？",
        choices: []
    },
    end3: {
        title: "結局：【社死現場】",
        text: "太尷尬了！你決定接下來的高中三年都要在這個人面前繞道走，成為了校園裡來無影去無蹤的忍者傳說。",
        choices: []
    }
};

const titleElement = document.getElementById('story-title');
const textElement = document.getElementById('story-text');
const choicesContainer = document.getElementById('choices-container');
const restartBtn = document.getElementById('restart-btn');
const cardElement = document.getElementById('game-screen');

function startGame() {
    renderNode('start');
}

function renderNode(nodeId) {
    const node = storyNodes[nodeId];
    
    // 觸發動畫效果
    cardElement.style.animation = 'none';
    cardElement.offsetHeight; // 觸發重繪
    cardElement.style.animation = 'fadeIn 0.5s ease-in-out';
    
    titleElement.textContent = node.title;
    textElement.textContent = node.text;
    
    // 清空舊選項的按鈕
    choicesContainer.innerHTML = '';
    
    if (node.choices.length > 0) {
        // 如果有選項，則渲染選項按鈕
        node.choices.forEach(choice => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.textContent = choice.text;
            button.onclick = () => renderNode(choice.target);
            choicesContainer.appendChild(button);
        });
        restartBtn.classList.add('hidden');
    } else {
        // 沒有選項，代表到達結局
        restartBtn.classList.remove('hidden');
    }
}
