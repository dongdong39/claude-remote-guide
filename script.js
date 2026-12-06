// 복사 버튼
const toast = document.getElementById('toast');
let toastTimer;

function showToast() {
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
}

document.querySelectorAll('.copy').forEach(btn => {
    btn.addEventListener('click', async () => {
        const text = btn.dataset.copy;
        try {
            await navigator.clipboard.writeText(text);
        } catch (e) {
            fallbackCopy(text);
        }
        btn.textContent = '완료!';
        btn.classList.add('done');
        setTimeout(() => { btn.textContent = '복사'; btn.classList.remove('done'); }, 1500);
        showToast();
    });
});

// 준비물 체크리스트 (브라우저에 기억)
document.querySelectorAll('.todo').forEach(list => {
    const key = 'remote-guide-' + list.dataset.group;
    const boxes = list.querySelectorAll('input[type="checkbox"]');
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) {}

    const update = () => {
        const all = [...boxes].every(b => b.checked);
        list.classList.toggle('complete', all);
    };

    boxes.forEach((box, i) => {
        box.checked = !!saved[i];
        box.addEventListener('change', () => {
            try { localStorage.setItem(key, JSON.stringify([...boxes].map(b => b.checked))); } catch (e) {}
            update();
        });
    });
    update();
});

// 목차 현재 위치 표시
const links = document.querySelectorAll('.toc a');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const idx = sections.indexOf(entry.target);
        links.forEach((a, i) => a.classList.toggle('active', i === idx));
        const active = links[idx];
        if (active) active.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && observer.observe(s));
