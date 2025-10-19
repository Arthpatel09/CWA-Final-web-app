'use client';
import React, { useState, useEffect } from 'react';

/**
 * Page for building a dynamic set of tabs. Each tab can be given a title and
 * content and can generate its own output HTML/JS snippet. Tabs are persisted
 * to localStorage so the page remembers your work across sessions. You may
 * create up to 15 tabs as required by the assignment rubric【819066996919289†screenshot】.
 */
export default function TabsPage() {
  // Each tab stores title, content and generated output string
  const [tabs, setTabs] = useState([]);
  // Track which tab was last copied to show a feedback message
  const [copiedIndex, setCopiedIndex] = useState(null);

  // Load saved tabs from localStorage on first render
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('tabs');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setTabs(parsed);
          }
        } catch {
          // ignore malformed data
        }
      }
    }
  }, []);

  // Save tabs to localStorage whenever they change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('tabs', JSON.stringify(tabs));
    }
  }, [tabs]);

  // Add a new tab with default values
  const addTab = () => {
    if (tabs.length >= 15) return;
    setTabs([
      ...tabs,
      { title: `Tab ${tabs.length + 1}`, content: '', output: '' },
    ]);
  };

  // Remove tab at index
  const removeTab = (index) => {
    setTabs(tabs.filter((_, i) => i !== index));
  };

  // Update title or content of a tab
  const updateTab = (index, field, value) => {
    setTabs(
      tabs.map((tab, i) =>
        i === index ? { ...tab, [field]: value } : tab
      )
    );
  };

  // Escape HTML to prevent injection in the generated output
  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  /**
   * Generate a standalone HTML snippet with inline CSS and JS for a single tab.
   * It produces a button and a content panel containing the tab's title and
   * pre-formatted content with line numbers, similar to the example shown in
   * the assignment instructions【819066996919289†screenshot】.
   */
  const generateOutputFor = (index) => {
    const tab = tabs[index];
    const safeTitle = tab.title.replace(/\s+/g, '');
    const lines = tab.content.split('\n');
    const lineNumbers = lines.map((_, i) => i + 1).join('<br>');
    const escapedLines = lines
      .map((l) => escapeHtml(l))
      .join('<br>');

    const output = `
<div style="font-family: Arial, sans-serif;">
  <div style="display: flex; border-bottom: 1px solid #ccc;">
    <button onclick="openTab(event, '${safeTitle}')" style="padding: 8px 16px; border: none; border-bottom: 2px solid #0070f3; background: #e6f0fc; cursor: pointer;">${escapeHtml(tab.title)}</button>
  </div>
  <div id="${safeTitle}" style="display: block; padding: 16px; border: 1px solid #ccc;">
    <h3>${escapeHtml(tab.title)}</h3>
    <div style="background:#f8f8f8; overflow:auto; border:solid gray; border-width:.1em .1em .1em .8em; padding:.2em .6em;">
      <table><tr><td><pre style="margin:0; line-height:125%">${lineNumbers}</pre></td><td><pre style="margin:0; line-height:125%">${escapedLines}</pre></td></tr></table>
    </div>
  </div>
</div>
<script>
function openTab(evt, id) {
  var el = document.getElementById(id);
  if (el) el.style.display = 'block';
}
</script>
    `.trim();
    updateTab(index, 'output', output);
  };

  // Copy output to clipboard and show a brief confirmation message
  const copyOutput = async (index) => {
    if (!tabs[index] || !tabs[index].output) return;
    await navigator.clipboard.writeText(tabs[index].output);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="container">
      <h1>Tabs</h1>
      <p>Create up to 15 tabs. Each tab has its own Generate Output button.</p>
      <button onClick={addTab} disabled={tabs.length >= 15} aria-label="Add a new tab">
        Add Tab
      </button>
      <div className="tabs-editor">
        {tabs.map((tab, idx) => (
          <div key={idx} className="tab-editor">
            <label>
              Title:
              <input
                type="text"
                value={tab.title}
                onChange={(e) => updateTab(idx, 'title', e.target.value)}
              />
            </label>
            <label>
              Content:
              <textarea
                value={tab.content}
                onChange={(e) => updateTab(idx, 'content', e.target.value)}
              />
            </label>
            <div style={{ marginTop: '0.5rem' }}>
              <button onClick={() => generateOutputFor(idx)} aria-label={`Generate output for tab ${idx + 1}`}>
                Generate Output
              </button>
              <button onClick={() => removeTab(idx)} aria-label={`Remove tab ${idx + 1}`}>
                Remove
              </button>
            </div>
            {tab.output && (
              <div className="output-section" style={{ marginTop: '0.5rem' }}>
                <h3>Generated Output (Tab {idx + 1})</h3>
                <p>
                  Copy and paste this code into a <code>.html</code> file to reproduce your tab. It uses inline CSS
                  and no external classes, as required.
                </p>
                <textarea value={tab.output} readOnly />
                <button onClick={() => copyOutput(idx)} aria-label={`Copy output for tab ${idx + 1}`}>
                  Copy to Clipboard
                </button>
                {copiedIndex === idx && (
                  <span style={{ marginLeft: '0.5rem', color: 'green' }}>Copied successfully!</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}