(function () {
  var DATA = window.CSE423_DATA;
  var DIAGRAMS = window.CSE423_DIAGRAMS;
  var TOPIC_VISUALS = window.CSE423_TOPIC_VISUALS;

  var KEYS = {
    completed: 'cse423_html_completed',
    bookmarks: 'cse423_html_bookmarks',
    theme: 'cse423_html_theme',
    lang: 'cse423_html_lang',
    last: 'cse423_html_last',
  };

  function loadJson(key, fallback) {
    try {
      var val = localStorage.getItem(key);
      return val ? JSON.parse(val) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  var appState = {
    page: 'home',
    focusTopicId: null,
    collapsedTopics: {},
    completed: loadJson(KEYS.completed, []),
    bookmarks: loadJson(KEYS.bookmarks, []),
    theme: localStorage.getItem(KEYS.theme) === 'dark' ? 'dark' : 'light',
    langMode: localStorage.getItem(KEYS.lang) || 'both',
    lastVisited: loadJson(KEYS.last, null),
    conceptsTab: 'comparisons',
    conceptsUnit: 'all',
    conceptsQuery: '',
    awsFilter: 'All',
    labId: 1,
    revUnit: 1,
    mcqUnit: 1,
    mcqFilter: 'all',
    mcqDecks: {},
    mcqAnswers: {},
    mcqSubmitted: {},
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmt(str) {
    var safe = esc(str);
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    safe = safe.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    return safe;
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getMcqDeck(unitId, forceShuffle) {
    if (!appState.mcqDecks[unitId] || forceShuffle) {
      var raw = DATA.ALL_MCQS[unitId] || [];
      var ordered = forceShuffle ? shuffleArray(raw) : raw;
      appState.mcqDecks[unitId] = ordered.map(function (q) {
        if (!forceShuffle) {
          return Object.assign({}, q, {
            shuffledOptions: q.options,
            shuffledCorrectIndex: q.correctIndex,
          });
        }
        var items = q.options.map(function (opt, idx) {
          return { opt: opt, ok: idx === q.correctIndex };
        });
        var mixed = shuffleArray(items);
        return Object.assign({}, q, {
          shuffledOptions: mixed.map(function (x) { return x.opt; }),
          shuffledCorrectIndex: mixed.findIndex(function (x) { return x.ok; }),
        });
      });
    }
    return appState.mcqDecks[unitId];
  }

  function renderStickyNote(note) {
    var labels = {
      important: 'YELLOW • IMPORTANT',
      remember: 'GREEN • REMEMBER',
      example: 'BLUE • EXAMPLE',
      warning: 'RED • WARNING',
      examTip: 'PURPLE • EXAM TIP',
      quickRevision: 'ORANGE • QUICK REVISION',
    };
    var showEn = appState.langMode === 'both' || appState.langMode === 'english';
    var showHi = appState.langMode === 'both' || appState.langMode === 'hinglish';
    return (
      '<div class="sticky-note sticky-' + esc(note.type) + '">' +
        '<div class="sticky-tape"></div>' +
        '<div style="font-size:11px;font-weight:800;letter-spacing:0.06em;margin-bottom:4px;">' + (labels[note.type] || 'NOTE') + '</div>' +
        '<div class="font-hand" style="font-size:1.35rem;font-weight:700;margin-bottom:4px;">' + esc(note.title) + '</div>' +
        (showEn ? '<p style="margin:0;font-size:1.0rem;">' + fmt(note.content) + '</p>' : '') +
        (showHi && note.hinglish
          ? '<p style="margin:' + (showEn ? '0.5rem 0 0;padding-top:0.5rem;border-top:1px solid rgba(0,0,0,0.1);' : '0;') + 'font-size:0.98rem;color:var(--text-muted);"><strong>Hinglish: </strong>' + fmt(note.hinglish) + '</p>'
          : '') +
      '</div>'
    );
  }

  function renderComparisonTable(tbl) {
    var showEn = appState.langMode === 'both' || appState.langMode === 'english';
    var showHi = appState.langMode === 'both' || appState.langMode === 'hinglish';
    return (
      '<div class="card surf-lavender">' +
        '<h3 class="font-hand" style="font-size:1.6rem;margin:0 0 0.75rem;">⚖️ ' + esc(tbl.title) + '</h3>' +
        '<div class="table-wrap"><table class="cmp-table"><thead><tr>' +
          tbl.columns.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') +
        '</tr></thead><tbody>' +
          tbl.rows.map(function (r) {
            return '<tr class="' + (r.highlight ? 'key-row' : '') + '">' +
              '<td><strong>' + esc(r.aspect) + '</strong>' + (r.highlight ? ' <span class="pill surf-yellow tx-yellow" style="font-size:9px;padding:1px 5px;">KEY</span>' : '') + '</td>' +
              r.values.map(function (v) { return '<td>' + fmt(v) + '</td>'; }).join('') +
            '</tr>';
          }).join('') +
        '</tbody></table></div>' +
        (showEn ? '<p style="margin:0.75rem 0 0;font-size:1.0rem;"><strong>Easy Summary: </strong>' + fmt(tbl.englishSummary) + '</p>' : '') +
        (showHi ? '<p style="margin:0.35rem 0 0;font-size:0.98rem;color:var(--text-muted);"><strong>Hinglish: </strong>' + fmt(tbl.hinglishSummary) + '</p>' : '') +
      '</div>'
    );
  }

  function renderTopicCard(topic) {
    var isExpanded = !appState.collapsedTopics[topic.id];
    var isDone = appState.completed.indexOf(topic.id) !== -1;
    var isSaved = appState.bookmarks.indexOf(topic.id) !== -1;
    var showEn = appState.langMode === 'both' || appState.langMode === 'english';
    var showHi = appState.langMode === 'both' || appState.langMode === 'hinglish';
    var visualHtml = TOPIC_VISUALS ? TOPIC_VISUALS.render(topic.id) : '';

    var html =
      '<article id="' + esc(topic.id) + '" class="topic-card ' + (isDone ? 'completed' : '') + '">' +
        '<div class="topic-header">' +
          '<button class="topic-toggle-btn" data-toggle-topic="' + esc(topic.id) + '" type="button">' +
            '<span class="topic-arrow">' + (isExpanded ? '▼' : '▶') + '</span>' +
            '<div>' +
              '<div style="font-size:12px;font-weight:800;text-transform:uppercase;color:var(--text-soft);">' + esc(topic.section) + '</div>' +
              '<h3 class="font-hand" style="font-size:2rem;margin:2px 0;line-height:1.15;">' + esc(topic.title) + '</h3>' +
              '<p style="margin:2px 0 0;font-size:0.95rem;color:var(--text-muted);">' + fmt(topic.subtitle) + '</p>' +
            '</div>' +
          '</button>' +
          '<div class="no-print" style="display:flex;gap:0.45rem;">' +
            '<button class="btn ' + (isSaved ? 'surf-yellow tx-yellow' : '') + '" data-bookmark="' + esc(topic.id) + '" type="button">' + (isSaved ? '🔖 Saved' : '🔖 Bookmark') + '</button>' +
            '<button class="btn ' + (isDone ? 'surf-mint tx-mint' : '') + '" data-complete="' + esc(topic.id) + '" type="button">' + (isDone ? '✓ Completed' : '○ Mark Done') + '</button>' +
          '</div>' +
        '</div>';

    if (isExpanded) {
      html +=
        '<div class="topic-body">' +
          '<div class="grid-2">' +
            '<div class="box surf-lavender"><div class="box-title tx-lavender">1. What Is It?</div><p style="margin:0;font-size:1.02rem;">' + fmt(topic.whatIsIt) + '</p></div>' +
            '<div class="box surf-peach"><div class="box-title tx-peach">2. Why Do We Need It?</div><p style="margin:0;font-size:1.02rem;">' + fmt(topic.whyNeedIt) + '</p></div>' +
          '</div>' +
          '<div class="box surf-alt"><div class="box-title tx-blue">3. How Does It Work? (Step-by-Step)</div><ol style="margin:0;padding-left:1.35rem;font-size:1.02rem;">' +
            topic.howItWorks.map(function (s) { return '<li style="margin-bottom:6px;">' + fmt(s) + '</li>'; }).join('') +
          '</ol></div>' +
          '<div class="grid-2">' +
            '<div class="box surf-blue"><div class="box-title tx-blue">4. Real-Life Example</div><p style="margin:0;font-size:1.02rem;">' + fmt(topic.realLifeExample) + '</p></div>' +
            '<div class="box surf-mint"><div class="box-title tx-mint">5. Technical Example</div><p style="margin:0;font-size:1.02rem;">' + fmt(topic.technicalExample) + '</p></div>' +
          '</div>' +
          (topic.codeSnippet
            ? '<div style="border:1px solid var(--border-color);border-radius:14px;overflow:hidden;"><div class="surf-alt" style="padding:0.55rem 0.95rem;font-size:1.0rem;font-weight:700;border-bottom:1px solid var(--border-color);">💻 ' + esc(topic.codeSnippet.title) + '</div><pre class="code-block" style="font-size:1.02rem;"><code>' + esc(topic.codeSnippet.code) + '</code></pre></div>'
            : '') +
          (showEn ? '<div class="box box-2 surf-blue" style="background:var(--bg-paper);"><span class="pill surf-blue tx-blue" style="margin-bottom:8px;">6. Easy English Explanation</span><p style="margin:0;font-size:1.06rem;line-height:1.75;">' + fmt(topic.easyEnglish) + '</p></div>' : '') +
          (showHi ? '<div class="box box-2 surf-mint"><span class="pill" style="background:var(--bg-paper);color:var(--pastel-mint-tx);margin-bottom:8px;">7. IN Hinglish (Bilkul Aasan Bhasha Mein!)</span><p style="margin:0;font-size:1.06rem;line-height:1.75;">' + fmt(topic.hinglish) + '</p></div>' : '') +
          visualHtml +
          '<div class="grid-2">' +
            '<div class="box surf-pink"><div class="box-title tx-pink">8. Important Exam Points</div><ul style="margin:0;padding-left:1.25rem;font-size:0.98rem;">' +
              topic.importantPoints.map(function (pt) { return '<li style="margin-bottom:4px;">' + fmt(pt) + '</li>'; }).join('') +
            '</ul></div>' +
            '<div class="box surf-yellow"><div class="box-title tx-yellow">9. Quick Recap</div><p style="margin:0;font-size:1.02rem;font-weight:600;">' + fmt(topic.quickRecap) + '</p></div>' +
          '</div>' +
          (topic.stickyNotes && topic.stickyNotes.length
            ? '<div class="grid-2">' + topic.stickyNotes.map(renderStickyNote).join('') + '</div>'
            : '') +
        '</div>';
    }
    html += '</article>';
    return html;
  }

  function renderHome() {
    var totalTopics = DATA.UNITS.reduce(function (s, u) { return s + u.topics.length; }, 0);
    var doneCount = appState.completed.length;
    var pct = totalTopics ? Math.round((doneCount / totalTopics) * 100) : 0;
    var showEn = appState.langMode === 'both' || appState.langMode === 'english';
    var showHi = appState.langMode === 'both' || appState.langMode === 'hinglish';
    var contUnit = appState.lastVisited
      ? DATA.UNITS.find(function (u) { return u.pageId === appState.lastVisited.pageId; }) || DATA.UNITS[0]
      : DATA.UNITS[0];

    var bookmarkedList = [];
    DATA.UNITS.forEach(function (u) {
      u.topics.forEach(function (t) {
        if (appState.bookmarks.indexOf(t.id) !== -1) {
          bookmarkedList.push({ unit: u, topic: t });
        }
      });
    });

    return (
      '<section class="card surf-lavender" style="background:var(--bg-paper);">' +
        '<span class="pill surf-lavender tx-lavender">✨ CSE 423 • Complete Beginner Digital Notebook</span>' +
        '<h1 class="font-hand" style="font-size:2.75rem;margin:0.5rem 0;line-height:1.1;">Virtualization &amp; Cloud Computing <span class="marker-highlight">Made Super Easy</span></h1>' +
        (showEn ? '<p style="margin:0.5rem 0;max-width:740px;">Welcome! Even with zero prior background in Virtualization, Distributed Systems, or AWS, these digital handwritten notes explain every syllabus topic from scratch using everyday real-life examples, interactive diagrams, 244+ MCQs, and all 8 lab practicals.</p>' : '') +
        (showHi ? '<p style="margin:0.5rem 0;max-width:740px;color:var(--text-muted);"><strong>Hinglish:</strong> Agar aapko Virtualization, Cloud ya AWS bilkul zero se samajhna hai, toh yeh notebook aapke liye hi hai! Har topic pehle aasan English mein aur turant baad natural Hinglish mein samjhaya gaya hai.</p>' : '') +
        '<div class="grid-2" style="margin-top:1.15rem;">' +
          '<div class="box surf-alt">' +
            '<div style="display:flex;justify-content:space-between;font-size:0.98rem;font-weight:700;margin-bottom:0.45rem;">' +
              '<span>✓ Overall Course Progress</span>' +
              '<span class="font-mono">' + doneCount + ' / ' + totalTopics + ' Topics (' + pct + '%)</span>' +
            '</div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
          '</div>' +
          '<div class="box surf-blue" style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">' +
            '<div><div class="box-title tx-blue" style="margin-bottom:2px;">Continue Learning</div><div style="font-size:1.0rem;font-weight:700;">' + esc(contUnit.roman + ': ' + contUnit.title) + '</div></div>' +
            '<button class="btn btn-blue" data-nav="' + esc(appState.lastVisited ? appState.lastVisited.pageId : 'unit-1') + '" ' + (appState.lastVisited && appState.lastVisited.topicId ? 'data-topic="' + esc(appState.lastVisited.topicId) + '"' : '') + '>Resume →</button>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="grid-5">' +
        [
          ['aws-hub', '☁️ AWS Learning Hub', 'EC2, S3, IAM, RDS, Lambda', 'surf-peach'],
          ['practicals', '🧪 Practical Lab (8)', 'VMware + AWS Step-by-Step', 'surf-mint'],
          ['mcq', '❓ MCQ Bank (' + DATA.TOTAL_MCQ_COUNT + ')', '40+ Qs/Unit + Hinglish', 'surf-pink'],
          ['concepts', '📚 Concepts & Tables', 'Glossary + 13 Comparisons', 'surf-blue'],
          ['revision', '📝 Revision Sheets', '1-Page Exam Cheat Sheets', 'surf-yellow'],
        ].map(function (c) {
          return '<button class="box box-2 ' + c[3] + '" data-nav="' + c[0] + '" style="text-align:left;cursor:pointer;font-family:inherit;">' +
            '<div style="font-weight:800;font-size:1.0rem;">' + c[1] + '</div>' +
            '<div style="font-size:1.0rem;color:var(--text-muted);margin-top:4px;">' + c[2] + '</div>' +
          '</button>';
        }).join('') +
      '</section>' +

      '<section>' +
        '<h2 class="font-hand" style="font-size:2rem;margin:0 0 0.75rem;">Six Official Syllabus Units</h2>' +
        '<div class="grid-3">' +
          DATA.UNITS.map(function (u) {
            var uDone = u.topics.filter(function (t) { return appState.completed.indexOf(t.id) !== -1; }).length;
            var uPct = Math.round((uDone / u.topics.length) * 100);
            return (
              '<div class="box box-2 surf-' + u.accent + '" data-nav="' + u.pageId + '" style="cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;gap:0.75rem;">' +
                '<div>' +
                  '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem;">' +
                    '<span class="pill" style="background:var(--bg-paper);">' + esc(u.roman) + '</span>' +
                    '<span class="font-mono" style="font-size:1.0rem;font-weight:700;">' + uDone + '/' + u.topics.length + ' Done</span>' +
                  '</div>' +
                  '<h3 class="font-hand" style="font-size:1.55rem;margin:0;line-height:1.15;">' + esc(u.title) + '</h3>' +
                  '<p style="font-size:0.92rem;color:var(--text-muted);margin:0.45rem 0 0;">' + esc(u.description) + '</p>' +
                '</div>' +
                '<div>' +
                  '<div class="progress-track" style="height:6px;margin-bottom:0.5rem;"><div class="progress-fill" style="width:' + uPct + '%;"></div></div>' +
                  '<div style="display:flex;justify-content:space-between;font-size:1.0rem;font-weight:700;"><span>📖 ' + u.topics.length + ' Topics</span><span>Open Notes →</span></div>' +
                '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</section>' +

      '<section class="grid-2">' +
        '<div class="card">' +
          '<h3 class="font-hand" style="font-size:1.6rem;margin:0 0 0.6rem;">🔖 Your Bookmarked Topics (' + bookmarkedList.length + ')</h3>' +
          (bookmarkedList.length === 0
            ? '<p style="margin:0;font-size:1.0rem;color:var(--text-muted);">No bookmarks yet! Click <strong>Bookmark</strong> on any topic card to save it here.</p>'
            : '<div style="display:flex;flex-direction:column;gap:0.45rem;">' +
                bookmarkedList.map(function (b) {
                  return '<button class="box surf-yellow" data-nav="' + b.unit.pageId + '" data-topic="' + esc(b.topic.id) + '" style="text-align:left;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-family:inherit;">' +
                    '<div><div class="tx-yellow" style="font-size:11px;font-weight:800;">' + esc(b.unit.roman) + '</div><div style="font-size:0.98rem;font-weight:700;">' + esc(b.topic.title) + '</div></div><span>→</span>' +
                  '</button>';
                }).join('') +
              '</div>') +
        '</div>' +
        renderStickyNote({
          type: 'examTip',
          title: 'How to Master CSE423 in 3 Simple Steps',
          content: '1. Read each topic’s Real-Life Example + Easy English + Hinglish. 2. Try the Interactive Diagrams. 3. Solve the 40+ Unit MCQs and review the 1-page Revision Sheet before exams!',
          hinglish: 'Exam mein top karne ka formula: Pehle Real-life Example aur Hinglish samjho, phir Interactive Diagrams dekho, aur end mein Unit MCQs + 1-Page Revision Sheet zarur padho!',
        }) +
      '</section>'
    );
  }

  function renderUnitPage(unit) {
    var done = unit.topics.filter(function (t) { return appState.completed.indexOf(t.id) !== -1; }).length;
    return (
      '<section class="card surf-lavender" style="background:var(--bg-paper);">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.5rem;margin-bottom:0.4rem;">' +
          '<span class="pill surf-lavender tx-lavender">' + esc(unit.roman) + ' • Official Syllabus Notes</span>' +
          '<span class="pill surf-mint tx-mint">✓ ' + done + ' / ' + unit.topics.length + ' Topics Completed</span>' +
        '</div>' +
        '<h1 class="font-hand" style="font-size:2.4rem;margin:0;">' + esc(unit.title) + '</h1>' +
        '<p style="font-size:1.02rem;color:var(--text-muted);margin:0.45rem 0 1rem;">' + esc(unit.description) + '</p>' +
        '<div class="grid-2" style="margin-bottom:1rem;">' +
          unit.syllabusSections.map(function (sec) {
            return '<div class="box surf-alt"><div class="box-title" style="color:var(--text-soft);">Syllabus: ' + esc(sec.heading) + '</div><ul style="margin:0;padding-left:1.1rem;font-size:0.94rem;">' +
              sec.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') +
            '</ul></div>';
          }).join('') +
        '</div>' +
        '<div class="no-print" style="display:flex;flex-wrap:wrap;gap:0.45rem;">' +
          '<button class="btn" data-expand-all="' + unit.id + '" type="button">↕ Expand All Topics</button>' +
          '<button class="btn" data-collapse-all="' + unit.id + '" type="button">⊟ Collapse All</button>' +
          '<button class="btn surf-pink tx-pink" data-mcq-unit="' + unit.id + '" type="button">❓ Practice ' + esc(unit.roman) + ' MCQs</button>' +
          '<button class="btn surf-yellow tx-yellow" data-rev-unit="' + unit.id + '" type="button">📝 ' + esc(unit.roman) + ' Revision Sheet</button>' +
        '</div>' +
      '</section>' +

      (unit.unitStickyNotes && unit.unitStickyNotes.length
        ? '<section class="grid-2">' + unit.unitStickyNotes.map(renderStickyNote).join('') + '</section>'
        : '') +

      '<section id="unitDiagramsContainer">' + DIAGRAMS.renderUnit(unit.id, appState.langMode) + '</section>' +

      '<section style="display:flex;flex-direction:column;gap:0.9rem;">' +
        '<h2 class="font-hand" style="font-size:2rem;margin:0;">Topic-by-Topic Beginner Notes (English + Hinglish)</h2>' +
        unit.topics.map(renderTopicCard).join('') +
      '</section>' +

      (unit.comparisons.length
        ? '<section style="display:flex;flex-direction:column;gap:1rem;"><h2 class="font-hand" style="font-size:2rem;margin:0;">Important Comparison Tables (' + esc(unit.roman) + ')</h2>' +
            unit.comparisons.map(renderComparisonTable).join('') +
          '</section>'
        : '')
    );
  }

  function renderConceptsPage() {
    var allCmp = DATA.EXTRA_COMPARISONS.concat(
      DATA.UNITS.reduce(function (acc, u) { return acc.concat(u.comparisons); }, [])
    );
    var filteredCmp = appState.conceptsUnit === 'all'
      ? allCmp
      : allCmp.filter(function (c) { return c.unitId === appState.conceptsUnit; });
    var q = appState.conceptsQuery.trim().toLowerCase();
    var filteredTerms = DATA.GLOSSARY_TERMS.filter(function (t) {
      var uOk = appState.conceptsUnit === 'all' || t.unitId === appState.conceptsUnit;
      var qOk = !q || t.term.toLowerCase().indexOf(q) !== -1 || t.english.toLowerCase().indexOf(q) !== -1 || t.hinglish.toLowerCase().indexOf(q) !== -1;
      return uOk && qOk;
    });
    var showEn = appState.langMode === 'both' || appState.langMode === 'english';
    var showHi = appState.langMode === 'both' || appState.langMode === 'hinglish';

    return (
      '<section class="card surf-blue" style="background:var(--bg-paper);">' +
        '<span class="pill surf-blue tx-blue">📚 Important Concepts &amp; Comparison Tables</span>' +
        '<h1 class="font-hand" style="font-size:2.4rem;margin:0.35rem 0;">Key Terms &amp; Exam Comparisons</h1>' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.75rem;margin-top:0.75rem;">' +
          '<div style="display:flex;gap:0.4rem;">' +
            '<button class="btn ' + (appState.conceptsTab === 'comparisons' ? 'btn-blue' : '') + '" data-concepts-tab="comparisons">Comparison Tables (' + allCmp.length + ')</button>' +
            '<button class="btn ' + (appState.conceptsTab === 'glossary' ? 'btn-blue' : '') + '" data-concepts-tab="glossary">Important Terms (' + DATA.GLOSSARY_TERMS.length + ')</button>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.3rem;">' +
            '<button class="btn ' + (appState.conceptsUnit === 'all' ? 'btn-primary' : '') + '" data-concepts-unit="all">All Units</button>' +
            [1, 2, 3, 4, 5, 6].map(function (u) {
              return '<button class="btn ' + (appState.conceptsUnit === u ? 'btn-primary' : '') + '" data-concepts-unit="' + u + '">Unit ' + u + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +
      (appState.conceptsTab === 'comparisons'
        ? filteredCmp.map(renderComparisonTable).join('')
        : '<input id="glossarySearchInput" type="text" class="search-input" style="max-width:360px;" placeholder="Filter glossary terms..." value="' + esc(appState.conceptsQuery) + '" />' +
          '<div class="grid-2">' +
            filteredTerms.map(function (item) {
              return '<div class="card">' +
                '<span class="pill surf-lavender tx-lavender">Unit ' + item.unitId + ' • ' + esc(item.category) + '</span>' +
                '<h3 class="font-hand" style="font-size:1.55rem;margin:0.35rem 0;">' + esc(item.term) + '</h3>' +
                (showEn ? '<p style="margin:0;font-size:1.0rem;">' + fmt(item.english) + '</p>' : '') +
                (showHi ? '<p style="margin:0.35rem 0 0;font-size:0.98rem;color:var(--text-muted);"><strong>Hinglish: </strong>' + fmt(item.hinglish) + '</p>' : '') +
                (item.examTip ? '<div class="box surf-yellow" style="margin-top:0.5rem;padding:0.45rem 0.7rem;font-size:0.92rem;font-weight:700;">Exam Tip: ' + fmt(item.examTip) + '</div>' : '') +
              '</div>';
            }).join('') +
          '</div>')
    );
  }

  function renderAwsHubPage() {
    var showEn = appState.langMode === 'both' || appState.langMode === 'english';
    var showHi = appState.langMode === 'both' || appState.langMode === 'hinglish';
    var list = appState.awsFilter === 'All'
      ? DATA.AWS_SERVICES
      : DATA.AWS_SERVICES.filter(function (s) { return s.category === appState.awsFilter; });

    return (
      '<section class="card surf-peach" style="background:var(--bg-paper);">' +
        '<span class="pill surf-peach tx-peach">☁️ Units IV, V &amp; VI Special Section</span>' +
        '<h1 class="font-hand" style="font-size:2.4rem;margin:0.35rem 0;">AWS Learning Hub (Beginner Zero-to-Hero)</h1>' +
        '<div class="grid-2" style="margin-top:0.75rem;">' +
          '<div class="box surf-blue"><strong class="tx-blue">What is AWS?</strong>' +
            (showEn ? '<p style="margin:0.35rem 0 0;font-size:1.0rem;">' + esc(DATA.AWS_INTRO.whatIsAws) + '</p>' : '') +
            (showHi ? '<p style="margin:0.35rem 0 0;font-size:0.98rem;color:var(--text-muted);"><strong>Hinglish: </strong>' + esc(DATA.AWS_INTRO.whatIsAwsHinglish) + '</p>' : '') +
          '</div>' +
          '<div class="box surf-mint"><strong class="tx-mint">Why Do Companies Use AWS?</strong>' +
            (showEn ? '<ul style="margin:0.35rem 0 0;padding-left:1.1rem;font-size:0.96rem;">' + DATA.AWS_INTRO.whyCompaniesUseAws.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' : '') +
            (showHi ? '<ul style="margin:0.35rem 0 0;padding-left:1.1rem;font-size:0.94rem;color:var(--text-muted);">' + DATA.AWS_INTRO.whyCompaniesUseAwsHinglish.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' : '') +
          '</div>' +
        '</div>' +
      '</section>' +
      DIAGRAMS.renderUnit(4, appState.langMode) +
      DIAGRAMS.renderUnit(6, appState.langMode) +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;">' +
        '<h2 class="font-hand" style="font-size:2rem;margin:0;">Core AWS Services (10-Point Breakdown)</h2>' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;">' +
          ['All', 'Security & Identity', 'Compute', 'Storage', 'Database'].map(function (cat) {
            return '<button class="btn ' + (appState.awsFilter === cat ? 'btn-peach' : '') + '" data-aws-filter="' + esc(cat) + '">' + esc(cat) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      list.map(function (svc) {
        return '<article class="card" style="display:flex;flex-direction:column;gap:0.85rem;">' +
          '<div style="border-bottom:1px solid var(--border-color);padding-bottom:0.6rem;">' +
            '<span class="pill surf-peach tx-peach">' + esc(svc.category) + '</span>' +
            '<h3 class="font-hand" style="font-size:1.85rem;margin:0.25rem 0 0;">' + esc(svc.name) + '</h3>' +
            '<p style="margin:0;font-size:0.96rem;color:var(--text-muted);">' + fmt(svc.tagline) + '</p>' +
          '</div>' +
          '<div class="grid-2" style="font-size:1.0rem;">' +
            '<div class="box surf-lavender"><strong>1. What it is:</strong> ' + fmt(svc.whatIsIt) + '</div>' +
            '<div class="box surf-peach"><strong>2. Why it is used:</strong> ' + fmt(svc.whyUsed) + '</div>' +
          '</div>' +
          '<div class="box surf-alt" style="font-size:1.0rem;"><strong>3. How it works:</strong><ol style="margin:0.3rem 0 0;padding-left:1.25rem;">' +
            svc.howItWorks.map(function (s) { return '<li>' + fmt(s) + '</li>'; }).join('') +
          '</ol></div>' +
          '<div class="grid-2" style="font-size:1.0rem;">' +
            '<div class="box surf-blue"><strong>4. Real-Life Example:</strong> ' + fmt(svc.realLifeExample) + '</div>' +
            '<div class="box surf-mint"><strong>5. When to use it:</strong><ul style="margin:0.3rem 0 0;padding-left:1.1rem;">' + svc.whenToUse.map(function (w) { return '<li>' + fmt(w) + '</li>'; }).join('') + '</ul></div>' +
          '</div>' +
          '<div class="grid-3" style="font-size:0.94rem;">' +
            '<div class="box surf-alt"><strong>6. Key Features</strong><ul style="margin:0.3rem 0 0;padding-left:1rem;">' + svc.keyFeatures.map(function (f) { return '<li>' + fmt(f) + '</li>'; }).join('') + '</ul></div>' +
            '<div class="box surf-alt"><strong>7. Advantages</strong><ul style="margin:0.3rem 0 0;padding-left:1rem;">' + svc.advantages.map(function (a) { return '<li>' + fmt(a) + '</li>'; }).join('') + '</ul></div>' +
            '<div class="box surf-pink"><strong>8. Difference from Similar</strong><p style="margin:0.3rem 0 0;">' + fmt(svc.differenceFromSimilar) + '</p></div>' +
          '</div>' +
          '<div class="grid-2" style="font-size:1.0rem;">' +
            (showEn ? '<div class="box box-2 surf-blue" style="background:var(--bg-paper);"><strong class="tx-blue">9. Easy English: </strong>' + fmt(svc.easyEnglish) + '</div>' : '') +
            (showHi ? '<div class="box box-2 surf-yellow"><strong class="tx-yellow">10. Hinglish: </strong>' + fmt(svc.hinglish) + '</div>' : '') +
          '</div>' +
        '</article>';
      }).join('')
    );
  }

  function renderPracticalsPage() {
    var lab = DATA.PRACTICALS.find(function (p) { return p.id === appState.labId; }) || DATA.PRACTICALS[0];
    var showEn = appState.langMode === 'both' || appState.langMode === 'english';
    var showHi = appState.langMode === 'both' || appState.langMode === 'hinglish';

    return (
      '<section class="card surf-mint" style="background:var(--bg-paper);">' +
        '<span class="pill surf-mint tx-mint">🧪 Hands-On Syllabus Practicals (8 Labs)</span>' +
        '<h1 class="font-hand" style="font-size:2.4rem;margin:0.35rem 0;">Practical Lab Manual</h1>' +
        '<div class="grid-4" style="margin-top:0.85rem;">' +
          DATA.PRACTICALS.map(function (p) {
            return '<button class="box box-2 ' + (appState.labId === p.id ? 'surf-mint tx-mint' : 'surf-alt') + '" data-lab="' + p.id + '" style="text-align:left;cursor:pointer;font-family:inherit;padding:0.65rem 0.75rem;">' +
              '<div style="font-size:11px;font-weight:800;text-transform:uppercase;">Lab ' + p.id + ' • ' + esc(p.category) + '</div>' +
              '<div style="font-size:1.0rem;font-weight:700;margin-top:2px;">' + esc(p.title.replace('Practical ' + p.id + ': ', '')) + '</div>' +
            '</button>';
          }).join('') +
        '</div>' +
      '</section>' +
      (lab.id === 1 ? DIAGRAMS.renderPracticalLab1(appState.langMode) : '') +
      '<article class="card" style="display:flex;flex-direction:column;gap:1rem;">' +
        '<div><span class="pill surf-blue tx-blue">' + esc(lab.category) + ' Practical • Experiment ' + lab.id + '</span>' +
        '<h2 class="font-hand" style="font-size:2rem;margin:0.35rem 0 0;">' + esc(lab.title) + '</h2></div>' +
        (lab.costWarning ? '<div class="box box-2 surf-danger tx-danger" style="font-size:1.0rem;"><strong>⚠️ AWS Billing &amp; Pricing Safety Warning:</strong><p style="margin:0.25rem 0 0;">' + fmt(lab.costWarning) + '</p></div>' : '') +
        '<div class="grid-3" style="font-size:0.98rem;">' +
          '<div class="box surf-lavender"><div class="box-title tx-lavender">Objective</div><p style="margin:0;">' + fmt(lab.objective) + '</p></div>' +
          '<div class="box surf-alt"><div class="box-title">Requirements</div><ul style="margin:0;padding-left:1rem;font-size:0.94rem;">' + lab.requirements.map(function (r) { return '<li>' + fmt(r) + '</li>'; }).join('') + '</ul></div>' +
          '<div class="box surf-peach"><div class="box-title tx-peach">Concepts Required</div><ul style="margin:0;padding-left:1rem;font-size:0.94rem;">' + lab.conceptsRequired.map(function (c) { return '<li>' + fmt(c) + '</li>'; }).join('') + '</ul></div>' +
        '</div>' +
        '<div><h3 class="font-hand" style="font-size:1.65rem;margin:0 0 0.6rem;">Step-by-Step Procedure</h3><div style="display:flex;flex-direction:column;gap:0.6rem;">' +
          lab.steps.map(function (s) {
            return '<div class="box surf-alt" style="display:flex;gap:0.75rem;align-items:flex-start;">' +
              '<span style="width:26px;height:26px;border-radius:999px;background:var(--pastel-blue-tx);color:#fff;font-size:12px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">' + s.stepNumber + '</span>' +
              '<div style="font-size:1.0rem;"><strong>' + esc(s.title) + '</strong><p style="margin:0.2rem 0 0;">' + fmt(s.detail) + '</p>' +
              (showHi && s.hinglishHint ? '<p style="margin:0.25rem 0 0;font-size:0.94rem;color:var(--text-muted);"><strong>Hinglish Hint: </strong>' + fmt(s.hinglishHint) + '</p>' : '') +
              '</div></div>';
          }).join('') +
        '</div></div>' +
        '<div class="box surf-mint"><strong class="tx-mint">✓ Expected Output:</strong><p style="margin:0.2rem 0 0;font-size:1.0rem;">' + fmt(lab.expectedOutput) + '</p></div>' +
        '<div class="grid-2" style="font-size:1.0rem;">' +
          (showEn ? '<div class="box box-2 surf-blue" style="background:var(--bg-paper);"><strong class="tx-blue">Easy English Explanation: </strong>' + fmt(lab.easyEnglish) + '</div>' : '') +
          (showHi ? '<div class="box box-2 surf-yellow"><strong class="tx-yellow">Hinglish Explanation: </strong>' + fmt(lab.hinglish) + '</div>' : '') +
        '</div>' +
        (lab.referenceLinks && lab.referenceLinks.length
          ? '<div class="box surf-blue"><strong style="display:block;margin-bottom:0.4rem;font-size:0.98rem;">Official Course Video Resources:</strong><div style="display:flex;flex-wrap:wrap;gap:0.4rem;">' +
              lab.referenceLinks.map(function (l) {
                return '<a href="' + esc(l.url) + '" target="_blank" rel="noreferrer" class="btn" style="text-decoration:none;color:var(--pastel-blue-tx);">' + esc(l.label) + ' ↗</a>';
              }).join('') +
            '</div></div>'
          : '') +
        '<div class="grid-2" style="font-size:0.96rem;">' +
          '<div class="box surf-danger"><strong class="tx-danger">🛠️ Common Errors &amp; Solutions</strong>' +
            lab.commonErrors.map(function (e) {
              return '<div style="margin-top:0.45rem;"><strong>Error:</strong> ' + fmt(e.error) + '<br><strong>Fix:</strong> ' + fmt(e.solution) + '</div>';
            }).join('') +
          '</div>' +
          '<div class="box surf-lavender"><strong class="tx-lavender">❓ Important Viva Questions</strong>' +
            lab.vivaQuestions.map(function (v) {
              return '<div style="margin-top:0.45rem;"><strong>Q:</strong> ' + fmt(v.question) + (showEn ? '<br><strong>A:</strong> ' + fmt(v.answerEnglish) : '') + (showHi ? '<br><span style="color:var(--text-muted);"><strong>Hinglish:</strong> ' + fmt(v.answerHinglish) + '</span>' : '') + '</div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderMcqPage() {
    var u = appState.mcqUnit;
    var deck = getMcqDeck(u, false);
    var showEn = appState.langMode === 'both' || appState.langMode === 'english';
    var showHi = appState.langMode === 'both' || appState.langMode === 'hinglish';

    var subCount = 0;
    var rightCount = 0;
    deck.forEach(function (q) {
      if (appState.mcqSubmitted[q.id]) {
        subCount++;
        if (appState.mcqAnswers[q.id] === q.shuffledCorrectIndex) rightCount++;
      }
    });
    var wrongCount = subCount - rightCount;

    var visible = deck.filter(function (q) {
      if (appState.mcqFilter === 'incorrect') return appState.mcqSubmitted[q.id] && appState.mcqAnswers[q.id] !== q.shuffledCorrectIndex;
      if (appState.mcqFilter === 'unanswered') return !appState.mcqSubmitted[q.id];
      return true;
    });

    return (
      '<section class="card surf-pink" style="background:var(--bg-paper);">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.4rem;">' +
          '<span class="pill surf-pink tx-pink">❓ Exam Prep • ' + DATA.TOTAL_MCQ_COUNT + ' Total MCQs Across 6 Units</span>' +
          '<div style="display:flex;gap:0.4rem;font-size:1.0rem;font-weight:800;">' +
            '<span class="pill surf-mint tx-mint">✓ Correct: ' + rightCount + '</span>' +
            '<span class="pill surf-danger tx-danger">✗ Incorrect: ' + wrongCount + '</span>' +
            '<span class="pill surf-alt font-mono">Score: ' + rightCount + '/' + deck.length + '</span>' +
          '</div>' +
        '</div>' +
        '<h1 class="font-hand" style="font-size:2.4rem;margin:0;">Interactive MCQ Practice Test</h1>' +
        '<p style="font-size:0.98rem;color:var(--text-muted);margin:0.35rem 0 0.9rem;">Pick an option and click <strong>Submit Answer</strong> to reveal Easy English &amp; Hinglish explanations. Restart shuffles both questions and options!</p>' +
        '<div class="grid-6" style="margin-bottom:0.9rem;">' +
          DATA.UNITS.map(function (unit) {
            return '<button class="box box-2 ' + (u === unit.id ? 'surf-pink tx-pink' : 'surf-alt') + '" data-mcq-switch="' + unit.id + '" style="text-align:left;cursor:pointer;padding:0.55rem 0.7rem;font-family:inherit;">' +
              '<div style="font-size:1.0rem;font-weight:800;">' + esc(unit.roman) + '</div>' +
              '<div style="font-size:0.98rem;font-weight:600;">' + DATA.ALL_MCQS[unit.id].length + ' MCQs</div>' +
            '</button>';
          }).join('') +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.5rem;">' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;">' +
            '<button class="btn ' + (appState.mcqFilter === 'all' ? 'btn-primary' : '') + '" data-mcq-filter="all">All (' + deck.length + ')</button>' +
            '<button class="btn ' + (appState.mcqFilter === 'unanswered' ? 'btn-primary' : '') + '" data-mcq-filter="unanswered">Unanswered (' + (deck.length - subCount) + ')</button>' +
            '<button class="btn ' + (appState.mcqFilter === 'incorrect' ? 'btn-primary' : '') + '" data-mcq-filter="incorrect">Incorrect (' + wrongCount + ')</button>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;">' +
            '<button class="btn btn-mint" id="mcqSubmitAllBtn" type="button">Submit All Selected</button>' +
            '<button class="btn btn-blue" id="mcqShuffleBtn" type="button">🔀 Retry &amp; Shuffle Qs + Options</button>' +
          '</div>' +
        '</div>' +
      '</section>' +
      (visible.length === 0
        ? '<div class="card" style="text-align:center;color:var(--text-muted);">No questions match this filter right now.</div>'
        : visible.map(function (q, idx) {
            var picked = appState.mcqAnswers[q.id];
            var isSub = !!appState.mcqSubmitted[q.id];
            var isOk = isSub && picked === q.shuffledCorrectIndex;
            return (
              '<div class="card ' + (isSub ? (isOk ? 'surf-mint' : 'surf-danger') : '') + '" style="background:var(--bg-paper);">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">' +
                  '<span class="pill surf-alt">Q' + (idx + 1) + ' • ' + esc(q.topic) + '</span>' +
                  '<span class="pill ' + (q.difficulty === 'Easy' ? 'surf-mint tx-mint' : q.difficulty === 'Medium' ? 'surf-yellow tx-yellow' : 'surf-lavender tx-lavender') + '">' + esc(q.difficulty) + '</span>' +
                '</div>' +
                '<h3 style="margin:0 0 0.75rem;font-size:1rem;">' + fmt(q.question) + '</h3>' +
                '<div class="grid-2" style="gap:0.55rem;">' +
                  q.shuffledOptions.map(function (opt, oIdx) {
                    var cls = 'mcq-opt';
                    if (isSub) {
                      if (oIdx === q.shuffledCorrectIndex) cls += ' correct';
                      else if (picked === oIdx) cls += ' wrong';
                    } else if (picked === oIdx) {
                      cls += ' picked';
                    }
                    return '<button class="' + cls + '" data-mcq-pick="' + esc(q.id) + ':' + oIdx + '" ' + (isSub ? 'disabled' : '') + ' type="button">' +
                      '<span class="font-mono" style="font-weight:800;">' + String.fromCharCode(65 + oIdx) + '.</span>' +
                      '<span>' + fmt(opt) + '</span>' +
                    '</button>';
                  }).join('') +
                '</div>' +
                (!isSub
                  ? '<div style="margin-top:0.75rem;"><button class="btn btn-primary" data-mcq-submit="' + esc(q.id) + '" ' + (picked === undefined ? 'disabled' : '') + ' type="button">Submit Answer</button></div>'
                  : '<div class="box surf-alt" style="margin-top:0.8rem;font-size:0.98rem;">' +
                      '<div class="' + (isOk ? 'tx-mint' : 'tx-danger') + '" style="font-weight:800;margin-bottom:4px;">' +
                        (isOk ? '✓ Correct Answer!' : '✗ Incorrect — Correct Option is ' + String.fromCharCode(65 + q.shuffledCorrectIndex) + '.') +
                      '</div>' +
                      (showEn ? '<p style="margin:0;"><strong>Why: </strong>' + fmt(q.englishExplanation) + '</p>' : '') +
                      (showHi ? '<p style="margin:0.25rem 0 0;color:var(--text-muted);"><strong>Hinglish: </strong>' + fmt(q.hinglishExplanation) + '</p>' : '') +
                    '</div>') +
              '</div>'
            );
          }).join(''))
    );
  }

  function renderRevisionPage() {
    var sheet = DATA.REVISION_SHEETS.find(function (s) { return s.unitId === appState.revUnit; }) || DATA.REVISION_SHEETS[0];
    var showEn = appState.langMode === 'both' || appState.langMode === 'english';
    var showHi = appState.langMode === 'both' || appState.langMode === 'hinglish';

    return (
      '<section class="card surf-yellow no-print" style="background:var(--bg-paper);">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.8rem;">' +
          '<div><span class="pill surf-yellow tx-yellow">📝 One-Page Exam Cheat Sheets</span><h1 class="font-hand" style="font-size:2.4rem;margin:0.25rem 0 0;">Final Revision Sheets</h1></div>' +
          '<button class="btn btn-yellow" id="revPrintBtn" type="button">🖨️ Print This 1-Page Sheet</button>' +
        '</div>' +
        '<div class="grid-6">' +
          DATA.UNITS.map(function (u) {
            return '<button class="box box-2 ' + (appState.revUnit === u.id ? 'surf-yellow tx-yellow' : 'surf-alt') + '" data-rev-pick="' + u.id + '" style="text-align:left;cursor:pointer;padding:0.55rem 0.7rem;font-family:inherit;">' +
              '<div style="font-size:1.0rem;font-weight:800;">' + esc(u.roman) + '</div>' +
              '<div style="font-size:0.7rem;">' + esc(u.shortTitle) + '</div>' +
            '</button>';
          }).join('') +
        '</div>' +
      '</section>' +
      '<article class="card surf-yellow" style="background:var(--bg-paper);display:flex;flex-direction:column;gap:1.1rem;">' +
        '<div style="border-bottom:2px solid var(--border-color);padding-bottom:0.65rem;">' +
          '<div class="tx-yellow" style="font-size:11px;font-weight:800;text-transform:uppercase;">CSE 423 • Quick Exam Sheet</div>' +
          '<h2 class="font-hand" style="font-size:2.2rem;margin:0;">' + esc(sheet.title) + '</h2>' +
          '<p style="margin:0.2rem 0 0;font-size:0.98rem;color:var(--text-muted);">' + esc(sheet.subtitle) + '</p>' +
        '</div>' +
        '<div><h3 class="font-hand tx-blue" style="font-size:1.5rem;margin:0 0 0.5rem;">1. Important Definitions</h3><div class="grid-2">' +
          sheet.definitions.map(function (d) {
            return '<div class="box surf-alt" style="font-size:0.96rem;"><strong>' + esc(d.term) + '</strong>' + (showEn ? '<div style="margin-top:3px;">' + fmt(d.meaning) + '</div>' : '') + (showHi ? '<div style="margin-top:3px;color:var(--text-muted);"><strong>Hinglish:</strong> ' + fmt(d.hinglish) + '</div>' : '') + '</div>';
          }).join('') +
        '</div></div>' +
        '<div><h3 class="font-hand tx-lavender" style="font-size:1.5rem;margin:0 0 0.5rem;">2. Important Differences</h3><div style="display:flex;flex-direction:column;gap:0.45rem;">' +
          sheet.keyDifferences.map(function (k) {
            return '<div class="box surf-lavender" style="font-size:0.96rem;"><strong>' + esc(k.title) + ': </strong>' + fmt(k.summary) + '</div>';
          }).join('') +
        '</div></div>' +
        '<div class="grid-2">' +
          '<div class="box surf-mint"><h3 class="font-hand tx-mint" style="font-size:1.45rem;margin:0 0 0.45rem;">3. Must-Know Terminology</h3><div style="display:flex;flex-wrap:wrap;gap:0.35rem;">' +
            sheet.terminology.map(function (t) { return '<span class="box" style="padding:3px 9px;background:var(--bg-paper);font-size:1.0rem;font-weight:700;">' + esc(t) + '</span>'; }).join('') +
          '</div></div>' +
          '<div class="box surf-peach"><h3 class="font-hand tx-peach" style="font-size:1.45rem;margin:0 0 0.45rem;">4. Architecture &amp; Key Numbers</h3><ul style="margin:0;padding-left:1.1rem;font-size:0.94rem;">' +
            sheet.architectureAndNumbers.map(function (a) { return '<li>' + fmt(a) + '</li>'; }).join('') +
          '</ul></div>' +
        '</div>' +
        '<div class="grid-2" style="font-size:0.96rem;">' +
          (showEn ? '<div class="box surf-blue"><strong class="tx-blue">5. High-Yield Exam Points (English)</strong><ul style="margin:0.35rem 0 0;padding-left:1.1rem;">' + sheet.examPointsEnglish.map(function (e) { return '<li>' + fmt(e) + '</li>'; }).join('') + '</ul></div>' : '') +
          (showHi ? '<div class="box surf-yellow"><strong class="tx-yellow">6. Exam Points (Hinglish)</strong><ul style="margin:0.35rem 0 0;padding-left:1.1rem;">' + sheet.examPointsHinglish.map(function (h) { return '<li>' + fmt(h) + '</li>'; }).join('') + '</ul></div>' : '') +
        '</div>' +
      '</article>'
    );
  }

  function renderSidebar() {
    var nav = document.getElementById('sidebarNav');
    var core = [
      ['home', '🏠 Home & Progress'],
      ['aws-hub', '☁️ AWS Learning Hub'],
      ['practicals', '🧪 Practical Lab (8 Labs)'],
      ['mcq', '❓ MCQ Practice (' + DATA.TOTAL_MCQ_COUNT + ' Qs)'],
      ['concepts', '📚 Important Concepts'],
      ['revision', '📝 Final Revision Sheets'],
    ];

    var html = '<div><div class="nav-group-label">Study Workspace</div>';
    core.forEach(function (item) {
      html += '<button class="nav-btn ' + (appState.page === item[0] ? 'active' : '') + '" data-nav="' + item[0] + '" type="button"><span>' + item[1] + '</span></button>';
    });
    html += '</div>';

    html += '<div><div class="nav-group-label">Six Syllabus Units</div>';
    DATA.UNITS.forEach(function (u) {
      var done = u.topics.filter(function (t) { return appState.completed.indexOf(t.id) !== -1; }).length;
      var active = appState.page === u.pageId;
      html += '<button class="nav-btn ' + (active ? 'active' : '') + '" data-nav="' + u.pageId + '" type="button">' +
        '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📖 <strong>' + esc(u.roman) + ':</strong> <span style="font-size:0.92rem;">' + esc(u.shortTitle) + '</span></span>' +
        '<span class="nav-badge">' + done + '/' + u.topics.length + '</span>' +
      '</button>';
      if (active) {
        html += '<div class="subnav-list">' +
          u.topics.map(function (t) {
            var ok = appState.completed.indexOf(t.id) !== -1;
            return '<button class="subnav-btn" data-nav="' + u.pageId + '" data-topic="' + esc(t.id) + '" type="button">' + (ok ? '✓ ' : '• ') + esc(t.title) + '</button>';
          }).join('') +
        '</div>';
      }
    });
    html += '</div>';
    nav.innerHTML = html;
  }

  function renderMain() {
    var root = document.getElementById('appContent');
    var unit = DATA.UNITS.find(function (u) { return u.pageId === appState.page; });
    if (appState.page === 'home') root.innerHTML = renderHome();
    else if (unit) root.innerHTML = renderUnitPage(unit);
    else if (appState.page === 'concepts') root.innerHTML = renderConceptsPage();
    else if (appState.page === 'aws-hub') root.innerHTML = renderAwsHubPage();
    else if (appState.page === 'practicals') root.innerHTML = renderPracticalsPage();
    else if (appState.page === 'mcq') root.innerHTML = renderMcqPage();
    else if (appState.page === 'revision') root.innerHTML = renderRevisionPage();

    renderSidebar();
    syncTopbarUI();
  }

  function syncTopbarUI() {
    document.documentElement.setAttribute('data-theme', appState.theme);
    document.getElementById('themeToggleBtn').textContent = appState.theme === 'light' ? '🌙' : '☀️';
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === appState.langMode);
    });
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('mobileBackdrop').hidden = true;
  }

  function navigateTo(page, topicId) {
    appState.page = page;
    appState.focusTopicId = topicId || null;

    var unit = DATA.UNITS.find(function (u) { return u.pageId === page; });
    if (unit && topicId) {
      appState.collapsedTopics[topicId] = false;
    }

    if (page !== 'home') {
      appState.lastVisited = { pageId: page, topicId: topicId || null };
      localStorage.setItem(KEYS.last, JSON.stringify(appState.lastVisited));
    }

    closeMobileSidebar();
    renderMain();

    if (topicId) {
      setTimeout(function () {
        var el = document.getElementById(topicId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }

  // Event Delegation
  document.addEventListener('click', function (e) {
    var target = e.target.closest('button, [data-nav]');
    if (!target) return;

    if (target.dataset.nav) {
      navigateTo(target.dataset.nav, target.dataset.topic || null);
      return;
    }
    if (target.dataset.toggleTopic) {
      var id = target.dataset.toggleTopic;
      appState.collapsedTopics[id] = !appState.collapsedTopics[id];
      renderMain();
      return;
    }
    if (target.dataset.complete) {
      var cid = target.dataset.complete;
      var cIdx = appState.completed.indexOf(cid);
      if (cIdx === -1) appState.completed.push(cid);
      else appState.completed.splice(cIdx, 1);
      localStorage.setItem(KEYS.completed, JSON.stringify(appState.completed));
      renderMain();
      return;
    }
    if (target.dataset.bookmark) {
      var bid = target.dataset.bookmark;
      var bIdx = appState.bookmarks.indexOf(bid);
      if (bIdx === -1) appState.bookmarks.push(bid);
      else appState.bookmarks.splice(bIdx, 1);
      localStorage.setItem(KEYS.bookmarks, JSON.stringify(appState.bookmarks));
      renderMain();
      return;
    }
    if (target.dataset.expandAll) {
      var eu = DATA.UNITS.find(function (u) { return String(u.id) === target.dataset.expandAll; });
      if (eu) eu.topics.forEach(function (t) { appState.collapsedTopics[t.id] = false; });
      renderMain();
      return;
    }
    if (target.dataset.collapseAll) {
      var cu = DATA.UNITS.find(function (u) { return String(u.id) === target.dataset.collapseAll; });
      if (cu) cu.topics.forEach(function (t) { appState.collapsedTopics[t.id] = true; });
      renderMain();
      return;
    }
    if (target.dataset.mcqUnit) {
      appState.mcqUnit = Number(target.dataset.mcqUnit);
      navigateTo('mcq');
      return;
    }
    if (target.dataset.revUnit) {
      appState.revUnit = Number(target.dataset.revUnit);
      navigateTo('revision');
      return;
    }
    if (target.dataset.diag) {
      var parts = target.dataset.diag.split(':');
      var val = parts[1] === 'true' ? true : parts[1] === 'false' ? false : isNaN(Number(parts[1])) ? parts[1] : Number(parts[1]);
      DIAGRAMS.state[parts[0]] = val;
      renderMain();
      return;
    }
    if (target.dataset.conceptsTab) {
      appState.conceptsTab = target.dataset.conceptsTab;
      renderMain();
      return;
    }
    if (target.dataset.conceptsUnit) {
      appState.conceptsUnit = target.dataset.conceptsUnit === 'all' ? 'all' : Number(target.dataset.conceptsUnit);
      renderMain();
      return;
    }
    if (target.dataset.awsFilter) {
      appState.awsFilter = target.dataset.awsFilter;
      renderMain();
      return;
    }
    if (target.dataset.lab) {
      appState.labId = Number(target.dataset.lab);
      renderMain();
      return;
    }
    if (target.dataset.revPick) {
      appState.revUnit = Number(target.dataset.revPick);
      renderMain();
      return;
    }
    if (target.dataset.mcqSwitch) {
      appState.mcqUnit = Number(target.dataset.mcqSwitch);
      appState.mcqFilter = 'all';
      renderMain();
      return;
    }
    if (target.dataset.mcqFilter) {
      appState.mcqFilter = target.dataset.mcqFilter;
      renderMain();
      return;
    }
    if (target.dataset.mcqPick) {
      var mp = target.dataset.mcqPick.split(':');
      if (!appState.mcqSubmitted[mp[0]]) {
        appState.mcqAnswers[mp[0]] = Number(mp[1]);
        renderMain();
      }
      return;
    }
    if (target.dataset.mcqSubmit) {
      var qid = target.dataset.mcqSubmit;
      if (appState.mcqAnswers[qid] !== undefined) {
        appState.mcqSubmitted[qid] = true;
        renderMain();
      }
      return;
    }
    if (target.id === 'mcqSubmitAllBtn') {
      getMcqDeck(appState.mcqUnit, false).forEach(function (q) {
        if (appState.mcqAnswers[q.id] !== undefined) appState.mcqSubmitted[q.id] = true;
      });
      renderMain();
      return;
    }
    if (target.id === 'mcqShuffleBtn') {
      var curDeck = getMcqDeck(appState.mcqUnit, false);
      curDeck.forEach(function (q) {
        delete appState.mcqAnswers[q.id];
        delete appState.mcqSubmitted[q.id];
      });
      getMcqDeck(appState.mcqUnit, true);
      appState.mcqFilter = 'all';
      renderMain();
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      return;
    }
    if (target.id === 'revPrintBtn' || target.id === 'printBtn') {
      window.print();
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target.dataset && e.target.dataset.range) {
      DIAGRAMS.state[e.target.dataset.range] = Number(e.target.value);
      renderMain();
    } else if (e.target.id === 'glossarySearchInput') {
      var pos = e.target.selectionStart;
      appState.conceptsQuery = e.target.value;
      renderMain();
      var el = document.getElementById('glossarySearchInput');
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    }
  });

  document.addEventListener('change', function (e) {
    if (e.target.dataset && e.target.dataset.check) {
      DIAGRAMS.state[e.target.dataset.check] = e.target.checked;
      renderMain();
    }
  });

  // TopBar & Search
  var searchInput = document.getElementById('searchInput');
  var clearSearchBtn = document.getElementById('clearSearchBtn');
  var searchDropdown = document.getElementById('searchDropdown');

  function updateSearch() {
    var q = searchInput.value.trim().toLowerCase();
    clearSearchBtn.hidden = !q;
    if (!q) {
      searchDropdown.hidden = true;
      searchDropdown.innerHTML = '';
      return;
    }
    var matches = [];
    DATA.UNITS.forEach(function (u) {
      u.topics.forEach(function (t) {
        if (t.title.toLowerCase().indexOf(q) !== -1 || t.subtitle.toLowerCase().indexOf(q) !== -1 || t.whatIsIt.toLowerCase().indexOf(q) !== -1 || t.hinglish.toLowerCase().indexOf(q) !== -1) {
          matches.push({ label: t.title, sub: u.roman + ' • ' + t.section, page: u.pageId, topic: t.id });
        }
      });
    });
    DATA.GLOSSARY_TERMS.forEach(function (g) {
      if (g.term.toLowerCase().indexOf(q) !== -1 || g.english.toLowerCase().indexOf(q) !== -1) {
        matches.push({ label: 'Term: ' + g.term, sub: 'Important Concepts • Unit ' + g.unitId, page: 'concepts', topic: '' });
      }
    });
    DATA.PRACTICALS.forEach(function (p) {
      if (p.title.toLowerCase().indexOf(q) !== -1 || p.objective.toLowerCase().indexOf(q) !== -1) {
        matches.push({ label: p.title, sub: 'Practical Lab • ' + p.category, page: 'practicals', topic: '' });
      }
    });
    matches = matches.slice(0, 8);
    if (!matches.length) {
      searchDropdown.hidden = true;
      return;
    }
    searchDropdown.innerHTML = matches.map(function (m) {
      return '<button class="search-item" data-nav="' + m.page + '" ' + (m.topic ? 'data-topic="' + esc(m.topic) + '"' : '') + ' type="button"><div class="search-item-title">' + esc(m.label) + '</div><div class="search-item-sub">' + esc(m.sub) + '</div></button>';
    }).join('');
    searchDropdown.hidden = false;
  }

  searchInput.addEventListener('input', updateSearch);
  clearSearchBtn.addEventListener('click', function () {
    searchInput.value = '';
    updateSearch();
  });
  searchDropdown.addEventListener('click', function () {
    searchInput.value = '';
    searchDropdown.hidden = true;
    clearSearchBtn.hidden = true;
  });

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      appState.langMode = btn.getAttribute('data-lang');
      localStorage.setItem(KEYS.lang, appState.langMode);
      renderMain();
    });
  });

  document.getElementById('themeToggleBtn').addEventListener('click', function () {
    appState.theme = appState.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem(KEYS.theme, appState.theme);
    syncTopbarUI();
  });

  document.getElementById('brandHomeBtn').addEventListener('click', function () { navigateTo('home'); });
  document.getElementById('openSidebarBtn').addEventListener('click', function () {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('mobileBackdrop').hidden = false;
  });
  document.getElementById('closeSidebarBtn').addEventListener('click', closeMobileSidebar);
  document.getElementById('mobileBackdrop').addEventListener('click', closeMobileSidebar);

  var topBtn = document.getElementById('backToTopBtn');
  window.addEventListener('scroll', function () {
    topBtn.hidden = window.scrollY < 320;
  }, { passive: true });
  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  renderMain();
})();
