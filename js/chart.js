/**
 * Custom SVG Donut Chart module - Hyper Premium Version
 */
import { getLanguageColor } from './utils.js';

/**
 * Renders a hyper-animated donut chart using SVG circles
 * @param {Array} data - Array of { label: string, value: number }
 * @param {string} containerId 
 */
export function renderDonutChart(data, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    if (!data || data.length === 0) {
        container.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: var(--text-dim);">
                <i data-lucide="bar-chart-3" size="48" style="margin-bottom: 1rem; opacity: 0.5;"></i>
                <p style="font-weight: 700;">No language data available.</p>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
        return;
    }

    const size = 260;
    const center = size / 2;
    const radius = 95;
    const strokeWidth = 36;
    const circumference = 2 * Math.PI * radius;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.setAttribute("viewBox", `0 0 ${size} ${size}`);
    svg.style.overflow = "visible";

    // Add a glowing filter
    const defs = document.createElementNS(svgNS, "defs");
    const filter = document.createElementNS(svgNS, "filter");
    filter.setAttribute("id", "glow");
    filter.innerHTML = `
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
        </feMerge>
    `;
    defs.appendChild(filter);
    svg.appendChild(defs);

    let currentOffset = 0;

    data.forEach((stat, index) => {
        const sliceGroup = document.createElementNS(svgNS, "g");
        sliceGroup.setAttribute("style", `filter: url(#glow); transition: transform 0.3s ease;`);
        sliceGroup.setAttribute("onmouseover", "this.style.transform='scale(1.05)'");
        sliceGroup.setAttribute("onmouseout", "this.style.transform='scale(1)'");

        const slice = document.createElementNS(svgNS, "circle");
        const dashValue = (stat.value / 100) * circumference;
        
        slice.setAttribute("cx", center);
        slice.setAttribute("cy", center);
        slice.setAttribute("r", radius);
        slice.setAttribute("fill", "transparent");
        slice.setAttribute("stroke", getLanguageColor(stat.label));
        slice.setAttribute("stroke-width", strokeWidth);
        slice.setAttribute("stroke-dasharray", `${dashValue} ${circumference}`);
        
        // Initial offset for animation
        slice.setAttribute("stroke-dashoffset", -currentOffset);
        
        // Rotates the circle so it starts from the top
        slice.setAttribute("transform", `rotate(-90 ${center} ${center})`);
        
        // Premium Entrance Animation
        const animate = document.createElementNS(svgNS, "animate");
        animate.setAttribute("attributeName", "stroke-dashoffset");
        animate.setAttribute("from", circumference - currentOffset);
        animate.setAttribute("to", -currentOffset);
        animate.setAttribute("dur", "1.5s");
        animate.setAttribute("begin", `${index * 150}ms`);
        animate.setAttribute("fill", "freeze");
        animate.setAttribute("calcMode", "spline");
        animate.setAttribute("keySplines", "0.16, 1, 0.3, 1");
        animate.setAttribute("keyTimes", "0; 1");
        
        slice.appendChild(animate);
        sliceGroup.appendChild(slice);
        svg.appendChild(sliceGroup);
        
        currentOffset += dashValue;
    });

    // Add refined center text (Total Repos)
    const totalCount = data.reduce((acc, curr) => acc + curr.count, 0);
    const textGroup = document.createElementNS(svgNS, "g");
    
    const countText = document.createElementNS(svgNS, "text");
    countText.setAttribute("x", center);
    countText.setAttribute("y", center);
    countText.setAttribute("text-anchor", "middle");
    countText.setAttribute("fill", "var(--text-main)");
    countText.setAttribute("style", "font-size: 32px; font-weight: 800; letter-spacing: -0.05em;");
    countText.textContent = totalCount;

    const labelText = document.createElementNS(svgNS, "text");
    labelText.setAttribute("x", center);
    labelText.setAttribute("y", center + 25);
    labelText.setAttribute("text-anchor", "middle");
    labelText.setAttribute("fill", "var(--primary)");
    labelText.setAttribute("style", "font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em;");
    labelText.textContent = "Repositories";
    
    textGroup.appendChild(countText);
    textGroup.appendChild(labelText);
    svg.appendChild(textGroup);
    
    container.appendChild(svg);
}
