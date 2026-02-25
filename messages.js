// Enhanced Messaging System with Rich Features

// Open messaging interface with an organization
function openMessaging(orgId, prefillMessage = '') {
    const org = organizations.find(o => o.id === orgId);
    if (!org) return;
    
    // Check for existing conversation
    let conversation = conversations.find(c => c.orgId === orgId);
    
    // Create new conversation if doesn't exist
    if (!conversation) {
        conversation = {
            id: conversations.length + 1,
            orgId: org.id,
            orgName: org.name,
            orgAvatar: org.avatar,
            orgType: org.type,
            lastMessage: prefillMessage || "Start a conversation...",
            lastTime: "Just now",
            unread: false,
            messages: []
        };
        conversations.push(conversation);
    }
    
    // Switch to messages view
    switchView('messages');
    
    // Open the conversation
    setTimeout(() => {
        openConversation(conversation.id);
        if (prefillMessage) {
            document.getElementById('message-input').value = prefillMessage;
        }
    }, 100);
}

// Populate inbox with conversation list
function populateInbox() {
    const container = document.getElementById('conversation-list');
    
    const activeConvs = conversations.filter(c => !c.archived);
    
    container.innerHTML = activeConvs.length === 0 ? `
        <div class="empty-state">
            <div class="empty-state-icon">💬</div>
            <h3>No Conversations Yet</h3>
            <p>Start messaging organizations to build connections</p>
        </div>
    ` : activeConvs.map(conv => `
        <div class="conversation-item ${conv.unread ? 'unread' : ''}" onclick="openConversation(${conv.id})">
            <div class="conversation-avatar">${conv.orgAvatar}</div>
            <div class="conversation-content">
                <div class="conversation-header">
                    <span class="conversation-name">${conv.orgName}</span>
                    <span class="conversation-time">${conv.lastTime}</span>
                </div>
                <div class="conversation-preview">${conv.lastMessage}</div>
            </div>
            ${conv.unread ? '<div class="unread-indicator"></div>' : ''}
        </div>
    `).join('');
}

// Open conversation thread with enhanced features
function openConversation(convId) {
    currentConversation = conversations.find(c => c.id === convId);
    if (!currentConversation) return;
    
    // Mark as read
    currentConversation.unread = false;
    updateNotificationBadge();
    
    // Get full organization details
    const org = organizations.find(o => o.id === currentConversation.orgId);
    
    // Show thread view
    document.getElementById('messages-view').style.display = 'none';
    const threadView = document.getElementById('thread-view');
    threadView.classList.add('active');
    
    threadView.innerHTML = `
        <div class="thread-header">
            <button class="back-btn" onclick="backToInbox()">← Back</button>
            <div class="thread-org-info">
                <div class="thread-avatar">${currentConversation.orgAvatar}</div>
                <div>
                    <div class="thread-org-name">${currentConversation.orgName}</div>
                    <div class="thread-org-status">
                        <span class="status-dot online"></span>
                        ${org.preferredContact ? `Prefers ${org.preferredContact[0]}` : 'Active now'}
                    </div>
                </div>
            </div>
            <div class="thread-actions">
                ${org.whatsapp ? `
                <button class="icon-btn" onclick="openWhatsApp('${org.whatsapp}')" title="Chat on WhatsApp">
                    <span style="color: #25D366;">💚</span>
                </button>
                ` : ''}
                <button class="icon-btn" onclick="selectOrganization(organizations.find(o => o.id === ${org.id})); switchView('explore')" title="View Profile">
                    👤
                </button>
                <button class="icon-btn" onclick="openMeetingModal()" title="Schedule Meeting">
                    📅
                </button>
                <button class="icon-btn" onclick="archiveConversation(${convId})" title="Archive">
                    📦
                </button>
            </div>
        </div>
        
        <!-- Quick Info Bar -->
        <div class="quick-info-bar">
            <div class="info-chip" onclick="selectOrganization(organizations.find(o => o.id === ${org.id})); switchView('explore')">
                📍 ${org.location.split(',')[0]}
            </div>
            <div class="info-chip">
                📞 ${org.phone}
            </div>
            ${org.whatsapp ? `
            <div class="info-chip whatsapp-chip" onclick="openWhatsApp('${org.whatsapp}')">
                💚 WhatsApp Available
            </div>
            ` : ''}
        </div>
        
        <div class="thread-messages" id="thread-messages">
            ${currentConversation.messages.length === 0 ? `
                <div class="conversation-starter">
                    <div class="starter-avatar">${org.avatar}</div>
                    <h3>Start a conversation with ${org.name}</h3>
                    <p>${org.mission}</p>
                    <div class="quick-topics">
                        <button class="topic-chip" onclick="useQuickTopic('I'd like to learn more about partnering with you')">
                            🤝 Partnership Inquiry
                        </button>
                        <button class="topic-chip" onclick="useQuickTopic('I saw you need ${org.needs[0]?.split(' -')[0] || 'support'}. How can I help?')">
                            🙏 Offer Help
                        </button>
                        <button class="topic-chip" onclick="useQuickTopic('Can we schedule a meeting to discuss collaboration?')">
                            📅 Schedule Meeting
                        </button>
                        <button class="topic-chip" onclick="useQuickTopic('Tell me about your upcoming events')">
                            🎉 Events
                        </button>
                    </div>
                </div>
            ` : currentConversation.messages.map(msg => `
                <div class="message ${msg.type}">
                    ${msg.type === 'received' ? `<div class="message-avatar">${currentConversation.orgAvatar}</div>` : ''}
                    <div class="message-content">
                        ${msg.sender ? `<div class="message-sender">${msg.sender}</div>` : ''}
                        <div class="message-text">${msg.content}</div>
                        ${msg.attachment ? `
                            <div class="message-attachment">
                                <span class="attachment-icon">📎</span>
                                <span class="attachment-name">${msg.attachment}</span>
                            </div>
                        ` : ''}
                        <div class="message-time">${msg.timestamp}</div>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="thread-input">
            <button class="input-action" onclick="attachFile()" title="Attach File">
                📎
            </button>
            <button class="input-action" onclick="shareResource()" title="Share Resource">
                🔗
            </button>
            <button class="input-action" onclick="scheduleMeetingInChat()" title="Schedule Meeting">
                📅
            </button>
            <input type="text" id="message-input" placeholder="Type your message..." onkeypress="if(event.key==='Enter') sendMessage()">
            <button class="send-btn" onclick="sendMessage()">Send</button>
        </div>
    `;
    
    // Scroll to bottom
    setTimeout(() => {
        const messagesContainer = document.getElementById('thread-messages');
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }, 100);
}

// Send message
function sendMessage() {
    const input = document.getElementById('message-input');
    const messageText = input.value.trim();
    
    if (!messageText || !currentConversation) return;
    
    // Add message to conversation
    const newMessage = {
        id: currentConversation.messages.length + 1,
        type: 'sent',
        content: messageText,
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };
    
    currentConversation.messages.push(newMessage);
    currentConversation.lastMessage = messageText;
    currentConversation.lastTime = 'Just now';
    
    // Clear input
    input.value = '';
    
    // Re-render conversation
    openConversation(currentConversation.id);
    
    // Simulate reply after 2 seconds
    setTimeout(() => {
        if (currentConversation) {
            const reply = {
                id: currentConversation.messages.length + 1,
                type: 'received',
                content: getAutoReply(messageText),
                timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
                sender: currentConversation.orgName
            };
            currentConversation.messages.push(reply);
            currentConversation.lastMessage = reply.content;
            currentConversation.lastTime = 'Just now';
            currentConversation.unread = true;
            
            // Re-render if still viewing this conversation
            if (currentConversation.id === convId) {
                openConversation(currentConversation.id);
            }
            populateInbox();
            updateNotificationBadge();
        }
    }, 2000);
}

// Auto-reply generator
function getAutoReply(message) {
    const lowerMsg = message.toLowerCase();
    
    if (lowerMsg.includes('partner') || lowerMsg.includes('collaboration')) {
        return "Thanks for reaching out! We'd love to explore partnership opportunities. What specific areas are you interested in collaborating on?";
    } else if (lowerMsg.includes('help') || lowerMsg.includes('volunteer') || lowerMsg.includes('need')) {
        return "That's wonderful! We always appreciate community support. Can you tell me more about your availability and what you're interested in helping with?";
    } else if (lowerMsg.includes('meeting') || lowerMsg.includes('schedule') || lowerMsg.includes('meet')) {
        return "Absolutely! I'd be happy to schedule a time to meet. What days and times work best for you this week?";
    } else if (lowerMsg.includes('event')) {
        return "Great question! We have several upcoming events. Check out our calendar for details, or let me know what type of events you're interested in!";
    } else {
        return "Thanks for your message! Someone from our team will get back to you soon. In the meantime, feel free to explore our profile to learn more about our work.";
    }
}

// Helper functions for messaging features
function openWhatsApp(whatsappNumber) {
    window.open(`https://wa.me/${whatsappNumber}`, '_blank');
}

function useQuickTopic(message) {
    document.getElementById('message-input').value = message;
    document.getElementById('message-input').focus();
}

function attachFile() {
    const fileTypes = ['Document', 'Image', 'PDF', 'Spreadsheet'];
    const randomType = fileTypes[Math.floor(Math.random() * fileTypes.length)];
    
    if (confirm(`Would you like to attach a ${randomType}? (In production, this opens a file picker)`)) {
        const input = document.getElementById('message-input');
        input.value += ` [Attached: ${randomType}.file]`;
    }
}

function shareResource() {
    const org = organizations.find(o => o.id === currentConversation.orgId);
    const options = [
        `Check out what we offer: ${org.offers[0]}`,
        `We're looking for: ${org.needs[0]}`,
        `Join our event on ${org.upcomingEvents?.[0]?.date || 'TBD'}`
    ];
    
    const message = options[Math.floor(Math.random() * options.length)];
    document.getElementById('message-input').value = message;
}

function scheduleMeetingInChat() {
    openMeetingModal();
}

function archiveConversation(convId) {
    if (confirm('Archive this conversation? You can always find it in your archived messages.')) {
        const conv = conversations.find(c => c.id === convId);
        conv.archived = true;
        backToInbox();
    }
}

// Back to inbox
function backToInbox() {
    document.getElementById('thread-view').classList.remove('active');
    document.getElementById('messages-view').style.display = 'flex';
    populateInbox();
}

// Update notification badge
function updateNotificationBadge() {
    const unreadCount = conversations.filter(c => c.unread && !c.archived).length;
    const badge = document.querySelector('.nav-badge');
    if (badge) {
        badge.textContent = unreadCount;
        badge.style.display = unreadCount > 0 ? 'block' : 'none';
    }
}

// Start conversation helper (called from profile)
function startConversationWith(orgId) {
    openMessaging(orgId);
}