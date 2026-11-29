<script lang="ts">
  import type Entry from './lib/entry';
  import SiteFrame from './lib/SiteFrame.svelte';
  import ToolList from './lib/ToolList.svelte';

  export let entry: Entry;
  export let canonical: string;
  export let stylesheets: string[];
</script>

<html lang="en">
  <head>
    <meta charset="utf-8"/>
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <title>{entry.name} · RPGGen</title>
    <meta name="description" content={entry.description}/>
    <link rel="canonical" href={canonical}/>
    {#each stylesheets as href}<link rel="stylesheet" {href}/>{/each}
  </head>
  <body>
    <SiteFrame directoryHref="/#directory" skipHref="#provider" skipLabel="Skip to provider">
      <main id="provider" class="wrap provider">
        <h1>{entry.name}</h1>
        <p class="provider-description">{entry.description}</p>
        <ul class="tags" aria-label="Topics">
          {#each entry.topics as topic}<li>{topic}</li>{/each}
        </ul>
        <div class="provider-links">
          {#if entry.availability === 'archived'}
            <span>Original tools unavailable.</span>
            {#if entry.archiveUrl}<a href={entry.archiveUrl}>View archived site</a>{/if}
          {:else}
            <a href={entry.website.url}>Visit {entry.name}</a>
          {/if}
          {#if entry.interview}<a href={entry.interview.url}>Creator interview</a>{/if}
        </div>
        {#if entry.tools.some(tool => entry.availability !== 'archived' || tool.archiveUrl)}
          <h2>Tools</h2>
          <ToolList {entry} complete/>
        {/if}
      </main>
    </SiteFrame>
  </body>
</html>
