const app = document.getElementById('app');

// List of individual substances grouped by category
const SUBSTANCES = [
  { id: 'cocaine', name: 'Cocaine', category: 'Stimulants' },
  { id: 'methamphetamine', name: 'Methamphetamine', category: 'Stimulants' },
  { id: 'amphetamines', name: 'Amphetamines', category: 'Stimulants' },
  { id: 'mdma', name: 'MDMA/Ecstasy', category: 'Stimulants' },
  { id: 'nicotine', name: 'Nicotine', category: 'Stimulants' },
  { id: 'caffeine', name: 'Caffeine', category: 'Stimulants' },
  { id: 'alcohol', name: 'Alcohol', category: 'Depressants' },
  { id: 'benzodiazepines', name: 'Benzodiazepines', category: 'Depressants' },
  { id: 'cannabis', name: 'Cannabis/Marijuana', category: 'Depressants' },
  { id: 'barbiturates', name: 'Barbiturates', category: 'Depressants' },
  { id: 'heroin', name: 'Heroin', category: 'Opioids' },
  { id: 'fentanyl', name: 'Fentanyl', category: 'Opioids' },
  { id: 'prescription_opioids', name: 'Prescription Opioids', category: 'Opioids' },
  { id: 'codeine', name: 'Codeine', category: 'Opioids' },
  { id: 'lsd', name: 'LSD', category: 'Hallucinogens' },
  { id: 'psilocybin', name: 'Psilocybin', category: 'Hallucinogens' },
  { id: 'pcp', name: 'PCP', category: 'Hallucinogens' },
  { id: 'ketamine', name: 'Ketamine', category: 'Hallucinogens' }
];

function navBar(active) {
  return `
    <div class="nav">
      <button onclick="showScreen('substances')">Substances</button>
      <button onclick="showScreen('tracker')">Tracker</button>
      <button onclick="showScreen('triggers')">Triggers</button>
      <button onclick="showScreen('craving')">Craving</button>
      <button onclick="showScreen('dashboard')">Dashboard</button>
    </div>
  `;
}

function trackerScreen() {
  return `
    <header>Tracker</header>
    <div class="screen">
      <div class="card" id="confetti">🎉</div>
      <div class="card">
        <h2>1 day smoke-free</h2>
        <p>You have been smoke-free for 1 day. Great work!</p>
      </div>
    </div>
    ${navBar('tracker')}
  `;
}

function triggerScreen() {
  return `
    <header>Review</header>
    <div class="screen">
      <div class="card">
        <h3>What triggered you?</h3>
        <label><input type="checkbox" /> Seeing cigarettes</label><br />
        <label><input type="checkbox" /> Stress</label><br />
        <label><input type="checkbox" /> Waking up</label><br />
        <button style="margin-top:1rem;" onclick="alert('Saved')">Save</button>
      </div>
    </div>
    ${navBar('triggers')}
  `;
}

function cravingScreen() {
  return `
    <header>Craving</header>
    <div class="screen">
      <div class="card">
        <label>How intense is your craving?</label>
        <input class="slider" type="range" min="0" max="10" />
      </div>
      <div class="card">
        <label>Select emotions</label>
        <div>
          <button onclick="toggleTag(this)">Frustration</button>
          <button onclick="toggleTag(this)">Defeat</button>
          <button onclick="toggleTag(this)">Alienation</button>
        </div>
      </div>
    </div>
    ${navBar('craving')}
  `;
}

function dashboardScreen() {
  return `
    <header>Dashboard</header>
    <div class="screen">
      <div class="card">
        <h2>Quit Counter</h2>
        <p>29 days smoke-free</p>
        <p>Cash Saved: $621.43</p>
      </div>
      <div class="card">
        <h3>Badges</h3>
        <ul>
          <li>Tree Hugger</li>
          <li>12 hours smoke-free</li>
          <li>1 week success</li>
        </ul>
      </div>
    </div>
    ${navBar('dashboard')}
  `;
}

function substanceScreen() {
  const categories = [...new Set(SUBSTANCES.map((s) => s.category))];
  return `
    <header>Substances</header>
    <div class="screen">
      <div class="card" id="substances">
        <h3>Select substances</h3>
        ${categories
          .map(
            (cat) => `
          <h4>${cat}</h4>
          ${SUBSTANCES.filter((s) => s.category === cat)
            .map(
              (s) =>
                `<label><input type="checkbox" value="${s.id}" onchange="updateRisk()" /> ${s.name}</label><br />`
            )
            .join('')}
        `
          )
          .join('')}
        <div id="risk"></div>
      </div>
    </div>
    ${navBar('substances')}
  `;
}

function updateRisk() {
  const checked = Array.from(
    document.querySelectorAll('#substances input[type=checkbox]:checked')
  ).map((cb) => cb.value);
  const risk = document.getElementById('risk');
  const categories = checked.map(
    (id) => SUBSTANCES.find((s) => s.id === id).category
  );
  const hasSubstance = (id) => checked.includes(id);
  const hasCategory = (cat) => categories.includes(cat);
  const stimulantCount = checked.filter(
    (id) => SUBSTANCES.find((s) => s.id === id).category === 'Stimulants'
  ).length;

  const warnings = [];
  if (hasCategory('Opioids') && hasSubstance('alcohol')) {
    warnings.push('Opioids + Alcohol: Extreme overdose risk');
  }
  if (hasCategory('Opioids') && hasSubstance('benzodiazepines')) {
    warnings.push('Opioids + Benzodiazepines: Extreme overdose risk');
  }
  if (hasSubstance('alcohol') && hasSubstance('benzodiazepines')) {
    warnings.push('Alcohol + Benzodiazepines: Extreme overdose risk');
  }
  if (stimulantCount > 0 && (hasCategory('Depressants') || hasCategory('Opioids'))) {
    warnings.push('Stimulants + Depressants: Overdose risk from masking effects');
  }
  if (stimulantCount > 1) {
    warnings.push('Multiple Stimulants: Cardiovascular risk');
  }
  if (hasSubstance('alcohol') && checked.length > 1) {
    warnings.push('Alcohol + Any Drug: Increased impairment');
  }
  if (hasSubstance('cannabis') && checked.length > 1) {
    warnings.push('Cannabis + Other Drugs: Enhanced effects');
  }
  if (hasSubstance('caffeine') && stimulantCount > 1) {
    warnings.push('Caffeine + Stimulants: Overstimulation');
  }
  risk.innerHTML = warnings
    .map((w) => `<p class="warning">${w}</p>`)
    .join('');
}

function toggleTag(btn) {
  btn.classList.toggle('active');
  if (btn.classList.contains('active')) {
    btn.style.background = 'var(--accent)';
  } else {
    btn.style.background = 'var(--primary)';
  }
}

function showScreen(name) {
  let html = '';
  switch(name) {
    case 'substances':
      html = substanceScreen();
      break;
    case 'tracker':
      html = trackerScreen();
      break;
    case 'triggers':
      html = triggerScreen();
      break;
    case 'craving':
      html = cravingScreen();
      break;
    case 'dashboard':
      html = dashboardScreen();
      break;
  }
  app.innerHTML = html;
}
showScreen('substances');
