function startLoop() {
    setStatus('Running: history spam...', 'running');
    log('LOOP — pushing 1,000 history states');
    var t = performance.now();
    for (var i = 0; i < 1000; i++) {
        window.history.replaceState({}, '', '?t=' + i);
    }
    var ms = Math.round(performance.now() - t);
    record(ms < 1000, 'LOOP history spam done in ' + ms + 'ms' + (ms >= 1000 ? ' — sluggish scanner detected' : ''));
    setStatus('Done: LOOP', 'done');
}
