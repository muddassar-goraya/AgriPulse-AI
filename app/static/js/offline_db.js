/**
 * AgriPulse AI - Offline Sync Queue & Storage Engine (FR-03)
 * Caches diagnostic logs and coordinates locally; syncs upon network restoration.
 */

class OfflineSyncEngine {
    constructor() {
        this.storageKey = 'agripulse_offline_queue';
        this.isOnline = navigator.onLine;
        this.initListeners();
    }

    initListeners() {
        window.addEventListener('online', () => {
            this.isOnline = true;
            this.updateNetworkBadge();
            this.autoSync();
        });

        window.addEventListener('offline', () => {
            this.isOnline = false;
            this.updateNetworkBadge();
        });
    }

    updateNetworkBadge() {
        const badge = document.getElementById('network-status-badge');
        const text = document.getElementById('network-status-text');
        if (!badge || !text) return;

        if (this.isOnline) {
            badge.className = 'status-badge online';
            text.textContent = 'ONLINE (Edge Sync Active)';
        } else {
            badge.className = 'status-badge offline';
            text.textContent = 'OFFLINE (Local Queue Mode)';
        }
    }

    toggleSimulatedOffline() {
        this.isOnline = !this.isOnline;
        this.updateNetworkBadge();
        const pendingCount = this.getQueue().length;
        console.log(`[OfflineEngine] Simulating network state: ${this.isOnline ? 'Online' : 'Offline'}`);
        return this.isOnline;
    }

    getQueue() {
        try {
            const raw = localStorage.getItem(this.storageKey);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    enqueue(scanRecord) {
        const queue = this.getQueue();
        scanRecord.queued_at = new Date().toISOString();
        scanRecord.sync_status = 'local_cached';
        queue.push(scanRecord);
        localStorage.setItem(this.storageKey, JSON.stringify(queue));
        this.updateQueueBadge();
        return queue.length;
    }

    clearQueue() {
        localStorage.removeItem(this.storageKey);
        this.updateQueueBadge();
    }

    updateQueueBadge() {
        const count = this.getQueue().length;
        const el = document.getElementById('offline-queue-count');
        if (el) {
            el.textContent = count;
            el.parentElement.style.display = count > 0 ? 'inline-flex' : 'none';
        }
    }

    async autoSync() {
        if (!this.isOnline) return;
        const queue = this.getQueue();
        if (queue.length === 0) return;

        console.log(`[OfflineEngine] Synchronizing ${queue.length} cached scan records...`);
        try {
            const response = await fetch('/api/v1/scans/sync', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ scans: queue })
            });
            const data = await response.json();
            if (data.status === 'synchronized') {
                this.clearQueue();
                if (window.AgriApp && window.AgriApp.showToast) {
                    window.AgriApp.showToast(`Synced ${data.synced_count} field scans with Government PostGIS GIS telemetry!`, 'success');
                }
                // Refresh GIS map if active
                if (window.AgriMap && window.AgriMap.refreshTelemetry) {
                    window.AgriMap.refreshTelemetry();
                }
            }
        } catch (err) {
            console.error('[OfflineEngine] Sync failed:', err);
        }
    }
}

window.offlineEngine = new OfflineSyncEngine();

