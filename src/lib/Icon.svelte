<script lang="ts">
  export let name: string;
  export let size = 18;

  const paths: Record<string, string> = {
    compass: 'M12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5Z M12 2v10l2.5-2.5 M12 22V12l-2.5 2.5 M2 12h10l-2.5-2.5 M22 12H12l2.5 2.5',
    search: 'M20.5 20.5 16 16 M18 10.8a7.2 7.2 0 1 1-14.4 0 7.2 7.2 0 0 1 14.4 0Z',
    arrow: 'M6 18 18 6 M7 6h11v11',
    chevron: 'm7 10 5 5 5-5',
    filters: 'M3 7h5m4 0h9M3 17h10m4 0h4 M8 4v6m8 4v6',
    clear: 'm6 6 12 12M18 6 6 18',
    interview: 'M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-6 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z M7 9h10M7 13h6',
    Names: 'm4 20 4-1 12-12-3-3L5 16l-1 4Z M14 7l3 3M4 22h16',
    Maps: 'm2.5 5.5 6-2.5 7 3 6-2.5v15l-6 2.5-7-3-6 2.5z M8.5 3v15m7-12v15',
    Characters: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2Z',
    Settlements: 'M3 21V7h3V4h3v5h6V4h3v3h3v14z M9 21v-5a3 3 0 0 1 6 0v5 M5 12h2m10 0h2',
    Items: 'M9 3h6m-5 0v6L4.5 17.5A2.2 2.2 0 0 0 6.4 21h11.2a2.2 2.2 0 0 0 1.9-3.5L14 9V3 M7 15h10',
    Encounters: 'm4 3 3 1 12 12-3 3L4 7z M14 20l6-6m-2 4 3 3 M13 8l4-4 3-1-1 4-3 4 M4 14l6 6m-4-2-3 3',
    Worldbuilding: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z M3 12h18 M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z',
    book: 'M3 4c3-1 6 0 9 2 3-2 6-3 9-2v14c-3-1-6 0-9 2-3-2-6-3-9-2Z M12 6v14',
  };
</script>

<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d={paths[name] || paths.book}/>
</svg>
