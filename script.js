// DOM Elements
const pageContent = document.getElementById('page-content');

/**
 * Initialize the app
 */
function init() {
    loadIntegrationPage();
}

/**
 * Load the integration services page content
 */
async function loadIntegrationPage() {
    try {
        // Add timestamp to prevent caching
        const response = await fetch('integration.html?v=' + new Date().getTime());
        const html = await response.text();
        pageContent.innerHTML = html;

        // Re-initialize Lucide icons for the newly loaded content
        if (window.lucide) {
            window.lucide.createIcons();
        }
    } catch (error) {
        console.error('Error loading integration page:', error);
        pageContent.innerHTML = '<div style="padding: 20px; color: red;">加载页面失败，请稍后重试。</div>';
    }
}

/**
 * Modal Management
 */
function openDingTalkModal() {
    const modal = document.getElementById('dingTalkModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeDingTalkModal() {
    const modal = document.getElementById('dingTalkModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

/**
 * Save Configuration
 */
function saveConfig() {
    // Collect data (mock)
    const data = {
        accessToken: document.getElementById('accessToken')?.value,
        feeProcessCode: document.getElementById('feeProcessCode')?.value,
        payProcessCode: document.getElementById('payProcessCode')?.value,
        invoiceProcessCode: document.getElementById('invoiceProcessCode')?.value,
    };

    console.log('Saving DingTalk Config:', data);

    // Show feedback
    alert('保存成功！钉钉集成配置已更新。');
    closeDingTalkModal();
}

// Side-bar Icon Toggles (Visual only)
document.querySelectorAll('.nav-icon-item').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelectorAll('.nav-icon-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
});

// Run init when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
