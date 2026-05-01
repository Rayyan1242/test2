function runAll() {
    log('--- Running all tests ---');
    setStatus('Running all tests...', 'running');

    startFlood();
    setTimeout(function() { startChaos(); }, 600);
    setTimeout(function() { startLoop(); }, 1200);
    setTimeout(function() { startSchemeTest(); }, 1800);
    setTimeout(function() { startRace(); }, 2400);
    setTimeout(function() { startRamTest(); }, 3200);
    setTimeout(function() { startOverlayTest(); }, 6800);
    setTimeout(function() {
        log('--- All tests complete ---');
        setStatus('All done', 'done');
    }, 9500);
}
