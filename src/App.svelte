<script lang="ts">
  import { onMount } from 'svelte';
  import Icon from './lib/Icon.svelte';
  import { all } from './lib/entries';
  import { findSites } from './lib/search';
  import { shortcuts, topicGroups, type Topic } from './lib/topics';

  const entries = all().sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }));
  const topics = topicGroups.flatMap(group => [...group.topics]);
  let query = '';
  let selected: Topic[] = [];
  let filtersOpen = false;
  let searchInput: HTMLInputElement;
  let resultsHeading: HTMLHeadingElement;

  function readLocation() {
    const params = new URLSearchParams(location.search);
    query = params.get('q') || '';
    selected = topics.filter(topic => params.getAll('topic').includes(topic));
  }

  function saveLocation() {
    const url = new URL(location.href);
    url.searchParams.delete('q');
    url.searchParams.delete('topic');
    if (query.trim()) url.searchParams.set('q', query);
    selected.forEach(topic => url.searchParams.append('topic', topic));
    history.replaceState(history.state, '', url);
  }

  function toggle(topic: Topic) {
    selected = selected.includes(topic) ? selected.filter(item => item !== topic) : [...selected, topic];
    saveLocation();
  }

  function clear() {
    selected = [];
    query = '';
    saveLocation();
    searchInput.focus();
  }

  onMount(() => {
    readLocation();
    window.addEventListener('popstate', readLocation);
    return () => window.removeEventListener('popstate', readLocation);
  });

  $: results = findSites(entries, query, selected);
  $: filtered = !!query.trim() || selected.length > 0;
</script>

<a class="skip" href="#directory">Skip to directory</a>
<header class="masthead">
  <div class="wrap topbar">
    <a class="brand" href="./" aria-label="RPGGen home">
      <span class="brand-mark"><Icon name="compass" size={29}/></span>RPGGen
    </a>
    <nav aria-label="Main navigation">
      <a href="#directory">Directory</a>
      <a href="https://github.com/BenOvermyer/rpggen.dev">GitHub <Icon name="arrow" size={13}/></a>
    </nav>
  </div>
</header>

<main>
  <section class="hero" aria-labelledby="page-title">
    <div class="wrap hero-inner">
      <div class="hero-copy">
        <h1 id="page-title">Find neat new<br/> <em>TTRPG tools!</em></h1>
        <p>Search by site, topic, or a tool you need at the table.</p>
        <form class="search" role="search" on:submit|preventDefault={() => resultsHeading.focus()}>
          <Icon name="search" size={21}/>
          <input bind:this={searchInput} aria-label="Search the generator directory" type="search" enterkeyhint="search" placeholder="Try “tavern” or “dungeon map”" value={query}
            on:input={(event) => { query = event.currentTarget.value; saveLocation(); }} />
        </form>
        <div class="shortcuts" aria-label="Quick filters" role="group">
          {#each shortcuts as topic}
            <button class="shortcut" aria-pressed={selected.includes(topic)} on:click={() => toggle(topic)}>
              <Icon name={topic} size={15}/>{topic}
            </button>
          {/each}
        </div>
      </div>
      <img class="hero-sketch" src="/dungeon-lookout.webp" width="1160" height="580"
        alt="A torch-bearing adventurer faces a dark archway. A thick stone wall hides a kobold crouching in the next passage." />
    </div>
  </section>

  <div class="wrap directory" id="directory">
    <aside aria-label="Directory filters">
      <h2 class="desktop-filters"><Icon name="filters"/> Filters</h2>
      <button class="mobile-filters" aria-expanded={filtersOpen} aria-controls="filter-panel" on:click={() => filtersOpen = !filtersOpen}>
        <Icon name="filters"/> Filters {selected.length ? '(' + selected.length + ')' : ''}
        <span class:expanded={filtersOpen}><Icon name="chevron" size={16}/></span>
      </button>
      <div id="filter-panel" class:open={filtersOpen}>
        {#each topicGroups as group, i}
          <details open={i === 0}>
            <summary>{group.label} <Icon name="chevron" size={15}/></summary>
            <div class="options" role="group" aria-label={group.label}>
              {#each group.topics as topic}
                <button aria-pressed={selected.includes(topic)} on:click={() => toggle(topic)}>
                  <span class="tick" aria-hidden="true">{selected.includes(topic) ? '✓' : ''}</span>{topic}
                </button>
              {/each}
            </div>
          </details>
        {/each}
      </div>
    </aside>

    <section class="results" aria-labelledby="results-title">
      <div class="results-bar">
        <h2 id="results-title" tabindex="-1" bind:this={resultsHeading}>Generator directory</h2>
        <span class="count" role="status">{results.length} {results.length === 1 ? 'site' : 'sites'}</span>
        {#if filtered}<button class="clear" on:click={clear}>Clear filters</button>{:else}<span class="order">A–Z</span>{/if}
      </div>
      {#each results as entry (entry.name)}
        <article>
          <div class="entry-mark"><Icon name={entry.topics[0]} size={24}/></div>
          <div class="entry-body">
            <h3>
              {#if entry.availability === 'archived'}
                {entry.name} <small>Archived</small>
              {:else}
                <a href={entry.website.url}>{entry.name}<Icon name="arrow" size={15}/></a>
              {/if}
            </h3>
            <p>{entry.description}</p>
            {#if entry.availability === 'archived'}
              <p class="availability">Original tools unavailable.{#if entry.archiveUrl} <a href={entry.archiveUrl}>View archived site</a>{/if}</p>
            {/if}
            {#if entry.examples.some(link => entry.availability !== 'archived' || link.archiveUrl)}
              <ul class="tools" aria-label={'Generators from ' + entry.name}>
                {#each entry.examples as example}
                  {#if entry.availability !== 'archived'}
                    <li><a href={example.url}>{example.name} <Icon name="arrow" size={13}/></a></li>
                  {:else if example.archiveUrl}
                    <li><a href={example.archiveUrl}>{example.name} (archived) <Icon name="arrow" size={13}/></a></li>
                  {/if}
                {/each}
              </ul>
            {/if}
            <div class="entry-meta">
              <ul class="tags" aria-label="Topics">
                {#each entry.topics as topic}<li>{topic}</li>{/each}
              </ul>
              {#if entry.interview}
                <a class="interview" href={entry.interview.url} aria-label={'Creator interview about ' + entry.name}>
                  <Icon name="interview" size={13}/> Creator interview
                </a>
              {/if}
            </div>
          </div>
        </article>
      {:else}
        <div class="empty"><h3>No matching sites</h3><p>Try another search term or clear the filters to browse all sites.</p></div>
      {/each}
    </section>
  </div>
</main>
<footer><div class="wrap"><span>RPGGen</span> <div>Maintained by <a href="https://benovermyer.com">Ben Overmyer</a></div></div></footer>
