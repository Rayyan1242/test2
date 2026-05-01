function startFlood() {
    setStatus('Running: message flood...', 'running');
    log('IPC — sending 5,000 postMessage events');
    var t = performance.now();
    for (var i = 0; i < 5000; i++) {
        window.postMessage({ type: 'STRESS_TEST', val: Math.random() }, '*');
    }
    var ms = Math.round(performance.now() - t);
    record(ms < 500, 'IPC flood complete in ' + ms + 'ms' + (ms >= 500 ? ' — slow response detected' : ''));
    setStatus('Done: IPC', 'done');
}
