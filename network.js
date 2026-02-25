// Initialize Network View with Canvas
function initNetwork() {
    canvas = document.getElementById('network-canvas');
    if (!canvas) return;
    
    ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        layoutNodes();
        drawNetwork();
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    layoutNodes();
    canvas.addEventListener('click', handleNetworkClick);
    canvas.addEventListener('mousemove', handleNetworkHover);
    drawNetwork();
}

function layoutNodes() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(canvas.width, canvas.height) * 0.35;
    
    nodes = organizations.map((org, index) => {
        const angle = (index / organizations.length) * 2 * Math.PI;
        return {
            ...org,
            x: centerX + Math.cos(angle) * radius,
            y: centerY + Math.sin(angle) * radius,
            radius: org.type.includes('Funder') ? 30 : 25
        };
    });
}

function drawNetwork() {
    if (!ctx || !canvas) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw connections with varying widths for strength
    nodes.forEach(node => {
        node.partners.forEach(p => {
            const partner = nodes.find(n => n.id === p.id);
            if (partner && p.id > node.id) {
                const weight = p.strength === 'strong' ? 6 : p.strength === 'medium' ? 4 : 2;
                const color = p.strength === 'strong' ? '#2ecc71' : p.strength === 'medium' ? '#f39c12' : '#e74c3c';
                
                ctx.strokeStyle = color;
                ctx.lineWidth = weight;
                ctx.beginPath();
                ctx.moveTo(node.x, node.y);
                ctx.lineTo(partner.x, partner.y);
                ctx.stroke();
            }
        });
    });
    
    // Draw nodes
    nodes.forEach(node => {
        const isHovered = hoveredNode && hoveredNode.id === node.id;
        const isSelected = currentOrg && currentOrg.id === node.id;
        
        ctx.fillStyle = colors.faith;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, 2 * Math.PI);
        ctx.fill();
        
        if (isHovered || isSelected) {
            ctx.strokeStyle = isSelected ? '#2c3e50' : '#667eea';
            ctx.lineWidth = 3;
            ctx.stroke();
        }
        
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node.avatar, node.x, node.y);
        
        ctx.fillStyle = '#2c3e50';
        ctx.font = '11px Arial';
        const lines = node.name.split(' ');
        lines.forEach((line, i) => {
            ctx.fillText(line, node.x, node.y + node.radius + 15 + (i * 12));
        });
    });
}

function handleNetworkClick(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const clickedNode = nodes.find(node => {
        const dx = x - node.x;
        const dy = y - node.y;
        return Math.sqrt(dx * dx + dy * dy) <= node.radius;
    });
    
    if (clickedNode) {
        const org = organizations.find(o => o.id === clickedNode.id);
        if (org) selectOrganization(org);
    }
}

function handleNetworkHover(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newHoveredNode = nodes.find(node => {
        const dx = x - node.x;
        const dy = y - node.y;
        return Math.sqrt(dx * dx + dy * dy) <= node.radius;
    });
    
    if (newHoveredNode !== hoveredNode) {
        hoveredNode = newHoveredNode;
        canvas.style.cursor = hoveredNode ? 'pointer' : 'default';
        drawNetwork();
    }
}
