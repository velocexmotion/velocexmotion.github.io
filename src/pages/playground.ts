export function renderPlaygroundPage(playground: string): string {
  return `<article class="doc-page"><div class="doc-kicker">Examples</div><h1>Playground</h1>
    <p class="doc-lead">Try predefined examples powered by the installed Velocex package. These demos do not evaluate arbitrary JavaScript.</p>
    ${playground}</article>`;
}
