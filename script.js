// Material Flow Map Data
const materialFlowData = {
    nodes: [
        { id: 'manufacturing', x: 50, y: 20, label: 'Manufacturing', waste: ['metal', 'plastic', 'organic'] },
        { id: 'retail', x: 20, y: 50, label: 'Retail', waste: ['paper', 'plastic', 'textile'] },
        { id: 'food', x: 80, y: 50, label: 'Food & Beverage', waste: ['organic', 'plastic'] },
        { id: 'construction', x: 50, y: 80, label: 'Construction', waste: ['metal', 'other'] },
        { id: 'recycling', x: 50, y: 50, label: 'Recycling Hub', waste: [] }
    ],
    connections: [
        { from: 'manufacturing', to: 'recycling', material: 'metal' },
        { from: 'retail', to: 'recycling', material: 'paper' },
        { from: 'food', to: 'recycling', material: 'organic' },
        { from: 'construction', to: 'recycling', material: 'metal' },
        { from: 'recycling', to: 'manufacturing', material: 'metal' },
        { from: 'recycling', to: 'retail', material: 'paper' }
    ]
};

// Partnership Matching Data
const partnershipDatabase = [
    { id: 1, name: 'GreenTech Manufacturing', type: 'manufacturing', offers: ['metal', 'plastic'], needs: ['organic'], location: 'New York' },
    { id: 2, name: 'EcoRetail Solutions', type: 'retail', offers: ['paper', 'textile'], needs: ['plastic'], location: 'California' },
    { id: 3, name: 'Sustainable Foods Co', type: 'food', offers: ['organic'], needs: ['paper', 'plastic'], location: 'Texas' },
    { id: 4, name: 'BuildGreen Construction', type: 'construction', offers: ['metal', 'other'], needs: ['plastic'], location: 'Florida' },
    { id: 5, name: 'TechWaste Solutions', type: 'technology', offers: ['electronic'], needs: ['metal', 'plastic'], location: 'Washington' },
    { id: 6, name: 'Organic Materials Inc', type: 'manufacturing', offers: ['organic'], needs: ['metal'], location: 'Oregon' },
    { id: 7, name: 'PaperCycle Industries', type: 'manufacturing', offers: ['paper'], needs: ['organic', 'plastic'], location: 'Illinois' },
    { id: 8, name: 'MetalReclaim Corp', type: 'manufacturing', offers: ['metal'], needs: ['electronic', 'other'], location: 'Ohio' }
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initMaterialFlowMap();
    initInteractiveFlowMap();
    initPartnershipMatching();
    animateStats();
    setupSmoothScrolling();
});

// Initialize Hero Material Flow Map
function initMaterialFlowMap() {
    const container = document.getElementById('material-flow-map');
    if (!container) return;

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'flow-svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

    // Draw connections
    materialFlowData.connections.forEach(conn => {
        const fromNode = materialFlowData.nodes.find(n => n.id === conn.from);
        const toNode = materialFlowData.nodes.find(n => n.id === conn.to);
        
        if (fromNode && toNode) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', fromNode.x);
            line.setAttribute('y1', fromNode.y);
            line.setAttribute('x2', toNode.x);
            line.setAttribute('y2', toNode.y);
            line.setAttribute('class', 'flow-connection');
            line.setAttribute('stroke', '#0097A7');
            line.setAttribute('stroke-width', '0.5');
            svg.appendChild(line);
        }
    });

    // Draw nodes
    materialFlowData.nodes.forEach(node => {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', node.x);
        circle.setAttribute('cy', node.y);
        circle.setAttribute('r', node.id === 'recycling' ? '8' : '5');
        circle.setAttribute('class', 'flow-node');
        circle.setAttribute('fill', node.id === 'recycling' ? '#FF8F00' : '#0097A7');
        circle.setAttribute('stroke', '#FF8F00');
        circle.setAttribute('stroke-width', '0.5');
        
        // Add hover effect
        circle.addEventListener('mouseenter', () => {
            showNodeInfo(node);
        });
        
        svg.appendChild(circle);

        // Add labels
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', node.x);
        text.setAttribute('y', node.y + (node.id === 'recycling' ? 12 : 8));
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '2.5');
        text.setAttribute('fill', '#FF8F00');
        text.textContent = node.label;
        svg.appendChild(text);
    });

    container.appendChild(svg);
}

// Initialize Interactive Flow Map
function initInteractiveFlowMap() {
    const container = document.getElementById('interactive-flow-map');
    if (!container) return;

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'flow-svg');
    svg.setAttribute('viewBox', '0 0 800 500');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

    // Create interactive nodes with better positioning
    const interactiveNodes = [
        { id: 'node1', x: 150, y: 100, label: 'Manufacturing', color: '#0097A7', waste: ['Metal', 'Plastic'] },
        { id: 'node2', x: 400, y: 100, label: 'Retail', color: '#0097A7', waste: ['Paper', 'Textile'] },
        { id: 'node3', x: 650, y: 100, label: 'Food & Beverage', color: '#0097A7', waste: ['Organic'] },
        { id: 'node4', x: 150, y: 300, label: 'Construction', color: '#0097A7', waste: ['Metal', 'Concrete'] },
        { id: 'node5', x: 400, y: 300, label: 'Recycling Hub', color: '#FF8F00', waste: [] },
        { id: 'node6', x: 650, y: 300, label: 'Technology', color: '#0097A7', waste: ['Electronic'] }
    ];

    // Draw connections with animation
    const connections = [
        { from: interactiveNodes[0], to: interactiveNodes[4] },
        { from: interactiveNodes[1], to: interactiveNodes[4] },
        { from: interactiveNodes[2], to: interactiveNodes[4] },
        { from: interactiveNodes[3], to: interactiveNodes[4] },
        { from: interactiveNodes[5], to: interactiveNodes[4] },
        { from: interactiveNodes[4], to: interactiveNodes[0] },
        { from: interactiveNodes[4], to: interactiveNodes[1] }
    ];

    connections.forEach((conn, index) => {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        path.setAttribute('x1', conn.from.x);
        path.setAttribute('y1', conn.from.y);
        path.setAttribute('x2', conn.to.x);
        path.setAttribute('y2', conn.to.y);
        path.setAttribute('class', 'flow-connection');
        path.setAttribute('stroke', '#0097A7');
        path.setAttribute('stroke-width', '3');
        path.setAttribute('opacity', '0.6');
        path.style.animationDelay = `${index * 0.2}s`;
        svg.appendChild(path);
    });

    // Draw interactive nodes
    interactiveNodes.forEach(node => {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', node.x);
        circle.setAttribute('cy', node.y);
        circle.setAttribute('r', node.id === 'node5' ? '30' : '25');
        circle.setAttribute('class', 'flow-node');
        circle.setAttribute('fill', node.color);
        circle.setAttribute('stroke', '#FF8F00');
        circle.setAttribute('stroke-width', '3');
        circle.style.cursor = 'pointer';
        
        circle.addEventListener('mouseenter', () => {
            circle.setAttribute('r', node.id === 'node5' ? '35' : '30');
            showInteractiveNodeInfo(node);
        });
        
        circle.addEventListener('mouseleave', () => {
            circle.setAttribute('r', node.id === 'node5' ? '30' : '25');
            hideNodeInfo();
        });
        
        group.appendChild(circle);

        // Add labels
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', node.x);
        text.setAttribute('y', node.y + 45);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '14');
        text.setAttribute('fill', '#FF8F00');
        text.setAttribute('font-weight', 'bold');
        text.textContent = node.label;
        group.appendChild(text);

        svg.appendChild(group);
    });

    container.appendChild(svg);
}

// Show node information
function showNodeInfo(node) {
    // Create or update info tooltip
    let tooltip = document.getElementById('flow-tooltip');
    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.id = 'flow-tooltip';
        tooltip.style.cssText = `
            position: absolute;
            background: rgba(109, 76, 65, 0.95);
            color: #FF8F00;
            padding: 15px;
            border-radius: 10px;
            border: 2px solid #0097A7;
            pointer-events: none;
            z-index: 1000;
            max-width: 200px;
        `;
        document.body.appendChild(tooltip);
    }
    
    tooltip.innerHTML = `
        <strong>${node.label}</strong><br>
        ${node.waste.length > 0 ? `Waste: ${node.waste.join(', ')}` : 'Central Hub'}
    `;
}

function showInteractiveNodeInfo(node) {
    let tooltip = document.getElementById('flow-tooltip');
    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.id = 'flow-tooltip';
        tooltip.style.cssText = `
            position: absolute;
            background: rgba(109, 76, 65, 0.95);
            color: #FF8F00;
            padding: 15px;
            border-radius: 10px;
            border: 2px solid #0097A7;
            pointer-events: none;
            z-index: 1000;
            max-width: 250px;
        `;
        document.body.appendChild(tooltip);
    }
    
    tooltip.innerHTML = `
        <strong>${node.label}</strong><br>
        ${node.waste.length > 0 ? `Materials: ${node.waste.join(', ')}` : 'Central Processing Hub'}
    `;
}

function hideNodeInfo() {
    const tooltip = document.getElementById('flow-tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// Update tooltip position on mouse move
document.addEventListener('mousemove', (e) => {
    const tooltip = document.getElementById('flow-tooltip');
    if (tooltip) {
        tooltip.style.left = (e.pageX + 10) + 'px';
        tooltip.style.top = (e.pageY + 10) + 'px';
    }
});

// Initialize Partnership Matching
function initPartnershipMatching() {
    const form = document.getElementById('partnership-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        findMatches();
    });
}

// Find Partnership Matches
function findMatches() {
    const businessType = document.getElementById('business-type').value;
    const wasteType = document.getElementById('waste-type').value;
    const matchType = document.getElementById('match-type').value;

    if (!businessType || !wasteType || !matchType) {
        alert('Please fill in all fields');
        return;
    }

    const resultsContainer = document.getElementById('matching-results');
    resultsContainer.innerHTML = '<div class="loading text-center p-4"><i class="fas fa-spinner fa-spin fa-2x"></i><p class="mt-3">Finding matches...</p></div>';

    // Simulate API call delay
    setTimeout(() => {
        const matches = findMatchingPartners(businessType, wasteType, matchType);
        displayMatches(matches);
    }, 1000);
}

// Find Matching Partners Algorithm
function findMatchingPartners(businessType, wasteType, matchType) {
    let matches = [];

    partnershipDatabase.forEach(partner => {
        let score = 0;
        let matchReasons = [];

        // Business type match
        if (partner.type === businessType) {
            score += 2;
            matchReasons.push('Same industry');
        }

        // Waste type matching
        if (matchType === 'offer') {
            // User wants to offer waste, find partners who need it
            if (partner.needs.includes(wasteType)) {
                score += 5;
                matchReasons.push(`Needs ${wasteType}`);
            }
            if (partner.offers.includes(wasteType)) {
                score += 1;
                matchReasons.push('Similar waste stream');
            }
        } else if (matchType === 'need') {
            // User needs resources, find partners who offer it
            if (partner.offers.includes(wasteType)) {
                score += 5;
                matchReasons.push(`Offers ${wasteType}`);
            }
            if (partner.needs.includes(wasteType)) {
                score += 1;
                matchReasons.push('Similar needs');
            }
        } else if (matchType === 'both') {
            // User wants both
            if (partner.needs.includes(wasteType) || partner.offers.includes(wasteType)) {
                score += 4;
                matchReasons.push(`Compatible with ${wasteType}`);
            }
        }

        if (score > 0) {
            matches.push({
                ...partner,
                score,
                matchReasons
            });
        }
    });

    // Sort by score (highest first)
    matches.sort((a, b) => b.score - a.score);
    
    // Return top 5 matches
    return matches.slice(0, 5);
}

// Display Matches
function displayMatches(matches) {
    const resultsContainer = document.getElementById('matching-results');
    
    if (matches.length === 0) {
        resultsContainer.innerHTML = `
            <div class="results-placeholder">
                <i class="fas fa-search fa-3x mb-3"></i>
                <h4>No Matches Found</h4>
                <p>Try adjusting your search criteria to find more partners.</p>
            </div>
        `;
        return;
    }

    let html = '<h4 class="mb-4" style="color: #FF8F00;">Found ' + matches.length + ' Potential Partner(s)</h4>';
    
    matches.forEach(match => {
        const matchPercentage = Math.min(100, (match.score / 7) * 100);
        html += `
            <div class="match-result-item">
                <h5>${match.name}</h5>
                <p><i class="fas fa-building me-2"></i>${match.type.charAt(0).toUpperCase() + match.type.slice(1)}</p>
                <p><i class="fas fa-map-marker-alt me-2"></i>${match.location}</p>
                <p><strong>Offers:</strong> ${match.offers.join(', ') || 'None'}</p>
                <p><strong>Needs:</strong> ${match.needs.join(', ') || 'None'}</p>
                <div class="match-badge" style="background: linear-gradient(90deg, #0097A7 ${matchPercentage}%, #6D4C41 ${matchPercentage}%);">
                    ${Math.round(matchPercentage)}% Match
                </div>
                <div class="mt-2">
                    ${match.matchReasons.map(reason => `<small class="badge bg-secondary me-1">${reason}</small>`).join('')}
                </div>
            </div>
        `;
    });

    resultsContainer.innerHTML = html;
}

// Animate Statistics
function animateStats() {
    const stats = [
        { id: 'business-count', target: 1247, duration: 2000 },
        { id: 'exchange-count', target: 3421, duration: 2000 },
        { id: 'waste-reduced', target: 8567, duration: 2000 },
        { id: 'partnerships-count', target: 892, duration: 2000 }
    ];

    stats.forEach(stat => {
        const element = document.getElementById(stat.id);
        if (!element) return;

        let current = 0;
        const increment = stat.target / (stat.duration / 16); // 60fps
        const timer = setInterval(() => {
            current += increment;
            if (current >= stat.target) {
                current = stat.target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current).toLocaleString();
        }, 16);
    });
}

// Setup Smooth Scrolling
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add scroll animations
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.flow-stat, .feature-box, .match-result-item');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.flow-stat, .feature-box, .match-result-item');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
});

