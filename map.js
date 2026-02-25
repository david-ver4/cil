// Initialize Leaflet Map
function initMapView() {
    map = L.map('map-view').setView([37.7749, -122.4194], 12);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Add markers for each organization
    organizations.forEach(org => {
        const marker = L.circleMarker([org.lat, org.lng], {
            radius: org.type.includes('Funder') ? 15 : 10,
            fillColor: colors.faith,
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.9
        }).addTo(map);
        
        const popupContent = `
            <div style="min-width: 200px;">
                <h4 style="margin: 0 0 8px 0; color: ${colors.faith};">${org.name}</h4>
                <p style="margin: 4px 0; font-size: 12px;"><strong>Type:</strong> ${org.type}</p>
                <p style="margin: 4px 0; font-size: 12px;"><strong>Location:</strong> ${org.location}</p>
            </div>
        `;
        
        marker.bindPopup(popupContent);
        marker.on('click', () => selectOrganization(org));
        
        markers[org.id] = marker;
    });
    
    // Draw partnership lines with varying thickness for strength
    organizations.forEach(org => {
        org.partners.forEach(p => {
            if (p.id > org.id) {
                const partner = organizations.find(o => o.id === p.id);
                if (partner) {
                    const weight = p.strength === 'strong' ? 4 : p.strength === 'medium' ? 2 : 1;
                    const color = p.strength === 'strong' ? '#2ecc71' : p.strength === 'medium' ? '#f39c12' : '#e74c3c';
                    
                    L.polyline(
                        [[org.lat, org.lng], [partner.lat, partner.lng]],
                        { color: color, weight: weight, opacity: 0.6 }
                    ).addTo(map);
                }
            }
        });
    });
}
