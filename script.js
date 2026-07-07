// script.js
document.addEventListener('DOMContentLoaded', () => {
    const giftBox = document.getElementById('gift');
    const bouquetContainer = document.getElementById('bouquet');
    const instruction = document.getElementById('instruction');
    const message = document.getElementById('message');
    const starsContainer = document.getElementById('stars');
    
    let isOpen = false;

    // Background Stars
    function createStars() {
        for (let i = 0; i < 150; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.width = `${Math.random() * 3 + 1}px`;
            star.style.height = star.style.width;
            star.style.animationDelay = `${Math.random() * 2}s`;
            star.style.animationDuration = `${Math.random() * 3 + 2}s`;
            starsContainer.appendChild(star);
        }
    }

    // SVG Bouquet Generator
    function generateSVGBouquet() {
        const ns = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute("viewBox", "0 0 200 200");
        svg.style.width = "100%";
        svg.style.height = "100%";
        svg.style.overflow = "visible";

        const stemsGroup = document.createElementNS(ns, "g");
        const flowersGroup = document.createElementNS(ns, "g");

        // Leaves wrapping the flowers
        const leaves = [
            { cx: 80, cy: 130, angle: -45 },
            { cx: 120, cy: 130, angle: 45 },
            { cx: 60, cy: 150, angle: -60 },
            { cx: 140, cy: 150, angle: 60 },
            { cx: 100, cy: 100, angle: 0 },
        ];
        
        leaves.forEach(l => {
            const leaf = document.createElementNS(ns, "path");
            leaf.setAttribute("d", "M 0 0 C -20 -25 -25 -50 0 -60 C 25 -50 20 -25 0 0");
            leaf.setAttribute("fill", "#2d5a27");
            leaf.setAttribute("transform", `translate(${l.cx}, ${l.cy}) rotate(${l.angle}) scale(0.9)`);
            stemsGroup.appendChild(leaf);
        });

        // Flowers positions and colors
        const flowerData = [
            { cx: 100, cy: 20, color: "#ff4d79", scale: 1.3, delay: 0.6 },
            { cx: 55, cy: 60, color: "#9933ff", scale: 1.1, delay: 0.4 },
            { cx: 145, cy: 60, color: "#ffaa00", scale: 1.1, delay: 0.5 },
            { cx: 30, cy: 110, color: "#ff3333", scale: 1, delay: 0.2 },
            { cx: 100, cy: 90, color: "#ffb3c6", scale: 1.4, delay: 0.3 },
            { cx: 170, cy: 110, color: "#00ccff", scale: 1, delay: 0.1 },
            { cx: 70, cy: 130, color: "#ff4d79", scale: 0.9, delay: 0 },
            { cx: 130, cy: 130, color: "#9933ff", scale: 0.9, delay: 0.1 }
        ];

        flowerData.forEach((f) => {
            // Curvy Stems
            const stem = document.createElementNS(ns, "path");
            stem.setAttribute("d", `M 100 200 Q 100 150 ${f.cx} ${f.cy}`);
            stem.setAttribute("stroke", "#4ca042");
            stem.setAttribute("stroke-width", "4");
            stem.setAttribute("stroke-linecap", "round");
            stem.setAttribute("fill", "none");
            stemsGroup.appendChild(stem);

            const flowerWrapper = document.createElementNS(ns, "g");
            flowerWrapper.setAttribute("transform", `translate(${f.cx}, ${f.cy})`);

            const flower = document.createElementNS(ns, "g");
            flower.style.transformOrigin = "0px 0px";
            flower.style.setProperty('--scale', f.scale);
            flower.classList.add('svg-flower');
            flower.style.animation = `popIn 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${f.delay + 0.5}s forwards`;
            
            // 8 Petals
            for(let i=0; i<8; i++) {
                const petal = document.createElementNS(ns, "ellipse");
                petal.setAttribute("cx", "0");
                petal.setAttribute("cy", "-14");
                petal.setAttribute("rx", "8");
                petal.setAttribute("ry", "20");
                petal.setAttribute("fill", f.color);
                petal.setAttribute("transform", `rotate(${i * 45})`);
                flower.appendChild(petal);
            }
            
            // Center
            const center = document.createElementNS(ns, "circle");
            center.setAttribute("cx", "0");
            center.setAttribute("cy", "0");
            center.setAttribute("r", "8");
            center.setAttribute("fill", "#ffea00");
            flower.appendChild(center);

            flowerWrapper.appendChild(flower);
            flowersGroup.appendChild(flowerWrapper);
        });

        svg.appendChild(stemsGroup);
        svg.appendChild(flowersGroup);
        return svg;
    }

    createStars();
    bouquetContainer.appendChild(generateSVGBouquet());

    // Confetti Sparkles
    function createSparkles(x, y) {
        for (let i = 0; i < 50; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            const dx = (Math.random() - 0.5) * 400;
            const dy = (Math.random() - 0.5) * 400 - 150;
            
            sparkle.style.left = `${x}px`;
            sparkle.style.top = `${y}px`;
            sparkle.style.setProperty('--dx', `${dx}px`);
            sparkle.style.setProperty('--dy', `${dy}px`);
            
            // Random vibrant colors
            const colors = ['#ff4d79', '#ffd700', '#00ccff', '#9933ff', '#ff3333'];
            sparkle.style.color = colors[Math.floor(Math.random() * colors.length)];
            sparkle.style.backgroundColor = "currentColor";
            
            document.body.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 1000);
        }
    }

    giftBox.addEventListener('click', (e) => {
        if (isOpen) return;
        isOpen = true;

        const rect = giftBox.getBoundingClientRect();
        createSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2);

        giftBox.classList.add('open');
        bouquetContainer.classList.add('show');
        instruction.style.opacity = '0';
        
        setTimeout(() => {
            message.classList.add('show');
            setInterval(() => {
                const bx = rect.left + rect.width / 2 + (Math.random() - 0.5) * 300;
                const by = rect.top + (Math.random() - 0.5) * 300 - 150;
                createSparkles(bx, by);
            }, 1000);
        }, 1800);
    });
});
