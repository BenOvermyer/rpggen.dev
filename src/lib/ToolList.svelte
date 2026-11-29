<script lang="ts">
  import Icon from './Icon.svelte';
  import type Entry from './entry';
  import { normalize, searchWords } from './search';

  export let entry: Entry;
  export let query = '';
  export let complete = false;

  const previewSize = 4;
  let expanded = false;

  $: tools = entry.tools.filter(tool => entry.availability !== 'archived' || tool.archiveUrl);
  $: words = searchWords(query);
  $: ordered = words.length
    ? tools.map(tool => {
        const name = normalize(tool.name);
        return { tool, hits: words.filter(word => name.includes(word)).length };
      })
      .sort((a, b) => b.hits - a.hits)
      .map(match => match.tool)
    : tools;
  $: visible = complete || expanded ? ordered : ordered.slice(0, previewSize);
</script>

{#if tools.length}
  {#if !complete && tools.length > previewSize}
    <button class="toggle-tools" aria-expanded={expanded} on:click={() => expanded = !expanded}>
      {expanded ? 'Show fewer tools' : 'Show all ' + tools.length + ' tools'}
    </button>
  {/if}
  <ul class="tools" aria-label={'Tools from ' + entry.name}>
    {#each visible as tool}
      <li>
        <a href={entry.availability === 'archived' ? tool.archiveUrl : tool.url}>
          {tool.name}{entry.availability === 'archived' ? ' (archived)' : ''} {#if !complete}<Icon name="arrow" size={13}/>{/if}
        </a>
        {#if tool.archiveUrl && entry.availability !== 'archived'}
          <a href={tool.archiveUrl} aria-label={'Archived copy of ' + tool.name}>(archive)</a>
        {/if}
      </li>
    {/each}
  </ul>
{/if}
