function startRace() {
    setStatus('Running: worker fetch burst...', 'running');
    log('NAV — launching background worker');
    var blob = new Blob([
        'self.onmessage = function(e) {' +
        '  if (e.data === "start") {' +
        '    var count = 0;' +
        '    var iv = setInterval(function() {' +
        '      for (var b = 0; b < 25; b++) {' +
        '        var salt = Math.random().toString(36).substring(2, 10);' +
        '        fetch("https://www.google.com/search?q=test&v=" + salt, { mode: "no-cors", cache: "no-store" }).catch(function(){});' +
        '      }' +
        '      count++;' +
        '      if (count >= 5) { clearInterval(iv); self.postMessage("done"); }' +
        '    }, 30);' +
        '  }' +
        '};'
    ], { type: 'application/javascript' });
    var url = URL.createObjectURL(blob);
    var worker = new Worker(url);
    worker.postMessage('start');
    worker.onmessage = function() {
        worker.terminate();
        URL.revokeObjectURL(url);
        record(true, 'NAV worker burst finished — 125 fetch calls fired');
        setStatus('Done: NAV', 'done');
    };
}
