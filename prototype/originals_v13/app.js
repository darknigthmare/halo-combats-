/* Consultation only: no fighter selection or gameplay is exposed by this page. */
(function () {
  'use strict';
  const data = window.HaloOriginalsV13Data;
  const byId = id => document.getElementById(id);
  if (!data || !Array.isArray(data.fighters)) {
    const error = byId('load-error');
    error.hidden = false;
    error.textContent = 'Les dossiers ne sont pas disponibles. Conservez le dossier originals_v13 avec cette page, ou consultez la bible de l’extension.';
    return;
  }

  const labels = { fighters: 'Combattant', stages: 'Arène', enemy_roles: 'Ennemi', bosses: 'Boss' };
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019]/g, "'").toLowerCase();
  const categories = Object.keys(labels);
  const records = categories.flatMap(category => data[category].map((record, index) => ({
    ...record, category, displayIndex: String(index + 1).padStart(2, '0'),
    searchText: normalize(JSON.stringify(record))
  })));
  const lookup = new Map(records.map(record => [record.id, record]));
  const sourceLookup = new Map(data.sources.map(source => [source.id, source]));
  let focusedOpener = null;

  function node(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined && content !== null) element.textContent = String(content);
    return element;
  }

  function appendParagraph(parent, text, label) {
    if (!text) return;
    const p = node('p');
    if (label) p.append(node('strong', null, label + ' '));
    p.append(document.createTextNode(String(text)));
    parent.append(p);
  }

  function section(title) {
    const element = node('section', 'detail-section');
    element.append(node('h3', null, title));
    byId('detail-body').append(element);
    return element;
  }

  function list(parent, values, className) {
    const ul = node('ul', className);
    for (const value of values.filter(Boolean)) ul.append(node('li', null, value));
    parent.append(ul);
  }

  function subtitle(record) {
    if (record.category === 'fighters') return record.combat_role;
    if (record.category === 'stages') return `Acte ${record.act} · ${record.biome}`;
    if (record.category === 'enemy_roles') return record.species;
    return record.species_or_frame;
  }

  function summary(record) {
    return record.story_motivation || record.story_objective || record.behavior || record.narrative;
  }

  function render() {
    const query = normalize(byId('search').value.trim());
    const words = query.split(/\s+/).filter(Boolean);
    const category = byId('category').value;
    const selected = records.filter(record =>
      (category === 'all' || record.category === category) && words.every(word => record.searchText.includes(word)));
    byId('cards').replaceChildren();
    for (const record of selected) {
      const card = node('article', 'card');
      const top = node('div', 'card-top');
      top.append(node('span', 'category-chip', labels[record.category]), node('span', 'card-index', record.displayIndex));
      const main = node('div', 'card-main');
      main.append(node('h3', null, record.name), node('p', 'card-role', subtitle(record)), node('p', 'card-summary', summary(record)));
      const footer = node('div', 'card-footer');
      footer.append(node('span', 'card-state', 'Conception · Visuel à produire'));
      const button = node('button', 'card-open', 'Lire la fiche ↗');
      button.type = 'button';
      button.setAttribute('aria-label', 'Ouvrir la fiche de ' + record.name);
      button.addEventListener('click', () => openDetail(record, button));
      footer.append(button);
      card.append(top, main, footer);
      byId('cards').append(card);
    }
    byId('result-count').textContent = `${selected.length} dossier${selected.length === 1 ? '' : 's'} affiché${selected.length === 1 ? '' : 's'} sur ${records.length}`;
    byId('empty-state').hidden = selected.length !== 0;
    byId('clear-search').disabled = byId('search').value.length === 0;
  }

  function fighterDetail(record) {
    const visual = record.visual_design;
    const moves = record.moveset;
    const intro = section('Personnage et histoire');
    appendParagraph(intro, `${record.species} · ${record.affiliation}`);
    appendParagraph(intro, record.biography);
    appendParagraph(intro, record.story_motivation, 'Objectif :');
    appendParagraph(intro, record.combat_role, 'Rôle prévu :');
    appendParagraph(intro, record.weakness_and_counterplay, 'Faiblesse exploitable :');

    const design = section('Silhouette et équipement');
    appendParagraph(design, visual.canonical_anchor);
    list(design, visual.weapons);
    appendParagraph(design, visual.palette, 'Palette :');
    appendParagraph(design, visual.asymmetry, 'Asymétries :');
    appendParagraph(design, visual.fidelity_scope);

    const resources = section('Ressources et limites');
    appendParagraph(resources, record.resource_profile.shield, 'Protection :');
    appendParagraph(resources, record.resource_profile.individual_budget, 'Budget :');
    appendParagraph(resources, record.resource_profile.tag_policy, 'Relais :');
    appendParagraph(resources, record.resource_profile.human_scale_rule);

    const normals = section('Normaux — intentions de kit');
    appendParagraph(normals, 'Six normaux debout, trois familles accroupies et trois aériennes sont conçus. Les variantes complètes à six boutons et les timings restent à prototyper.');
    const grid = node('div', 'normal-grid');
    for (const normal of moves.normal_designs) {
      const item = node('div', 'normal-item');
      item.append(node('code', null, normal.slot), document.createTextNode(normal.name));
      grid.append(item);
    }
    normals.append(grid);

    const specials = section('Quatre techniques spéciales');
    const moveList = node('div', 'move-list');
    for (const move of moves.specials) {
      const item = node('article', 'move');
      item.append(node('h4', null, move.name));
      appendParagraph(item, move.action);
      appendParagraph(item, move.resource_cost, 'Coût :');
      appendParagraph(item, move.telegraph, 'Annonce :');
      appendParagraph(item, move.counterplay, 'Réponse :');
      moveList.append(item);
    }
    specials.append(moveList);

    const presentation = section('Super, assist et conclusion');
    appendParagraph(presentation, moves.super.action, moves.super.name + ' :');
    appendParagraph(presentation, moves.super.trigger + ' ' + moves.super.budget);
    appendParagraph(presentation, moves.assist.action + ' ' + moves.assist.counterplay, 'Assist :');
    appendParagraph(presentation, moves.taunt.description + ' ' + moves.taunt.rule, 'Taunt :');
    appendParagraph(presentation, moves.finisher.description, 'Finisher :');
    appendParagraph(presentation, moves.finisher.trigger);
    const progress = section('Parcours et déblocage');
    const unlockStage = lookup.get(record.unlock.stage_id);
    appendParagraph(progress, unlockStage ? `Récompense permanente de la mission ${unlockStage.id.slice(-2)} — ${unlockStage.name}.` : 'Disponible au départ de la campagne prévue.');
    appendParagraph(progress, `${lookup.get(record.narrative.rival_id)?.name || 'À définir'}. ${record.narrative.rival_context}`, 'Rival d’exercice :');
    appendParagraph(progress, record.narrative.ending, 'Fin de route :');
  }

  function stageDetail(record) {
    const intro = section('Lieu et direction visuelle');
    appendParagraph(intro, `${record.setting} · Acte ${record.act}`);
    appendParagraph(intro, record.visual_identity);
    appendParagraph(intro, record.lighting, 'Ambiance :');
    const play = section('Objectif et espace de combat');
    appendParagraph(play, record.story_objective);
    appendParagraph(play, record.play_space);
    appendParagraph(play, record.hazard_policy.story, 'Événement de scénario :');
    appendParagraph(play, record.hazard_policy.versus, 'Profil versus :');
    appendParagraph(play, record.hazard_policy.accessibility);
    const production = section('Couches et accessoires à produire');
    appendParagraph(production, 'Un master de conception en 16:9, puis cinq couches indépendantes et deux accessoires isolés.');
    list(production, record.layers.map(layer => layer.role));
    appendParagraph(production, record.independent_props.join(' ; '), 'Accessoires :');
    appendParagraph(production, record.reference_policy);
    const mission = data.missions.find(item => item.stage_id === record.id);
    if (mission) {
      const encounter = section('Rencontre prévue');
      const boss = lookup.get(mission.boss_id);
      appendParagraph(encounter, mission.enemy_ids.map(id => lookup.get(id)?.name).filter(Boolean).join(' ; '), 'Rôles ennemis :');
      if (boss) appendParagraph(encounter, boss.name, 'Boss :');
      if (mission.unlocks.length) appendParagraph(encounter, mission.unlocks.map(id => lookup.get(id)?.name).filter(Boolean).join(' ; '), 'Déblocage permanent :');
      appendParagraph(encounter, mission.checkpoint);
    }
  }

  function enemyDetail(record) {
    const intro = section('Rôle et silhouette');
    appendParagraph(intro, record.species, 'Espèce / catégorie :');
    appendParagraph(intro, record.equipment_anchor, 'Équipement :');
    appendParagraph(intro, record.visual_lock);
    const behavior = section('Comportement prévu');
    appendParagraph(behavior, record.behavior);
    appendParagraph(behavior, record.state_rule);
    appendParagraph(behavior, record.counterplay, 'Contre-jeu :');
    appendParagraph(behavior, record.spawn_contract, 'Arrivée des renforts :');
  }

  function bossDetail(record) {
    const intro = section('Rencontre et matériel');
    appendParagraph(intro, record.narrative);
    appendParagraph(intro, lookup.get(record.stage_id)?.name || record.stage_id, 'Lieu :');
    appendParagraph(intro, record.equipment_anchor, 'Base visuelle :');
    appendParagraph(intro, record.visual_lock);
    const phases = section('Trois phases prévues');
    const items = node('div', 'phase-list');
    for (const phase of record.phases) {
      const item = node('article', 'phase');
      item.append(node('h4', null, `${phase.index}. ${phase.name}`));
      appendParagraph(item, phase.behavior);
      appendParagraph(item, phase.telegraph, 'Annonce :');
      appendParagraph(item, phase.counterplay, 'Réponse :');
      items.append(item);
    }
    phases.append(items);
    const route = section('Accessibilité du combat');
    appendParagraph(route, record.melee_only_route, 'Route sans projectile :');
    appendParagraph(route, record.phase_contract);
    appendParagraph(route, 'Ce parcours est un critère de conception ; sa réussite dans le moteur reste à vérifier.');
    const pieces = section('Composants et limites');
    appendParagraph(pieces, record.independent_sprite_components, 'Sprites indépendants :');
    appendParagraph(pieces, record.specific_constraints);
  }

  function addSourcesAndProduction(record) {
    const production = section('État de production');
    appendParagraph(production, 'Conception rédigée. Les sprites, animations et fonctions jouables de ce dossier restent à produire.');
    const tasks = data.production_assets.filter(task => task.owner_id === record.id);
    if (tasks.length) {
      appendParagraph(production, `${tasks.length} fichiers statiques planifiés pour ce dossier. Le détail des composants peut conduire à des tâches supplémentaires avant production.`);
      list(production, tasks.map(task => task.brief), 'production-list');
    }
    const sources = (record.source_ids || []).map(id => sourceLookup.get(id)).filter(Boolean);
    if (sources.length) {
      const refs = section('Références du cadre');
      appendParagraph(refs, 'Ces sources documentent les espèces, technologies ou précédents du cadre. Les noms et événements de cette extension sont originaux ; les captures visuelles exactes restent à réunir.');
      const ul = node('ul', 'source-list');
      for (const source of sources) {
        const li = node('li');
        const link = node('a', null, source.title);
        link.href = source.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        li.append(link);
        ul.append(li);
      }
      refs.append(ul);
    }
  }

  function openDetail(record, opener) {
    focusedOpener = opener;
    byId('detail-title').textContent = record.name;
    byId('detail-category').textContent = labels[record.category] + ' · Dernier Signal';
    byId('detail-body').replaceChildren();
    ({ fighters: fighterDetail, stages: stageDetail, enemy_roles: enemyDetail, bosses: bossDetail })[record.category](record);
    addSourcesAndProduction(record);
    byId('detail').showModal();
    byId('detail').scrollTop = 0;
    byId('close-detail').focus();
  }

  byId('total-records').textContent = records.length;
  byId('produced-images').textContent = data.counts.actual_images;
  byId('act-count').textContent = data.acts.length;
  byId('filters').addEventListener('submit', event => event.preventDefault());
  byId('search').addEventListener('input', render);
  byId('category').addEventListener('change', render);
  byId('clear-search').addEventListener('click', () => { byId('search').value = ''; render(); byId('search').focus(); });
  byId('close-detail').addEventListener('click', () => byId('detail').close());
  byId('detail').addEventListener('close', () => { if (focusedOpener?.isConnected) focusedOpener.focus(); });
  render();
}());
