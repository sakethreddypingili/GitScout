/**
 * Utility functions for data transformation
 */

/**
 * Sorts repositories based on the given type
 * @param {Array} repos 
 * @param {string} type - 'stars', 'forks', 'updated'
 * @returns {Array}
 */
export function sortRepositories(repos, type) {
    const sorted = [...repos];
    
    switch (type) {
        case 'stars':
            return sorted.sort((a, b) => b.stargazers_count - a.stargazers_count);
        case 'forks':
            return sorted.sort((a, b) => b.forks_count - a.forks_count);
        case 'updated':
            return sorted.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
        default:
            return sorted;
    }
}

/**
 * Calculates language statistics from repositories
 * @param {Array} repos 
 * @returns {Array} - Array of { label: string, value: number, color: string }
 */
export function calculateLanguageStats(repos) {
    const counts = {};
    let total = 0;

    repos.forEach(repo => {
        if (repo.language) {
            counts[repo.language] = (counts[repo.language] || 0) + 1;
            total++;
        }
    });

    if (total === 0) return [];

    // Convert to array and sort
    const sortedLangs = Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .map(([label, value]) => ({
            label,
            value: (value / total) * 100,
            count: value
        }));

    // Keep top 5, group rest as "Other"
    if (sortedLangs.length > 5) {
        const top5 = sortedLangs.slice(0, 5);
        const others = sortedLangs.slice(5);
        const otherValue = others.reduce((acc, curr) => acc + curr.value, 0);
        const otherCount = others.reduce((acc, curr) => acc + curr.count, 0);

        top5.push({
            label: 'Other',
            value: otherValue,
            count: otherCount
        });
        
        return top5;
    }

    return sortedLangs;
}

/**
 * Formats a date string into "Joined MMM DD, YYYY"
 * @param {string} dateString 
 * @returns {string}
 */
export function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

/**
 * Simple HTML escape to prevent XSS
 * @param {string} str 
 * @returns {string}
 */
export function escapeHTML(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/**
 * Generates a consistent color for a language string
 * @param {string} lang 
 * @returns {string}
 */
export function getLanguageColor(lang) {
    const colors = {
        'JavaScript': '#fbbf24', // Vibrant modern amber
        'TypeScript': '#3b82f6', // Vivid cobalt blue
        'HTML': '#f97316',       // Sunset orange
        'CSS': '#a855f7',        // Rich neon purple
        'Python': '#06b6d4',      // Bright cyan
        'Java': '#ec4899',        // Hot pink
        'C++': '#f43f5e',         // Bright rose red
        'C#': '#10b981',         // Emerald green
        'PHP': '#6366f1',         // Modern indigo
        'Ruby': '#e11d48',        // Crimson red
        'Go': '#00b5e2',          // Sky cyan
        'Swift': '#ff5a00',       // Vivid safety orange
        'Rust': '#ea580c',        // Burnished orange
        'Other': '#64748b'        // Cool slate
    };
    
    if (colors[lang]) return colors[lang];
    
    // Hash string to generate a catchy, bright, cohesive HSL color
    let hash = 0;
    for (let i = 0; i < lang.length; i++) {
        hash = lang.charCodeAt(i) + ((hash << 5) - hash);
    }
    const h = Math.abs(hash % 360);
    return `hsl(${h}, 80%, 55%)`;
}
