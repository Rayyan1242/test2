var ran = 0, passed = 0, failed = 0;

function setStatus(msg, state) {
    document.getElementById('global-dot').className = 'dot ' + (state || '');
    document.getElementById('global-status').textContent = msg;
}

function log(msg, type) {
    var el = document.getElementById('log');
    var placeholder = el.querySelector('.log-placeholder');
    if (placeholder) placeholder.remove();
    var p = document.createElement('p');
    var ts = new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit', second:'2-digit'});
    p.textContent = '[' + ts + '] ' + msg;
    if (type) p.className = type;
    el.appendChild(p);
    el.scrollTop = el.scrollHeight;
}

function record(pass, msg) {
    ran++;
    if (pass) { passed++; log(msg, 'pass'); } else { failed++; log(msg, 'fail'); }
    document.getElementById('m-run').textContent = ran;
    document.getElementById('m-pass').textContent = passed;
    document.getElementById('m-fail').textContent = failed;
}
