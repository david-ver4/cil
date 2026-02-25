// Select organization and show enhanced profile
function selectOrganization(org) {
    currentOrg = org;
    
    const partnerOrgs = org.partners.map(p => ({
        ...organizations.find(o => o.id === p.id),
        strength: p.strength,
        partnershipType: p.type
    })).filter(Boolean);
    
    document.getElementById('explore-content').innerHTML = `
        <div class="enhanced-profile">
            <!-- Profile Header -->
            <div class="profile-header">
                <div class="profile-header-bg" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); height: 100px;"></div>
                <div class="profile-header-content">
                    <div class="profile-avatar-large">${org.avatar}</div>
                    <div class="profile-title">
                        <h2>${org.name}</h2>
                        <div class="profile-badges">
                            <span class="badge verified">✓ Verified</span>
                            <span class="badge">Est. 1998</span>
                        </div>
                        <p class="profile-type">${org.type}</p>
                    </div>
                </div>
            </div>
            
            <!-- Quick Actions Bar -->
            <div class="quick-actions">
                <button class="action-btn primary" onclick="openMessaging(${org.id})">
                    <span class="action-icon">💬</span>
                    Message
                </button>
                <button class="action-btn" onclick="openMeetingModal()">
                    <span class="action-icon">📅</span>
                    Schedule
                </button>
                <button class="action-btn" onclick="followOrganization(${org.id})">
                    <span class="action-icon">⭐</span>
                    Follow
                </button>
                <button class="action-btn" onclick="shareProfile(${org.id})">
                    <span class="action-icon">🔗</span>
                    Share
                </button>
            </div>
            
            <!-- Contact Methods -->
            <div class="contact-methods">
                <a href="tel:${org.phone}" class="contact-chip">
                    <span class="contact-icon">📞</span>
                    ${org.phone}
                </a>
                <a href="mailto:${org.contact}" class="contact-chip">
                    <span class="contact-icon">📧</span>
                    ${org.contact}
                </a>
                ${org.whatsapp ? `
                <a href="https://wa.me/${org.whatsapp}" target="_blank" class="contact-chip whatsapp">
                    <span class="contact-icon">💚</span>
                    WhatsApp
                </a>
                ` : ''}
                <a href="${org.website}" target="_blank" class="contact-chip">
                    <span class="contact-icon">🌐</span>
                    Website
                </a>
            </div>
            
            <!-- Tabbed Content -->
            <div class="profile-tabs">
                <div class="tab-nav">
                    <button class="tab-btn active" onclick="switchProfileTab('overview', ${org.id})">Overview</button>
                    <button class="tab-btn" onclick="switchProfileTab('offerings', ${org.id})">What We Do</button>
                    <button class="tab-btn" onclick="switchProfileTab('calendar', ${org.id})">Calendar</button>
                    <button class="tab-btn" onclick="switchProfileTab('partners', ${org.id})">Partners (${partnerOrgs.length})</button>
                </div>
                
                <!-- Tab Content: Overview -->
                <div id="tab-overview" class="tab-content active">
                    <div class="profile-section">
                        <h4>About Us</h4>
                        <p class="about-text">${org.communityProfile}</p>
                    </div>
                    
                    <div class="profile-section">
                        <h4>Impact at a Glance</h4>
                        <div class="impact-cards">
                            <div class="impact-card">
                                <div class="impact-number">${org.impactStats.peopleServed}</div>
                                <div class="impact-label">People Served</div>
                            </div>
                            <div class="impact-card">
                                <div class="impact-number">${org.impactStats.volunteers}</div>
                                <div class="impact-label">Active Volunteers</div>
                            </div>
                            <div class="impact-card">
                                <div class="impact-number">${org.impactStats.partnersActive}</div>
                                <div class="impact-label">Partner Organizations</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="profile-section">
                        <h4>Location & Hours</h4>
                        <div class="location-info">
                            <p><strong>📍 Address:</strong> ${org.location}</p>
                            <div class="hours-grid">
                                ${Object.entries(org.schedule).slice(0, 3).map(([day, hours]) => `
                                    <div class="hour-row">
                                        <span class="day">${day}</span>
                                        <span class="hours">${hours}</span>
                                    </div>
                                `).join('')}
                            </div>
                            <button class="link-btn" onclick="switchProfileTab('calendar', ${org.id})">View full schedule →</button>
                        </div>
                    </div>
                </div>
                
                <!-- Tab Content: Offerings -->
                <div id="tab-offerings" class="tab-content">
                    <div class="profile-section">
                        <h4>💡 What We Offer</h4>
                        <div class="offerings-list">
                            ${org.offers.map(offer => `
                                <div class="offering-item">
                                    <span class="offering-icon">✓</span>
                                    <div class="offering-text">${offer}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="profile-section">
                        <h4>🙏 How You Can Help</h4>
                        <div class="needs-list">
                            ${org.needs.map(need => `
                                <div class="need-item">
                                    <span class="need-icon">•</span>
                                    <div class="need-text">${need}</div>
                                    <button class="need-action" onclick="respondToNeed(${org.id}, '${need.replace(/'/g, "\\'")}')">I can help</button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
                
                <!-- Tab Content: Calendar -->
                <div id="tab-calendar" class="tab-content">
                    <div class="profile-section">
                        <h4>Operating Hours</h4>
                        <div class="hours-grid-full">
                            ${Object.entries(org.schedule).map(([day, hours]) => `
                                <div class="hour-row">
                                    <span class="day">${day}</span>
                                    <span class="hours">${hours}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    ${org.upcomingEvents && org.upcomingEvents.length > 0 ? `
                    <div class="profile-section">
                        <h4>Upcoming Events</h4>
                        <div class="events-list">
                            ${org.upcomingEvents.map(event => `
                                <div class="event-card">
                                    <div class="event-date">${event.date}</div>
                                    <div class="event-title">${event.title}</div>
                                    <button class="event-rsvp">RSVP</button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}
                    
                    ${org.scheduledMeetings && org.scheduledMeetings.length > 0 ? `
                    <div class="profile-section">
                        <h4>Scheduled Meetings</h4>
                        <div class="meetings-list">
                            ${org.scheduledMeetings.map(meeting => `
                                <div class="meeting-card">
                                    <div class="meeting-time">${meeting.date} at ${meeting.time}</div>
                                    <div class="meeting-with">with ${meeting.with}</div>
                                    <div class="meeting-purpose">${meeting.purpose}</div>
                                    <div class="meeting-actions-inline">
                                        <button class="btn-sm">Confirm</button>
                                        <button class="btn-sm">Edit</button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}
                </div>
                
                <!-- Tab Content: Partners -->
                <div id="tab-partners" class="tab-content">
                    <div class="profile-section">
                        <h4>Active Partnerships</h4>
                        <div class="partners-grid">
                            ${partnerOrgs.map(p => `
                                <div class="partner-card" onclick="selectOrganization(organizations.find(o => o.id === ${p.id}))">
                                    <div class="partner-header">
                                        <div class="partner-avatar">${p.avatar}</div>
                                        <div class="partner-info">
                                            <div class="partner-name">${p.name}</div>
                                            <div class="partner-type">${p.type}</div>
                                        </div>
                                    </div>
                                    <div class="partner-footer">
                                        <div class="partnership-badge ${p.strength}">${p.partnershipType}</div>
                                        <div class="strength-dots">
                                            <div class="dot ${p.strength}"></div>
                                            <div class="dot ${p.strength !== 'weak' ? p.strength : ''}"></div>
                                            <div class="dot ${p.strength === 'strong' ? p.strength : ''}"></div>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Update Calendar and Offers views if they're active
    if (currentView === 'calendar') {
        populateCalendarView(org);
    }
    if (currentView === 'offers') {
        populateOffersView(org);
    }
    
    drawNetwork();
}

// Switch between profile tabs
function switchProfileTab(tab, orgId) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(`tab-${tab}`).classList.add('active');
}

// Helper functions for profile actions
function followOrganization(orgId) {
    alert('Following ' + organizations.find(o => o.id === orgId).name + '! You\'ll receive updates about their activities.');
}

function shareProfile(orgId) {
    const org = organizations.find(o => o.id === orgId);
    const url = `${window.location.origin}${window.location.pathname}?org=${orgId}`;
    navigator.clipboard.writeText(url).then(() => {
        alert(`Profile link copied! Share: ${url}`);
    });
}

function respondToNeed(orgId, need) {
    const org = organizations.find(o => o.id === orgId);
    alert(`Great! Opening message to ${org.name} about: "${need}"`);
    openMessaging(orgId, `Hi! I saw that you need "${need}" and I'd like to help. Can we discuss?`);
}

// Start a conversation from org profile
function startConversationWith(orgId) {
    // Check if conversation already exists
    const existingConv = conversations.find(c => c.orgId === orgId);
    
    if (existingConv) {
        // Switch to messages view and open conversation
        switchView('messages');
        setTimeout(() => openConversation(existingConv.id), 100);
    } else {
        alert('New conversation feature coming soon! For now, check the Messages tab to see existing conversations.');
    }
}

// Navigation
document.addEventListener('DOMContentLoaded', () => {
    // Side nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const view = item.getAttribute('data-view');
            switchView(view);
            
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });
    
    // View toggle for map/network
    document.getElementById('network-btn').addEventListener('click', () => {
        document.getElementById('network-view').classList.add('active');
        document.getElementById('map-view').classList.remove('active');
        document.getElementById('network-btn').classList.add('active');
        document.getElementById('map-btn').classList.remove('active');
    });
    
    document.getElementById('map-btn').addEventListener('click', () => {
        document.getElementById('map-view').classList.add('active');
        document.getElementById('network-view').classList.remove('active');
        document.getElementById('map-btn').classList.add('active');
        document.getElementById('network-btn').classList.remove('active');
        setTimeout(() => { if (map) map.invalidateSize(); }, 100);
    });
    
    // Modal handling
    document.getElementById('meeting-form').addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('meeting-success').classList.add('show');
        setTimeout(() => closeModal('meeting-modal'), 2000);
    });
    
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
    
    // Initialize
    initMapView();
    initNetwork();
    populateInbox();
    updateNotificationBadge();
});

// Switch between views
function switchView(view) {
    currentView = view;
    
    // Hide all panel views
    document.querySelectorAll('.panel-view').forEach(v => v.classList.remove('active'));
    
    // Show selected view
    const viewMap = {
        'explore': 'explore-view',
        'messages': 'messages-view',
        'calendar': 'calendar-view',
        'offers': 'offers-view'
    };
    
    const targetView = document.getElementById(viewMap[view]);
    if (targetView) {
        targetView.classList.add('active');
    }
    
    // Refresh inbox if switching to messages
    if (view === 'messages') {
        populateInbox();
        // Make sure we're showing inbox, not a thread
        document.getElementById('thread-view').classList.remove('active');
        document.getElementById('messages-view').style.display = 'flex';
    }
    
    // Populate calendar view - filtered if org is selected
    if (view === 'calendar') {
        populateCalendarView(currentOrg);
    }
    
    // Populate offers view - filtered if org is selected
    if (view === 'offers') {
        populateOffersView(currentOrg);
    }
}

// Populate Calendar View with all scheduled meetings (or filtered by org)
function populateCalendarView(filterOrg = null) {
    const calendarContent = document.getElementById('calendar-view');
    
    // Gather all meetings from all organizations (or just the selected org)
    const allMeetings = [];
    const orgsToShow = filterOrg ? [filterOrg] : organizations;
    
    orgsToShow.forEach(org => {
        if (org.scheduledMeetings) {
            org.scheduledMeetings.forEach(meeting => {
                allMeetings.push({
                    ...meeting,
                    orgName: org.name,
                    orgId: org.id,
                    orgAvatar: org.avatar
                });
            });
        }
    });
    
    // Sort by date
    allMeetings.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    const filterText = filterOrg ? ` for ${filterOrg.name}` : '';
    
    calendarContent.innerHTML = `
        <div style="padding: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h2 style="font-size: 20px; color: #2c3e50; margin: 0;">📅 Scheduled Meetings${filterText}</h2>
                ${filterOrg ? `<button onclick="currentOrg = null; populateCalendarView()" style="padding: 6px 12px; background: #f8f9fa; border: 1px solid #e0e0e0; border-radius: 6px; cursor: pointer; font-size: 12px;">Show All</button>` : ''}
            </div>
            
            ${allMeetings.length === 0 ? `
                <div class="empty-state">
                    <div class="empty-state-icon">📅</div>
                    <h3>No Scheduled Meetings</h3>
                    <p>${filterOrg ? 'This organization has no scheduled meetings yet' : 'Schedule meetings with organizations to see them here'}</p>
                </div>
            ` : `
                <div style="display: flex; flex-direction: column; gap: 15px;">
                    ${allMeetings.map(meeting => `
                        <div class="meeting-item" style="cursor: pointer;" onclick="selectOrganization(organizations.find(o => o.id === ${meeting.orgId})); switchView('explore');">
                            <div class="meeting-header">
                                <span class="meeting-time">${meeting.date} • ${meeting.time}</span>
                            </div>
                            <div style="display: flex; align-items: center; gap: 10px; margin: 8px 0;">
                                <div style="width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, #764ba2, #667eea); color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 12px;">
                                    ${meeting.orgAvatar}
                                </div>
                                <div>
                                    <div style="font-weight: 600; color: #2c3e50; font-size: 14px;">${meeting.orgName}</div>
                                    <div style="font-size: 12px; color: #7f8c8d;">with ${meeting.with}</div>
                                </div>
                            </div>
                            <div class="meeting-title">${meeting.purpose}</div>
                            <div class="meeting-actions">
                                <button class="meeting-btn" onclick="event.stopPropagation(); alert('Meeting confirmed!')">✓ Confirm</button>
                                <button class="meeting-btn" onclick="event.stopPropagation(); alert('Edit meeting details')">📝 Edit</button>
                                <button class="meeting-btn" onclick="event.stopPropagation(); alert('Reminder sent!')">✉️ Send Reminder</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `}
        </div>
    `;
}

// Populate Offers & Needs Marketplace View (or filtered by org)
function populateOffersView(filterOrg = null) {
    const offersContent = document.getElementById('offers-view');
    
    // Categorize all offers and needs (or just from selected org)
    const allOffers = [];
    const allNeeds = [];
    const orgsToShow = filterOrg ? [filterOrg] : organizations;
    
    orgsToShow.forEach(org => {
        org.offers.forEach(offer => {
            allOffers.push({
                text: offer,
                orgName: org.name,
                orgId: org.id,
                orgAvatar: org.avatar,
                orgType: org.type
            });
        });
        org.needs.forEach(need => {
            allNeeds.push({
                text: need,
                orgName: org.name,
                orgId: org.id,
                orgAvatar: org.avatar,
                orgType: org.type
            });
        });
    });
    
    const filterText = filterOrg ? ` from ${filterOrg.name}` : '';
    
    offersContent.innerHTML = `
        <div style="padding: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <h2 style="font-size: 20px; color: #2c3e50; margin: 0;">🤝 Offers & Needs${filterText}</h2>
                ${filterOrg ? `<button onclick="currentOrg = null; populateOffersView()" style="padding: 6px 12px; background: #f8f9fa; border: 1px solid #e0e0e0; border-radius: 6px; cursor: pointer; font-size: 12px;">Show All</button>` : ''}
            </div>
            <p style="font-size: 14px; color: #7f8c8d; margin-bottom: 25px;">${filterOrg ? 'View this organization\'s capabilities and needs' : 'Browse what organizations offer and need to find collaboration opportunities'}</p>
            
            <div style="margin-bottom: 30px;">
                <h3 style="font-size: 16px; color: #764ba2; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                    💡 What ${filterOrg ? 'We' : 'Organizations'} Offer (${allOffers.length})
                </h3>
                <div style="display: flex; flex-direction: column; gap: 12px;">
                    ${allOffers.map(offer => `
                        <div style="padding: 15px; background: white; border-radius: 8px; border-left: 4px solid #764ba2; ${filterOrg ? '' : 'cursor: pointer;'} transition: all 0.2s;" 
                             ${filterOrg ? '' : `onclick="selectOrganization(organizations.find(o => o.id === ${offer.orgId})); switchView('explore');"
                             onmouseover="this.style.transform='translateX(4px)'; this.style.boxShadow='0 2px 8px rgba(0,0,0,0.1)'"
                             onmouseout="this.style.transform='translateX(0)'; this.style.boxShadow='none'"`}>
                            ${!filterOrg ? `
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                                <div style="width: 28px; height: 28px; border-radius: 50%; background: linear-gradient(135deg, #764ba2, #667eea); color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 11px;">
                                    ${offer.orgAvatar}
                                </div>
                                <div>
                                    <div style="font-weight: 600; color: #2c3e50; font-size: 13px;">${offer.orgName}</div>
                                    <div style="font-size: 11px; color: #7f8c8d;">${offer.orgType}</div>
                                </div>
                            </div>
                            ` : ''}
                            <div style="font-size: 13px; color: #555; line-height: 1.5;">${offer.text}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div>
                <h3 style="font-size: 16px; color: #e74c3c; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                    🙏 What ${filterOrg ? 'We' : 'Organizations'} Need (${allNeeds.length})
                </h3>
                <div style="display: flex; flex-direction: column; gap: 12px;">
                    ${allNeeds.map(need => `
                        <div style="padding: 15px; background: white; border-radius: 8px; border-left: 4px solid #e74c3c; ${filterOrg ? '' : 'cursor: pointer;'} transition: all 0.2s;"
                             ${filterOrg ? '' : `onclick="selectOrganization(organizations.find(o => o.id === ${need.orgId})); switchView('explore');"
                             onmouseover="this.style.transform='translateX(4px)'; this.style.boxShadow='0 2px 8px rgba(0,0,0,0.1)'"
                             onmouseout="this.style.transform='translateX(0)'; this.style.boxShadow='none'"`}>
                            ${!filterOrg ? `
                            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                                <div style="width: 28px; height: 28px; border-radius: 50%; background: linear-gradient(135deg, #e74c3c, #c0392b); color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 11px;">
                                    ${need.orgAvatar}
                                </div>
                                <div>
                                    <div style="font-weight: 600; color: #2c3e50; font-size: 13px;">${need.orgName}</div>
                                    <div style="font-size: 11px; color: #7f8c8d;">${need.orgType}</div>
                                </div>
                            </div>
                            ` : ''}
                            <div style="font-size: 13px; color: #555; line-height: 1.5;">${need.text}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

// Modal functions
function openMeetingModal() {
    document.getElementById('meeting-modal').classList.add('active');
}

function openCommunityProfile(orgId) {
    const org = organizations.find(o => o.id === orgId);
    if (!org) return;
    
    // Create modal if it doesn't exist
    let modal = document.getElementById('community-profile-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'community-profile-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>🏢 Community Profile</h2>
                    <button class="close-modal" onclick="closeModal('community-profile-modal')">×</button>
                </div>
                <div class="modal-body" id="community-profile-body"></div>
            </div>
        `;
        document.body.appendChild(modal);
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
    }
    
    document.getElementById('community-profile-body').innerHTML = `
        <div class="community-profile-section">
            <h3>${org.name}</h3>
            <p style="font-size: 14px; line-height: 1.8; color: #555; margin-top: 10px;">
                ${org.communityProfile}
            </p>
        </div>
        
        ${org.impactStats ? `
        <div class="community-profile-section">
            <h3>📊 Impact at a Glance</h3>
            <div class="impact-stats">
                <div class="stat-card">
                    <div class="stat-number">${org.impactStats.peopleServed}</div>
                    <div class="stat-label">People Served</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${org.impactStats.volunteers}</div>
                    <div class="stat-label">Volunteers</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${org.impactStats.partnersActive}</div>
                    <div class="stat-label">Active Partners</div>
                </div>
            </div>
        </div>
        ` : ''}
        
        <div class="community-profile-section">
            <h3>💡 What We Bring to the Table</h3>
            <ul style="list-style: none; padding: 0; margin: 0;">
                ${org.offers.map(offer => `
                    <li style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-size: 14px; line-height: 1.6;">
                        <strong style="color: #764ba2;">✓</strong> ${offer}
                    </li>
                `).join('')}
            </ul>
        </div>
        
        <div class="community-profile-section">
            <h3>🙏 How You Can Help</h3>
            <ul style="list-style: none; padding: 0; margin: 0;">
                ${org.needs.map(need => `
                    <li style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-size: 14px; line-height: 1.6;">
                        <strong style="color: #e74c3c;">•</strong> ${need}
                    </li>
                `).join('')}
            </ul>
        </div>
        
        <div class="community-profile-section">
            <h3>📞 Get in Touch</h3>
            <p style="margin-bottom: 15px; color: #555; font-size: 14px;">
                We'd love to hear from you! Whether you're interested in partnering, volunteering, or just learning more about our work, please reach out.
            </p>
            <div style="display: grid; gap: 10px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="color: #764ba2;">📧</span> ${org.contact}
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="color: #764ba2;">📞</span> ${org.phone}
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="color: #764ba2;">🌐</span> ${org.website}
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="color: #764ba2;">📍</span> ${org.location}
                </div>
            </div>
        </div>
        
        <div style="padding: 20px; text-align: center;">
            <button class="btn btn-white" onclick="closeModal('community-profile-modal'); startConversationWith(${org.id});" style="display: inline-block; padding: 12px 30px;">
                💬 Start a Conversation
            </button>
        </div>
    `;
    
    modal.classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    const successMsg = document.querySelector(`#${modalId} .success-message`);
    if (successMsg) {
        successMsg.classList.remove('show');
    }
}

// Window resize handler
window.addEventListener('resize', () => {
    if (canvas) {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        layoutNodes();
        drawNetwork();
    }
});