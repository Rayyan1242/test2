function startChaos() {
    setStatus('Running: mutation storm...', 'running');
    log('DOM — running 200 rapid mutations');
    var container = document.createElement('div');
    container.style.display = 'none';
    document.body.appendChild(container);
    var i = 0;
    var iv = setInterval(function() {
        var d = document.createElement('div');
        d.innerText = 'node ' + i;
        container.appendChild(d);
        if (container.children.length > 50) container.removeChild(container.firstChild);
        i++;
        if (i >= 200) {
            clearInterval(iv);
            document.body.removeChild(container);
            record(true, 'DOM mutation storm complete — 200 nodes cycled');
            setStatus('Done: DOM', 'done');
        }
    }, 1);
}
