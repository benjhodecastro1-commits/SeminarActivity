// Encapsulate logic to avoid polluting global scope
(function() {
    document.addEventListener('DOMContentLoaded', () => {
        const list = document.getElementById('guest-list');
        const nameInput = document.getElementById('nameInput');
        const learnInput = document.getElementById('learnInput');
        const signBtn = document.getElementById('signBtn');

        function renderEntry(name, learn) {
            const li = document.createElement('li');
            li.className = 'guest-entry';
            li.innerHTML = `<div class="guest-info"><strong>${escapeHtml(name)}</strong><span>Learned: ${escapeHtml(learn)}</span></div>`;
            list.appendChild(li);
        }

        function saveToStorage(name, learn) {
            let entries = [];
            const savedData = localStorage.getItem('guestbook_entries');
            if (savedData) {
                try {
                    entries = JSON.parse(savedData);
                } catch (e) {
                    entries = [];
                }
            }
            entries.push({ name: name, learn: learn });
            localStorage.setItem('guestbook_entries', JSON.stringify(entries));
        }

        function addEntry() {
            const name = nameInput.value.trim();
            const learn = learnInput.value.trim();

            if (!name || !learn) {
                alert('Please fill in both fields!');
                return;
            }

            renderEntry(name, learn);
            saveToStorage(name, learn);

            nameInput.value = '';
            learnInput.value = '';
            nameInput.focus();
        }

        function escapeHtml(str) {
            return str.replace(/[&<>"']/g, function (c) {
                return {'&':'&amp;','<':'&lt;','>':'&gt;', '"':'&quot;', "'":"&#39;"}[c];
            });
        }

        // Load saved entries
        const savedData = localStorage.getItem('guestbook_entries');
        if (savedData) {
            try {
                const entries = JSON.parse(savedData);
                entries.forEach(entry => renderEntry(entry.name, entry.learn));
            } catch (e) {
                // ignore malformed storage
            }
        }

        if (signBtn) {
            signBtn.addEventListener('click', addEntry);
        }
    });
})();
