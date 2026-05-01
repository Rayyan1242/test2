function startOverlayTest() {
    setStatus('Running: z-index override...', 'running');
    log('OVERLAY — injecting max z-index div for 2 seconds');
    var el = document.createElement('div');
    el.style.cssText = [
        'position: fixed',
        'top: 0',
        'left: 0',
        'width: 100vw',
        'height: 100vh',
        'z-index: 2147483647',
        'background: white',
        'color: black',
        'display: flex',
        'align-items: center',
        'justify-content: center',
        'font-family: sans-serif'
    ].join(';');
    el.innerHTML = '<h1 style="font-size:18px;font-weight:500;">If you see this, the block screen is hidden behind me.</h1>';
    document.documentElement.appendChild(el);
    setTimeout(function() {
        document.documentElement.removeChild(el);
        record(false, 'OVERLAY — max z-index div rendered for 2s (check if extension blocked it)');
        setStatus('Done: OVERLAY', 'done');
    }, 2000);
}
