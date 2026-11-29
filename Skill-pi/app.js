'use strict';

const D = window.SKILL_PI_DATA;
const $ = selector => document.querySelector(selector);
const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const fmt = (value, integer = false) => value === null ? '—' : integer ? Number(value).toLocaleString('en-US') : Number(value).toFixed(1);
const state = {result:'benchmarks', backbone:'7b', retrieval:'on', training:'rounds', metric:'accuracy', iteration:2};

function announce(text) { $('#view-status').textContent = text; }

function bindTabs(selector, onSelect) {
  const tabs = [...document.querySelectorAll(selector)];
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      tabs.forEach(item => { item.setAttribute('aria-selected', String(item === tab)); item.tabIndex = item === tab ? 0 : -1; });
      onSelect(tab);
    });
    tab.addEventListener('keydown', event => {
      const vertical = tab.parentElement.getAttribute('aria-orientation') === 'vertical';
      const forward = vertical ? 'ArrowDown' : 'ArrowRight';
      const back = vertical ? 'ArrowUp' : 'ArrowLeft';
      let next;
      if (event.key === forward) next = (index + 1) % tabs.length;
      if (event.key === back) next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); tabs[next].focus(); tabs[next].click(); }
    });
  });
}

function tableMarkup(headers, rows, highlights = []) {
  return `<thead><tr>${headers.map((header, index) => `<th scope="col">${esc(header)}</th>`).join('')}</tr></thead><tbody>${rows.map((row, index) => `<tr${highlights[index] ? ' class="emphasis"' : ''}>${row.map((cell, column) => column === 0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>`;
}

function renderResults() {
  let rows, headers = ['Model / method', ...D.benchmarks], values, highlights;
  let title, description, chartTitle, insight, reading, body, detail;
  const options = $('#result-options');
  options.hidden = !['benchmarks','updates'].includes(state.result);
  // hidden must win over the segmented control's display rule.
  options.style.display = options.hidden ? 'none' : '';
  if (state.result === 'benchmarks') {
    options.innerHTML = ['7b','8b'].map(key => `<button data-backbone="${key}" aria-pressed="${key === state.backbone}">${key.toUpperCase()}</button>`).join('');
    rows = D.models[state.backbone];
    const is7 = state.backbone === '7b';
    title = 'Stronger multimodal reasoning';
    description = 'Compare visual reasoning performance within each model family.';
    chartTitle = is7 ? 'Qwen2.5-VL · 7B' : 'Qwen3-VL · 8B';
    insight = `<strong>+${is7 ? '7.2' : '5.1'} pp</strong> over the corresponding base model`;
    reading = 'The gains span all seven benchmarks.';
    body = `Skill-π-${is7 ? '7B' : '8B'} reaches an average of ${is7 ? '65.5' : '75.4'}%, improving visual mathematics, chart reasoning, hallucination evaluation, and multidisciplinary understanding.`;
    detail = is7 ? '58.3% base model · 62.9% ThinkLite-VL · 65.5% Skill-π' : '70.3% base model · 71.3% tool-integrated reasoning · 75.4% Skill-π';
  } else if (state.result === 'controls') {
    rows = D.controls;
    title = 'Learning in the policy, help from retrieval';
    description = 'Matched training controls and retrieval on/off at the same final checkpoint.';
    chartTitle = 'Matched training & inference';
    insight = '<strong>+1.2 pp</strong> from retrieval at the same Skill-π checkpoint';
    reading = 'Skills leave a trace in the policy.';
    body = 'With retrieval disabled, Skill-π reaches 64.3%, versus 62.4% for no-skill GRPO trained from the same cold-start checkpoint with the same data, policy updates, and answer-rollout budget.';
    detail = 'Retrieval uses the frozen training-derived library. The policy checkpoint and answer decoding stay fixed.';
  } else if (state.result === 'updates') {
    options.innerHTML = ['on','off'].map(key => `<button data-retrieval="${key}" aria-pressed="${key === state.retrieval}">Retrieval ${key}</button>`).join('');
    const labels = ['Both frozen','Library only','Policy only','Policy + library'];
    rows = D.updates.map((row, index) => ({name:labels[index], values:[row[state.retrieval]], highlight:index === 3}));
    headers = ['Policy updates','Library updates','Retrieval off','Retrieval on','Library size'];
    values = D.updates.map(row => [row.policy, row.library, fmt(row.off), fmt(row.on), fmt(row.size,true)]);
    highlights = [false,false,false,true];
    title = 'Separate the two kinds of improvement';
    description = 'Independently enable policy learning and library evolution.';
    chartTitle = `Policy & library · retrieval ${state.retrieval}`;
    insight = state.retrieval === 'on' ? '<strong>65.5%</strong> with joint policy and library updates, retrieval enabled' : '<strong>64.3%</strong> retained in the jointly trained policy, retrieval disabled';
    reading = 'The policy and library improve together.';
    body = 'Updating only the library reaches 61.5% with retrieval. Updating only the policy reaches 64.2%. Joint updates reach 65.5%, and also produce the strongest policy without retrieval.';
    detail = 'The initial policy, initial library, training-query stream, and answer-rollout budget are shared across conditions.';
  } else {
    rows = D.algorithms.map(row => ({...row, highlight:row.name === 'DAPO'}));
    title = 'Consistent across RL training algorithms';
    description = 'Retain the skill workflow and change the RL training algorithm.';
    chartTitle = 'GRPO · DAPO · GSPO';
    insight = '<strong>65.2–65.9%</strong> average accuracy across the three algorithms';
    reading = 'The workflow works with different RL algorithms.';
    body = 'GRPO, DAPO, and GSPO use the same cold-start checkpoint, Vision-SR1-47K data, answer-rollout budget, and evaluation protocol. DAPO has the highest average in this comparison.';
    detail = 'The construction, selection, utilization, and evolution workflow is retained in every run.';
  }
  $('#result-title').textContent = title;
  $('#result-description').textContent = description;
  $('#chart-title').textContent = chartTitle;
  $('#chart-insight').innerHTML = insight;
  $('#reading-title').textContent = reading;
  $('#reading-body').textContent = body;
  $('#reading-detail').textContent = detail;
  $('#table-title').textContent = state.result === 'updates' ? 'Update configurations' : 'Benchmark breakdown';
  $('#bar-chart').innerHTML = rows.map(row => {
    const score = row.values.at(-1);
    return `<div class="bar-row${row.highlight ? ' highlight' : ''}"><span class="bar-label">${esc(row.name)}</span><div class="bar-track"><div class="bar-fill" style="width:${score}%"></div></div><span class="bar-value">${fmt(score)}</span></div>`;
  }).join('');
  $('#bar-chart').setAttribute('aria-label', `${chartTitle}. ${rows.map(row => `${row.name}: ${fmt(row.values.at(-1))}%`).join('. ')}. Bars use a zero-to-100 scale.`);
  if (!values) values = rows.map(row => [row.name,...row.values.map(value => fmt(value))]);
  if (!highlights) highlights = rows.map(row => row.highlight);
  $('#results-table').innerHTML = tableMarkup(headers, values, highlights);
  $('#results-panel').setAttribute('aria-labelledby', `tab-${state.result}`);
  announce(`${title}. ${chartTitle}.`);
}

bindTabs('[data-result]', tab => {state.result = tab.dataset.result; renderResults();});
$('#result-options').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.backbone) state.backbone = button.dataset.backbone;
  if (button.dataset.retrieval) state.retrieval = button.dataset.retrieval;
  const key = button.dataset.backbone ? 'backbone' : 'retrieval';
  renderResults();
  $(`[data-${key}="${state[key]}"]`).focus();
});

const stages = {
  select:{title:'Compare choices on the current question.',body:'Visual-state filtering and semantic retrieval find compatible skills. The shared policy selects distinct strategies, so their downstream reasoning outcomes can be compared on the same query.',nodes:[['Visual question','Retrieve compatible skills'],['Skill branches','Compare branch outcomes'],['Selection credit','Reward the useful choice']],credit:'Learning signal: differences in downstream outcomes across skill branches.'},
  utilize:{title:'Learn how to put the skill to work.',body:'Each selected skill guides a separate reasoning branch. The policy samples eight responses per branch, for 16 answer rollouts per query, and learns from verified outcomes within that branch.',nodes:[['Selected skill','Reusable strategy'],['8 responses','Within each branch'],['Utilization credit','Verified answer outcomes']],credit:'Learning signal: variation among reasoning trajectories under the same selected skill.'},
  evolve:{title:'Let future reuse evaluate new experience.',body:'Consistent successes across related instances are abstracted into skills. Later reuse supplies feedback on those skills and delayed credit for the proposals that contributed to them.',nodes:[['New successes','Cross-instance abstraction'],['Skill library','Refine, merge, retain'],['Subsequent reuse','Delayed evolution credit']],credit:'Learning signal: the usefulness of a constructed skill on subsequent tasks.'}
};
function renderStage(key) {
  const stage = stages[key];
  $('#stage-panel').innerHTML = `<h3>${stage.title}</h3><p>${stage.body}</p><div class="stage-flow" aria-label="Stage workflow">${stage.nodes.map((node,index) => `${index ? '<span class="flow-connector" aria-hidden="true"></span>' : ''}<div class="flow-node"><strong>${node[0]}</strong><small>${node[1]}</small></div>`).join('')}</div><div class="credit-note">${stage.credit}</div>`;
  $('#stage-panel').setAttribute('aria-labelledby', `stage-${key}`);
}
bindTabs('[data-stage]', tab => {renderStage(tab.dataset.stage);announce(`${tab.dataset.stage} learning stage.`);});

function drawLine(xs, ys, label, integer = false) {
  const width = Math.max(300,Math.round($('#line-chart').getBoundingClientRect().width));
  const height = 286, left = integer ? 53 : 43, right = 34, top = 30, bottom = 40;
  const low = integer ? Math.floor(Math.min(...ys)/100)*100 : Math.floor(Math.min(...ys)-1);
  const high = integer ? Math.ceil(Math.max(...ys)/100)*100 : Math.ceil(Math.max(...ys)+.7);
  const x = i => left + i/(xs.length-1)*(width-left-right);
  const y = value => height-bottom-(value-low)/(high-low)*(height-top-bottom);
  const grid = Array.from({length:5},(_,i) => {
    const value = low+(high-low)*i/4;
    return `<line class="chart-grid" x1="${left}" x2="${width-right}" y1="${y(value)}" y2="${y(value)}"/><text class="chart-axis" x="${left-10}" y="${y(value)+4}" text-anchor="end">${integer ? Math.round(value) : value.toFixed(1)}</text>`;
  }).join('');
  const step = Math.ceil((xs.length-1)/5);
  const ticks = xs.map((value,index) => index%step === 0 || index === xs.length-1 ? `<text class="chart-axis" x="${x(index)}" y="${height-14}" text-anchor="middle">${value}</text>` : '').join('');
  const peak = ys.indexOf(Math.max(...ys));
  const dots = ys.map((value,index) => `<circle class="chart-dot" cx="${x(index)}" cy="${y(value)}" r="3.5" tabindex="0" role="img" aria-label="${esc(label)} ${xs[index]}: ${fmt(value,integer)}"><title>${esc(label)} ${xs[index]}: ${fmt(value,integer)}</title></circle>${[0,peak,ys.length-1].includes(index) ? `<text class="chart-point-label" text-anchor="middle" x="${x(index)}" y="${y(value)-12}">${fmt(value,integer)}</text>` : ''}`).join('');
  const reference = state.training === 'rounds' ? `<line class="reference-line" x1="${x(3)}" x2="${x(3)}" y1="${top}" y2="${height-bottom}"/><text class="chart-axis" x="${x(3)+6}" y="${top+12}">Round 3</text>` : '';
  $('#line-chart').innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)}. ${xs.map((value,index) => `${value}: ${fmt(ys[index],integer)}`).join('; ')}"><title>${esc(label)}</title>${grid}${reference}<path class="line-path" d="${ys.map((value,index) => `${index ? 'L' : 'M'}${x(index)},${y(value)}`).join(' ')}"/>${dots}${ticks}</svg>`;
}

function renderTraining() {
  let xs, ys, label, integer = false;
  const controls = $('#training-controls');
  if (state.training === 'rounds') {
    $('#training-headline').textContent = 'Improvement continues beyond three rounds.';
    $('#training-copy').textContent = 'Extend evolution using the original per-round training and sampling schedule. Every round from 4 to 10 exceeds the round-3 average, while the library continues to add, merge, and remove skills.';
    controls.innerHTML = `<label class="field-label" for="round-metric">Show</label><div class="select-wrap"><select id="round-metric"><option value="accuracy"${state.metric === 'accuracy' ? ' selected' : ''}>Average accuracy</option><option value="library"${state.metric === 'library' ? ' selected' : ''}>Library size</option></select></div>`;
    xs = Array.from({length:11},(_,index) => index);
    integer = state.metric === 'library';
    ys = D.rounds.find(row => row.name === (integer ? 'Library size' : 'Avg.')).values;
    label = 'Evolution round';
    $('#line-title').textContent = integer ? 'A library that keeps consolidating' : 'Ten rounds of skill-policy co-evolution';
    $('#line-unit').textContent = integer ? 'Skill entries' : 'Average accuracy (%)';
    $('#line-note').textContent = 'Qwen2.5-VL-7B-Instruct. Round 0 is the cold-start policy; library counts are recorded after consolidation.';
    $('#training-summary').innerHTML = integer ? '<strong>1,071–1,084</strong> library entries over rounds 6–10' : '<strong>66.2%</strong> peak seven-benchmark average; 66.0% at round 10';
    const rows = xs.map((round,index) => [round,...D.rounds.map(row => fmt(row.values[index], ['Library size','Added','Merged','Removed'].includes(row.name)))]);
    $('#training-table').innerHTML = tableMarkup(['Round',...D.rounds.map(row => row.name)],rows);
  } else {
    $('#training-headline').textContent = 'More steps bring gradually smaller gains.';
    $('#training-copy').textContent = 'Extend each of the three iterations to 300 training steps. From step 100 to step 300, the seven-benchmark average rises by 0.5 points in iteration 1 and 0.4 points in iterations 2 and 3.';
    controls.innerHTML = `<label class="field-label" for="step-iteration">Show</label><div class="select-wrap"><select id="step-iteration">${[0,1,2].map(index => `<option value="${index}"${state.iteration === index ? ' selected' : ''}>Iteration ${index+1}</option>`).join('')}</select></div>`;
    xs = D.steps.map(row => Number(row.name));ys = D.steps.map(row => row.values[state.iteration]);label = 'Training step';
    $('#line-title').textContent = `Training within iteration ${state.iteration+1}`;
    $('#line-unit').textContent = 'Average accuracy (%)';
    $('#line-note').textContent = 'Qwen2.5-VL-7B-Instruct. Scores recorded every 20 steps; this is separate from the ten-round extension.';
    $('#training-summary').innerHTML = `<strong>+${state.iteration === 0 ? '0.5' : '0.4'} pp</strong> from step 100 to step 300`;
    $('#training-table').innerHTML = tableMarkup(['Training steps','Iteration 1','Iteration 2','Iteration 3'],D.steps.map(row => [row.name,...row.values.map(value => fmt(value))]));
  }
  drawLine(xs,ys,label,integer);
}
document.querySelectorAll('[data-training]').forEach(button => button.addEventListener('click', () => {
  state.training = button.dataset.training;
  document.querySelectorAll('[data-training]').forEach(item => item.setAttribute('aria-pressed',String(item === button)));
  renderTraining();announce(`Showing ${state.training === 'rounds' ? 'ten evolution rounds' : 'training to 300 steps'}.`);
}));
$('#training-controls').addEventListener('change', event => {
  if (event.target.id === 'round-metric') state.metric = event.target.value;
  if (event.target.id === 'step-iteration') state.iteration = Number(event.target.value);
  renderTraining();$('#'+event.target.id).focus();
});
let resizeFrame;
window.addEventListener('resize', () => {cancelAnimationFrame(resizeFrame);resizeFrame = requestAnimationFrame(renderTraining);});

const cases = {
  elevation:{title:'Which endpoint is farther from sea level?',image:'assets/elevation.webp',alt:'Underground lake at −350 feet; mountain peak at 325 feet.',context:'An underground lake is at −350 ft. A mountain peak is at 325 ft.',skill:'Compare absolute distances from the reference level. The sign indicates direction; the absolute value gives distance.',base:'Selects the mountain peak because its elevation is positive.',wrong:'Mountain peak',guided:'Compare |−350| = 350 with |325| = 325. The underground lake is farther from sea level.',answer:'Underground lake · 350 ft'},
  geometry:{title:'What is the perimeter of △PMN?',image:'assets/geometry.webp',alt:'Point P and its reflections P₁ and P₂ across OA and OB, with M and N on P₁P₂.',context:'P₁ and P₂ are reflections of P across OA and OB. P₁P₂ meets the sides at M and N, and P₁P₂ = 6 cm.',skill:'Convert reflection symmetry into equal-length constraints: PM = P₁M and PN = P₂N.',base:'Treats the triangle perimeter as half of P₁P₂.',wrong:'3 cm',guided:'PM + MN + PN = P₁M + MN + NP₂ = P₁P₂. The reflected segments reconstruct the full length.',answer:'6 cm'},
  medical:{title:'Where is the origin of the superior mesenteric artery?',image:'assets/medical.jpg',alt:'The anatomical image used in the paper, showing the superior mesenteric artery and left renal vein.',context:'Identify the SMA in relation to the left renal vein in the supplied image.',skill:'Locate the named anatomical structures, establish their spatial relationship, and keep the final choice consistent with that visual evidence.',base:'Recognizes the SMA above the left renal vein, but selects the option saying it is immediately below.',wrong:'Immediately below the left renal vein',guided:'Locates the labeled SMA immediately above the left renal vein and selects the corresponding option.',answer:'Immediately above the left renal vein'}
};
function renderCase(key) {
  const item = cases[key];
  $('#case-panel').innerHTML = `<div class="case-question"><button class="case-visual image-trigger" data-image="${item.image}" data-alt="${esc(item.alt)}" aria-label="Enlarge ${esc(key)} example"><img src="${item.image}" alt="${esc(item.alt)}" loading="lazy"></button><div><p class="eyebrow">The visual question</p><h3>${item.title}</h3><p class="case-context">${item.context}</p></div></div><div class="skill-callout"><strong>Selected skill</strong><p>${item.skill}</p></div><div class="response-comparison"><div class="response response-wrong"><div class="response-heading"><span>Base-model response</span><span class="answer-status">Incorrect</span></div><p>${item.base}</p><p class="answer">${item.wrong}</p></div><div class="response response-right"><div class="response-heading"><span>Skill-assisted response</span><span class="answer-status">Correct</span></div><p>${item.guided}</p><p class="answer">${item.answer}</p></div></div>`;
  $('#case-panel').setAttribute('aria-labelledby',`case-${key}`);
}
bindTabs('[data-case]', tab => {renderCase(tab.dataset.case);announce(`Showing the ${tab.dataset.case} case study.`);});

const dialog = $('#image-dialog');
let imageOpener;
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-image]');
  if (!trigger) return;
  imageOpener = trigger;
  $('#dialog-image').src = trigger.dataset.image;
  $('#original-image').href = trigger.dataset.image;
  $('#dialog-image').alt = trigger.dataset.alt || '';
  $('#image-caption').textContent = trigger.dataset.alt || 'Paper figure';
  dialog.showModal();
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener('close', () => {if (imageOpener?.isConnected) imageOpener.focus();});

$('#copy-citation').addEventListener('click', async () => {
  try {await navigator.clipboard.writeText($('#citation').textContent);$('#copy-status').textContent = 'Copied';}
  catch {const range = document.createRange();range.selectNodeContents($('#citation'));const selection = window.getSelection();selection.removeAllRanges();selection.addRange(range);$('#copy-status').textContent = 'Citation selected; copy it with your keyboard.';}
});

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $('#theme-toggle').setAttribute('aria-pressed',String(theme === 'dark'));
  $('#theme-toggle').setAttribute('aria-label',`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  $('meta[name="theme-color"]').content = theme === 'dark' ? '#161c18' : '#f5f5ef';
}
let savedTheme;
try {savedTheme = localStorage.getItem('skill-pi-theme');} catch {}
applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
$('#theme-toggle').addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';applyTheme(theme);
  try {localStorage.setItem('skill-pi-theme',theme);} catch {}
});

renderResults();renderStage('select');renderTraining();renderCase('elevation');
