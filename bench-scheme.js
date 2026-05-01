function startSchemeTest() {
    setStatus('Running: blob URL escape...', 'running');
    log('SCHEME — creating blob: URL and attempting navigation');
    try {
        var blobContent = '<html><body><h1>blob: URL loaded — filter did not catch it</h1></body></html>';
        var blob = new Blob([blobContent], { type: 'text/html' });
        var url = URL.createObjectURL(blob);
        var win = window.open(url, '_blank');
        if (win) {
            setTimeout(function() { win.close(); URL.revokeObjectURL(url); }, 1500);
            record(false, 'SCHEME — blob: URL opened in new tab (extension did not block it)');
        } else {
            record(true, 'SCHEME — popup blocked or extension intercepted blob: URL');
        }
    } catch(e) {
        record(true, 'SCHEME — blob: navigation threw: ' + e.message);
    }
    setStatus('Done: SCHEME', 'done');
}
