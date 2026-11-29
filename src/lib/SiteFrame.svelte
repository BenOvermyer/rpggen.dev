<script lang="ts">
  import Icon from './Icon.svelte';

  export let directoryHref = '#directory';
  export let skipHref = '#directory';
  export let skipLabel = 'Skip to directory';
</script>

<a class="skip" href={skipHref}>{skipLabel}</a>
<header class="masthead">
  <div class="wrap topbar">
    <a class="brand" href="/" aria-label="RPGGen home">
      <span class="brand-mark"><Icon name="compass" size={29}/></span>RPGGen
    </a>
    <nav aria-label="Main navigation">
      <a href={directoryHref}>Directory</a>
      <a href="https://github.com/BenOvermyer/rpggen.dev">GitHub <Icon name="arrow" size={13}/></a>
    </nav>
  </div>
</header>

<slot/>

<footer><div class="wrap"><span>RPGGen</span> <div>Maintained by <a href="https://benovermyer.com">Ben Overmyer</a></div></div></footer>
