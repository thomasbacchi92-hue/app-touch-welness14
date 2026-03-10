/* DeviceSync.js - Ponte Radio Privacy Drive v1.0 */
const MAKE_WEBHOOK_URL = https://hook.eu1.make.com/mlpkbaerv5kjtmj9gol8u6fkas17aejk

window.DeviceSync = {
    initPC: function() {
        const user = localStorage.getItem('tw_user');
        if(!user || !window.twStructId) return;
        const syncRef = firebase.database().ref(`MASTER_ADMIN_DB/structures_data/${window.twStructId}/device_sync/${user}`);
        syncRef.on('value', snap => {
            const data = snap.val();
            if(data && data.status === 'completed') {
                if(typeof window.savePrivacyLink === 'function') window.savePrivacyLink(data.appId, data.date, data.driveLink);
                syncRef.remove();
                if(typeof showToast === 'function') showToast('✅ Privacy Firmata e Salvata su Drive!');
            }
        });
    },
    sendToMobile: function(appId, date) {
        const user = localStorage.getItem('tw_user');
        if(!user || !window.twStructId) return;
        firebase.database().ref(`MASTER_ADMIN_DB/structures_data/${window.twStructId}/device_sync/${user}`).set({ status: 'pending', appId: appId, date: date, timestamp: Date.now() });
        if(typeof showToast === 'function') showToast('Inviato al Tablet... In attesa di firma');
    }
};
document.addEventListener('DOMContentLoaded', () => { 
    if(!window.location.href.toLowerCase().includes('mobile.html')) DeviceSync.initPC(); 
});