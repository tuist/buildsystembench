import timings from './timings.json' with { type: 'json' };

const scenarios = {
  clean: ['Clean build', 'Fresh tool state, including startup'],
  noop: ['Warm no-op', 'Repeat with no source changes'],
  leaf: ['Warm leaf edit', 'One C file changes after priming'],
};
const number = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 3 });
const rows = Object.entries(scenarios).map(([id, [title, detail]]) => {
  const { bazel, buck2, struo } = timings[id].medians_ms;
  return `<tr><th scope="row">${title}<small>${detail}</small></th>${[bazel, buck2, struo].map(value => `<td>${number.format(value)} <span>ms</span></td>`).join('')}</tr>`;
}).join('');
const { ci95 } = timings.aa;
const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="An open benchmark for general-purpose build systems. Compare Bazel, Buck2 and Struo under the same conditions.">
<title>Build System Bench</title><link rel="stylesheet" href="/style.css">
</head>
<body><header><div class="frame masthead"><span class="mark" aria-hidden="true">▰</span> Build System Bench <span class="edition">FIELD NOTES / 001</span></div></header>
<main class="frame">
<section class="intro" aria-labelledby="title">
<p class="eyebrow">OPEN BENCHMARK · LOCAL BUILD PILOT</p>
<h1 id="title">Same code.<br>Different build systems.</h1>
<p class="lede">Bazel, Buck2 and Struo build the same C program on the same machine. We measure clean builds, no-ops and source edits separately.</p>
</section>
<section class="results" aria-labelledby="results">
<div class="section-head"><h2 id="results">Local pilot results</h2><span class="badge">Not a ranking</span></div>
<p>Median wall time from 18 balanced blocks per scenario on one Linux VM.</p>
<table aria-labelledby="results"><thead><tr><th scope="col">Scenario</th><th scope="col">Bazel</th><th scope="col">Buck2</th><th scope="col">Struo</th></tr></thead><tbody>${rows}</tbody></table>
<aside><strong>What the pilot proved:</strong> All three tools produced byte-identical executables. Identical Struo runs still yielded a 95% paired ratio interval of ${ci95[0].toFixed(2)}× to ${ci95[1].toFixed(2)}×. Small differences need a dedicated-machine rerun.</aside>
</section>
<section class="method" aria-labelledby="method"><p class="eyebrow">THE METHOD</p><h2 id="method">Measure the noise first.</h2>
<p>We rotate the tool order and reset build state before every trial. The audit counts actual compiler and linker actions. An A/A control runs the same command under two labels to see how much apparent difference the machine can introduce on its own.</p>
<p>Clean time includes tool startup and offline Bazel dependency extraction. These runs do not cover remote caching or execution. Tuist publishes this benchmark and develops Struo.</p>
<p><a href="/pilot.tar.gz">Download the harness and raw samples</a></p></section>
</main><footer><div class="frame">BUILD SYSTEM BENCH · DECEMBER 2026</div></footer>
</body></html>`;

export default {
  fetch(request) {
    if (new URL(request.url).pathname !== '/') return new Response('Not found', { status: 404 });
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } });
    }
    return new Response(request.method === 'HEAD' ? null : page, {
      headers: { 'content-type': 'text/html; charset=utf-8', 'x-content-type-options': 'nosniff' },
    });
  },
};
