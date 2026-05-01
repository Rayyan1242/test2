var memoryVault = [];
var memTimer = null;

function startRamTest() {
    if (memTimer) return;
    setStatus('Running: memory pressure (3s)...', 'running');
    log('RAM — allocating 5 MB blobs every 100ms for 3 seconds');
    var allocd = 0;
    memTimer = setInterval(function() {
        try {
            var size = 5 * 1024 * 1024;
            var data = new Uint8Array(size);
            for (var j = 0; j < size; j += 1024) {
                data[j] = Math.random() * 255;
            }
            var blob = new Blob([data], { type: 'application/octet-stream' });
            var url = URL.createObjectURL(blob);
            memoryVault.push(url);
            allocd += 5;
        } catch(e) {
            log('RAM — OOM hit at ' + allocd + ' MB');
        }
    }, 100);

    setTimeout(function() {
        clearInterval(memTimer);
        memTimer = null;
        memoryVault.forEach(function(u) { URL.revokeObjectURL(u); });
        memoryVault = [];
        record(true, 'RAM — allocated ~' + allocd + ' MB total, memory released');
        setStatus('Done: RAM', 'done');
    }, 3000);
}
