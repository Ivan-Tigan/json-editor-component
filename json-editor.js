class JsonEditor extends HTMLElement {
    constructor() {
        super();
        this.editor = null;
        this.hiddenInput = null;
    }

    connectedCallback() {
        // Load CSS if not already loaded
        if (!document.querySelector('link[href*="jsoneditor"]')) {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = 'https://cdn.jsdelivr.net/npm/jsoneditor@10.1.0/dist/jsoneditor.min.css';
            document.head.appendChild(link);
        }

        // Load JSONEditor library if not already loaded
        if (typeof JSONEditor === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/jsoneditor@10.1.0/dist/jsoneditor.min.js';
            script.onload = () => this.initEditor();
            document.head.appendChild(script);
        } else {
            this.initEditor();
        }
    }

    initEditor() {
        const container = document.createElement('div');
        container.style.minHeight = this.getAttribute('height') || '300px';
        this.appendChild(container);

        this.hiddenInput = document.createElement('input');
        this.hiddenInput.type = 'hidden';
        this.hiddenInput.name = this.getAttribute('name') || 'data';
        this.appendChild(this.hiddenInput);

        const mode = this.getAttribute('mode') || 'code';
        const modes = this.getAttribute('modes') ? this.getAttribute('modes').split(',') : ['code', 'tree'];

        this.editor = new JSONEditor(container, {
            mode: mode,
            modes: modes,
            onChange: () => {
                try {
                    const json = this.editor.get();
                    this.hiddenInput.value = JSON.stringify(json);
                    this.dispatchEvent(new CustomEvent('change', { detail: { json } }));
                } catch(e) {
                    const text = this.editor.getText();
                    this.hiddenInput.value = text;
                    this.dispatchEvent(new CustomEvent('change', { detail: { text } }));
                }
            }
        });

        // Set initial value if provided
        const initialValue = this.getAttribute('value');
        if (initialValue) {
            try {
                this.editor.set(JSON.parse(initialValue));
            } catch(e) {
                this.editor.setText(initialValue);
            }
        } else {
            this.editor.set({});
        }
    }

    get value() {
        if (!this.editor) return '';
        try {
            return JSON.stringify(this.editor.get());
        } catch(e) {
            return this.editor.getText();
        }
    }

    set value(val) {
        if (!this.editor) return;
        try {
            this.editor.set(typeof val === 'string' ? JSON.parse(val) : val);
        } catch(e) {
            this.editor.setText(val);
        }
    }

    get json() {
        if (!this.editor) return null;
        try {
            return this.editor.get();
        } catch(e) {
            return null;
        }
    }

    set json(val) {
        if (!this.editor) return;
        this.editor.set(val);
    }
}

customElements.define('json-editor', JsonEditor);
