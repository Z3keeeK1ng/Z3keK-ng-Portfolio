<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Z3keK!ng | Portfolio</title>
<meta name="description" content="Portfolio of Z3keK!ng: games and projects, plus a love of Astro Bot.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800&family=Hanken+Grotesk:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root {
  --ice: #ffffff;
  --night: #111111;
  --helmet: #a3363f;
  --glow: #dc7d74;
  --mist: #555555;
  --line: #d6d6d6;
  color-scheme: light;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  background: var(--ice);
  color: var(--night);
  font: 400 1.125rem/1.7 "Hanken Grotesk", system-ui, sans-serif;
}
a { color: inherit; }
.wrap { max-width: 72rem; margin: 0 auto; padding-inline: clamp(1.25rem, 5vw, 3.5rem); }
.hero {
  background: var(--night);
  color: var(--ice);
  border-bottom: 6px solid var(--glow);
  padding-bottom: clamp(3.5rem, 8vw, 6rem);
}
.top {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.5rem 1.75rem;
  padding-block: 1.5rem;
  font-size: 1rem;
}
.top a { color: var(--ice); text-decoration: none; }
.top a:hover { text-decoration: underline; text-underline-offset: 0.25em; }
.hero-grid {
  display: grid;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
  padding-top: clamp(1rem, 4vw, 3rem);
}
@media (min-width: 800px) {
  .hero-grid { grid-template-columns: minmax(0, 22rem) 1fr; }
}
.logo {
  display: block;
  width: 100%;
  max-width: 22rem;
  height: auto;
  border-radius: 1.5rem;
}
h1 {
  font-family: "Unbounded", system-ui, sans-serif;
  font-weight: 800;
  font-size: clamp(2.8rem, 9vw, 6.5rem);
  line-height: 0.95;
  letter-spacing: -0.03em;
  margin: 0 0 1.25rem;
  overflow-wrap: anywhere;
}
.lede {
  margin: 0 0 2.25rem;
  font-size: clamp(1.25rem, 2.5vw, 1.6rem);
  color: var(--line);
}
.btn {
  display: inline-block;
  background: var(--glow);
  color: var(--night);
  font-weight: 600;
  padding: 0.9rem 1.5rem;
  text-decoration: none;
}
.btn:hover { text-decoration: underline; text-underline-offset: 0.25em; }
.split {
  display: grid;
  gap: clamp(2rem, 6vw, 5rem);
  padding-block: clamp(3rem, 7vw, 5.5rem);
}
@media (min-width: 800px) {
  .split { grid-template-columns: minmax(0, 16rem) 1fr; }
  .split-head { position: sticky; top: 2rem; align-self: start; }
}
h2 {
  font-family: "Unbounded", system-ui, sans-serif;
  font-weight: 600;
  font-size: clamp(1.5rem, 3vw, 2rem);
  line-height: 1.2;
  margin: 0 0 0.75rem;
}
.split div > p { margin: 0 0 1rem; max-width: 62ch; }
.split div > p:last-child { margin-bottom: 0; }
.split-head p { color: var(--mist); }
.game {
  padding-block: 2rem;
  border-top: 1px solid var(--line);
}
.game:first-child { border-top: 0; padding-top: 0; }
.game h3 {
  font-family: "Unbounded", system-ui, sans-serif;
  font-weight: 600;
  font-size: clamp(1.35rem, 2.6vw, 1.75rem);
  line-height: 1.2;
  margin: 0 0 0.6rem;
}
.game h3 a {
  color: var(--helmet);
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.2em;
}
.game h3 a:hover { text-decoration-color: var(--night); }
.game p { margin: 0; max-width: 62ch; }
.text-link {
  color: var(--helmet);
  font-weight: 600;
  text-underline-offset: 0.25em;
}
footer {
  background: var(--night);
  color: var(--ice);
  border-top: 6px solid var(--glow);
  padding-block: 2.5rem;
}
footer nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
  margin-bottom: 1rem;
}
footer a { color: var(--ice); text-decoration: none; }
footer a:hover { text-decoration: underline; }
footer p { margin: 0; font-size: 0.95rem; color: var(--line); }
:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
  border-radius: 2px;
}
.btn:focus-visible { outline-color: var(--glow); }
@media (prefers-reduced-motion: no-preference) {
  .logo { animation: rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  html { scroll-behavior: smooth; }
}
@keyframes rise {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}
.game { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 1rem 2rem; }
.game-body { flex: 1 1 26rem; min-width: 0; }
.open { flex: none; margin-top: 0.4rem; border: 2px solid var(--night); color: var(--night); font-weight: 600; padding: 0.5rem 1.1rem; text-decoration: none; }
.open:hover { background: var(--night); color: var(--ice); }

</style>
<style>
.address-row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1rem; }
.address-row .address { flex: 1 1 18rem; min-width: 0; margin: 0; font-weight: 600; overflow-wrap: anywhere; }
.copy-btn { flex: none; border: 2px solid var(--night); color: var(--night); background: transparent; font: inherit; font-weight: 600; padding: 0.5rem 1.1rem; cursor: pointer; }
.copy-btn:hover { background: var(--night); color: var(--ice); }
.split .copy-status { margin: 0.5rem 0 0; font-size: 0.95rem; color: var(--mist); }
</style>
<style>
.logo-figure { margin: 0; }
.logo-credit { margin: 0.75rem 0 0; font-size: 0.9rem; color: var(--line); }
</style>
<style>
.logo { border-radius: 0; }
</style>
<style>
.hero { background: #2e2e2e; }
footer { background: #2e2e2e; }
</style>
<style>
body { background: #fbf8f7; }
.split { border-top-color: #eadcda; }
.split h2 { color: #a3363f; }
.split h2::before { content: ""; display: block; width: 2.5rem; height: 4px; background: #dc7d74; margin-bottom: 1rem; }
.num { color: #dc7d74; }
</style>
</head>
<body>
<header class="hero">
<div class="wrap">
<nav class="top" aria-label="Main">
<a href="#projects">Projects</a>
<a href="#about">About</a>
<a href="https://www.youtube.com/@Z3keeeK1ngYT/shorts">YouTube</a>
</nav>
<div class="hero-grid">
<figure class="logo-figure"><img class="logo" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMjAgMjIwIiB3aWR0aD0iMjIwIiBoZWlnaHQ9IjIyMCIgeG1sbnM6YzJwYT0iaHR0cDovL2MycGEub3JnL21hbmlmZXN0Ij4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZjVhNGUiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjYjMxMjFjIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8IS0tIEZpbmFsOiBzcXVhcmUgbWFyayBmb3IgZmF2aWNvbnMgYW5kIGF2YXRhcnM7IHNtYWxsIGFjY2VudCBkb3QgcmVtb3ZlZCAtLT4KICA8cmVjdCB4PSIxMCIgeT0iMTAiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iNDYiIGZpbGw9InVybCgjZykiLz4KICA8ZyBmaWxsPSIjZmZmZmZmIj4KICAgIDxyZWN0IHg9IjUwIiB5PSI1NCIgd2lkdGg9IjI2IiBoZWlnaHQ9IjExMiIgcng9IjUiLz4KICAgIDxyZWN0IHg9IjE0NCIgeT0iNTQiIHdpZHRoPSIyNiIgaGVpZ2h0PSIxMTIiIHJ4PSI1Ii8+CiAgICA8cmVjdCB4PSI3MiIgeT0iNTQiIHdpZHRoPSIyOCIgaGVpZ2h0PSIyOCIgcng9IjQiLz4KICAgIDxyZWN0IHg9Ijk2IiB5PSI4MiIgd2lkdGg9IjI4IiBoZWlnaHQ9IjI4IiByeD0iNCIvPgogICAgPHJlY3QgeD0iMTIwIiB5PSIxMTAiIHdpZHRoPSIyOCIgaGVpZ2h0PSIyOCIgcng9IjQiLz4KICA8L2c+CjxtZXRhZGF0YT48YzJwYTptYW5pZmVzdD5BQUFXZ21wMWJXSUFBQUFlYW5WdFpHTXljR0VBRVFBUWdBQUFxZ0E0bTNFRFl6SndZUUFBQUJaY2FuVnRZZ0FBQUVkcWRXMWtZekp0WVFBUkFCQ0FBQUNxQURpYmNRTjFjbTQ2WXpKd1lUb3hNbVZpWVdRNU1TMHpNR05tTFRReE5XTXRPR0l3WkMwd1pEa3lZVGt5TlRnd01EUUFBQUFEbDJwMWJXSUFBQUFwYW5WdFpHTXlZWE1BRVFBUWdBQUFxZ0E0bTNFRFl6SndZUzVoYzNObGNuUnBiMjV6QUFBQUFMeHFkVzFpQUFBQVJHcDFiV1JqWW05eUFCRUFFSUFBQUtvQU9KdHhFMk15Y0dFdWFXNW5jbVZrYVdWdWRDNTJNd0FBQUFBWVl6SnphR3dadlUyc1REVC9XTm9yYkhpZEdwd0FBQUJ3WTJKdmNxTnBaR002Wm05eWJXRjBiV2x0WVdkbEwzTjJaeXQ0Yld4cWFXNXpkR0Z1WTJWSlJIZ3NlRzF3T21scFpEb3pPVGd6TmpabE15MDBNakF6TFRSbVlUQXRPV0psT0MwMk5HRXpaR0ZsWlRWbE9UVnNjbVZzWVhScGIyNXphR2x3YUhCaGNtVnVkRTltQUFBQjRtcDFiV0lBQUFCQmFuVnRaR05pYjNJQUVRQVFnQUFBcWdBNG0zRVRZekp3WVM1aFkzUnBiMjV6TG5ZeUFBQUFBQmhqTW5Ob3ZUNGFTOTQ5UmRNeVZ6dXhZaUF1SGdBQUFabGpZbTl5b21kaFkzUnBiMjV6Z3FKbVlXTjBhVzl1YTJNeWNHRXViM0JsYm1Wa2FuQmhjbUZ0WlhSbGNuT2hhMmx1WjNKbFpHbGxiblJ6Z2FKamRYSnNlQzF6Wld4bUkycDFiV0ptUFdNeWNHRXVZWE56WlhKMGFXOXVjeTlqTW5CaExtbHVaM0psWkdsbGJuUXVkak5rYUdGemFGZ2dFRnpUVGZESGV1OTI5VmRodlhsOXUxdmQ2UkdUN3d0aFF4dWxNUGRFNXk2a1ptRmpkR2x2Ym5nZFkyOXRMbUZ1ZEdoeWIzQnBZeTVqYkdGMVpHVXVjSEp2ZG1sa1pXUnFjR0Z5WVcxbGRHVnljNkY0SDJOdmJTNWhiblJvY205d2FXTXViM0pwWjJsdUxXTnZibVpwWkdWdVkyVm5kVzVyYm05M2JtdGtaWE5qY21sd2RHbHZibmhtUTJ4aGRXUmxJSEJ5YjNacFpHVmtJSFJvYVhNZ1ptbHNaU0JoZENCMGFHVWdjbVZ4ZFdWemRDQnZaaUJoSUhWelpYSWdZVzVrSUcxaGVTQm9ZWFpsSUdOeVpXRjBaV1FnYjNJZ2JXOWthV1pwWldRZ2RHaGxJR1pwYkdVZ1kyOXVkR1Z1ZEhNdWJYTnZablIzWVhKbFFXZGxiblNoWkc1aGJXVm1RMnhoZFdSbGNtRnNiRUZqZEdsdmJuTkpibU5zZFdSbFpQVUFBQURJYW5WdFlnQUFBRUJxZFcxa1kySnZjZ0FSQUJDQUFBQ3FBRGliY1JOak1uQmhMbWhoYzJndVpHRjBZUUFBQUFBWVl6SnphR3dpVnBGcFh6QlRYOGV0Y0lkd1B4SUFBQUNBWTJKdmNxVmpZV3huWm5Ob1lUSTFObU53WVdSTUFBQUFBQUFBQUFBQUFBQUFaR2hoYzJoWUlHdGc3bCtiN3NmOFE1RmduTUQvSGVFWkVpUzdBa2VyUXRvbVk2NWpOdmU2Wkc1aGJXVnVhblZ0WW1ZZ2JXRnVhV1psYzNScVpYaGpiSFZ6YVc5dWM0R2laWE4wWVhKMEdRTW1abXhsYm1kMGFCa2VCQUFBQWo1cWRXMWlBQUFBSjJwMWJXUmpNbU5zQUJFQUVJQUFBS29BT0p0eEEyTXljR0V1WTJ4aGFXMHVkaklBQUFBQ0QyTmliM0tsWTJGc1oyWnphR0V5TlRacGMybG5ibUYwZFhKbGVFMXpaV3htSTJwMWJXSm1QUzlqTW5CaEwzVnlianBqTW5CaE9qRXlaV0poWkRreExUTXdZMll0TkRFMVl5MDRZakJrTFRCa09USmhPVEkxT0RBd05DOWpNbkJoTG5OcFoyNWhkSFZ5WldwcGJuTjBZVzVqWlVsRWVDeDRiWEE2YVdsa09qa3lZMlk0WmpNd0xUaGlPRFl0TkdRM09TMWlZMkZrTFdVMU1qZGhOR1E0WldSbFpISmpjbVZoZEdWa1gyRnpjMlZ5ZEdsdmJuT0RvbU4xY214NExYTmxiR1lqYW5WdFltWTlZekp3WVM1aGMzTmxjblJwYjI1ekwyTXljR0V1YVc1bmNtVmthV1Z1ZEM1Mk0yUm9ZWE5vV0NBUVhOTk44TWQ2NzNiMVYyRzllWDI3VzkzcEVaUHZDMkZERzZVdzkwVG5McUpqZFhKc2VDcHpaV3htSTJwMWJXSm1QV015Y0dFdVlYTnpaWEowYVc5dWN5OWpNbkJoTG1GamRHbHZibk11ZGpKa2FHRnphRmdnQ2h2WitNVlV4bFdwT0o2K2RhaEZld29KN1ZpaExCZ0Zmd0RRVkxtbGNxR2lZM1Z5YkhncGMyVnNaaU5xZFcxaVpqMWpNbkJoTG1GemMyVnlkR2x2Ym5Ndll6SndZUzVvWVhOb0xtUmhkR0ZrYUdGemFGZ2dVbGUvcjB3R1dFYUpBRk1ZZjZwTkxGMlhHOUtzZDFYUTJ5eDhlRC9jSU5kMFkyeGhhVzFmWjJWdVpYSmhkRzl5WDJsdVptK2paRzVoYldWdlFXNTBhSEp2Y0dsaklFWnBiR1Z6WjNabGNuTnBiMjVsTVM0d0xqQnJjM0JsWTFabGNuTnBiMjVsTWk0MExqQUFBQkE0YW5WdFlnQUFBQ2hxZFcxa1l6Smpjd0FSQUJDQUFBQ3FBRGliY1FOak1uQmhMbk5wWjI1aGRIVnlaUUFBQUJBSVkySnZjdEtFV1FJU29nRW1HQ0ZaQWdvd2dnSUdNSUlCamFBREFnRUNBaFJBNWFBSzdzSTUwTDY0Zy9vR1FnVTlaMVVUQURBS0JnZ3Foa2pPUFFRREF6QkpNUmN3RlFZRFZRUUtFdzVCYm5Sb2NtOXdhV01zSUZCQ1F6RXVNQ3dHQTFVRUF4TWxRVzUwYUhKdmNHbGpJRU52Ym5SbGJuUWdRM0psWkdWdWRHbGhiSE1nVW05dmRDQkRRVEFlRncweU5qQTRNRGN4T0RRek5UWmFGdzB5T0RBNE1EWXhPVFF6TlRaYU1FUXhGekFWQmdOVkJBb1REa0Z1ZEdoeWIzQnBZeXdnVUVKRE1Ta3dKd1lEVlFRREV5QkJiblJvY205d2FXTWdRMnhoZFdSbElFTnZiblJsYm5RZ1UybG5ibWx1WnpCWk1CTUdCeXFHU000OUFnRUdDQ3FHU000OUF3RUhBMElBQkpoNkNtdkxVQmdGRk5VMHZVS2xPVnRFNmRqZDE3TDVTdXdYMExlbUZpc0JNM2RrZC8zY3lqeEZBM1FvNVM0NmZYMC9paFkwVlo3bWZiOUtGNzAzdDVPaldEQldNQTRHQTFVZER3RUIvd1FFQXdJSGdEQVZCZ05WSFNVRURqQU1CZ29yQmdFRUFZUG9YZ0lCTUF3R0ExVWRFd0VCL3dRQ01BQXdId1lEVlIwakJCZ3dGb0FVemxIaUJJRk9aRnNqK09QRXo1bytuTUhYWE1Jd0NnWUlLb1pJemowRUF3TURad0F3WkFJd01YTWRGSjRCZXRMTFZZN09SdUU5bm9xYmJBWk9abi9hQXJYeVR3RkFaZktyUHp4RjJ2UG9KTmYxK1VDZGcxWEdBakJ3WDF6ZDlXR3FZa3FtTDVTRnF3MVF5U2pyMXpKZnBKTTkrMXJkRHdTUExNT1BPakt1aVhqb1UvcFVVZUc5UndtaFkzQmhaRmtObmdBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFQWllRT0V0Ulp5WlVNUHZMNXlKQnRBVjhZSVc2YTBIM2FId0Y5eks2aFI0UGwzVVo4YnVkTjV1algwT2NqRmxzNzk5ZTNDNnRwZG9rKzFpNVpQMk5zZUo0Y289PC9jMnBhOm1hbmlmZXN0PjwvbWV0YWRhdGE+PC9zdmc+Cg==" alt="Nidhog Studios logo"></figure>
<div>
<h1>Z3keK!ng</h1>
<p class="lede">I like Astro Bot.</p>
<p>Here are the games and projects I've made, with a short paragraph on each one.</p>
<a class="btn" href="#projects">See the projects</a>
</div>
</div>
</div>
</header>
<main>
<section id="donate" class="wrap split" aria-labelledby="donate-title">
<div class="split-head">
<h2 id="donate-title">Make a donation with crypto</h2>
</div>
<div>
<p>Send Bitcoin to this Proton Wallet address.</p>
<div class="address-row">
<p class="address">bc1qneth3xx702ndaq7jmv2vx0cppgudm6dz8qxl0j</p>
<button type="button" class="copy-btn" data-copy="bc1qneth3xx702ndaq7jmv2vx0cppgudm6dz8qxl0j">Copy</button>
</div>
<p>For other crypto, email <a href="mailto:keyaan.Z3ke@protonmail.com">keyaan.Z3ke@protonmail.com</a> first to get the right address.</p>
<p class="copy-status" role="status" aria-live="polite"></p>
</div>
</section>
<section id="about" class="wrap split" aria-labelledby="about-title">
<div class="split-head">
<h2 id="about-title">About</h2>
</div>
<div>
<p>I'm Z3keK!ng, and I make games under Nidhog Studios. I like Astro Bot, and one of my projects below is built around its music and sprites.</p>
<p>Everything below is hosted on GitHub Pages, so each project opens in a browser from its own page. Click a title to open the project, and read the paragraph under it for a short description.</p>
</div>
</section>
<section id="youtube" class="wrap split" aria-labelledby="youtube-title">
<div class="split-head">
<h2 id="youtube-title">YouTube</h2>
</div>
<div>
<p>My YouTube channel, Z3keK!ng - Dev, is where I promote Nidhog Studios, an indie browser gaming hub. Its games and projects play right in your web browser, with zero downloads required.</p>
<p><a class="text-link" href="https://www.youtube.com/@Z3keeeK1ngYT/shorts">Watch the Shorts</a></p>
</div>
</section>
<section id="projects" class="wrap split" aria-labelledby="projects-title">
<div class="split-head">
<h2 id="projects-title">Projects</h2>
<p>Each project has its own page on GitHub Pages.</p>
</div>
<div>
<article class="game">
<div class="game-body">
<h3><a href="https://z3keeek1ng.github.io/The-Playroom-PS4-Edition-For-PC-and-Mobile-/">The Playroom PS4 Edition</a></h3>
<p>An edition of The Playroom built for PC and mobile. Because it's hosted on its own page, you can open it in a browser without a console.</p>
</div>
<a class="open" href="https://z3keeek1ng.github.io/The-Playroom-PS4-Edition-For-PC-and-Mobile-/" aria-label="Open The Playroom PS4 Edition">Open</a>
</article>
<article class="game">
<div class="game-body">
<h3><a href="https://z3keeek1ng.github.io/Z3keeeK1ng/">Flight Command</a></h3>
<p>A project from the Z3keeeK1ng page, hosted on its own page like the rest. A fuller description, covering what the game is about and how to play, is coming soon.</p>
</div>
<a class="open" href="https://z3keeek1ng.github.io/Z3keeeK1ng/" aria-label="Open Flight Command">Open</a>
</article>
<article class="game">
<div class="game-body">
<h3><a href="https://z3keeek1ng.github.io/Disease-Simulator-V1/">Disease Simulator V1</a></h3>
<p>A simulator built around diseases, shared here as version 1. The game's own page says it was made by its creator, and it opens in a browser from its own page.</p>
</div>
<a class="open" href="https://z3keeek1ng.github.io/Disease-Simulator-V1/" aria-label="Open Disease Simulator V1">Open</a>
</article>
<article class="game">
<div class="game-body">
<h3><a href="https://z3keeek1ng.github.io/Astro-Bot-Rescue-Mission-Soundtrack-/">Astro Bot Rescue Mission Soundtrack</a></h3>
<p>Music and sprites from Astro Bot, shared on a page of their own. The page brings the project's sprites and music together, so you can look at the artwork and listen to the soundtrack in one place.</p>
</div>
<a class="open" href="https://z3keeek1ng.github.io/Astro-Bot-Rescue-Mission-Soundtrack-/" aria-label="Open Astro Bot Rescue Mission Soundtrack">Open</a>
</article>
<article class="game">
<div class="game-body">
<h3><a href="https://z3keeek1ng.github.io/Paper-Minecraft-V1/">Paper Minecraft V1</a></h3>
<p>A Minecraft-style game, shared here as version 1. Like the other projects, it opens from its own page in a browser, so you can open it without installing anything.</p>
</div>
<a class="open" href="https://z3keeek1ng.github.io/Paper-Minecraft-V1/" aria-label="Open Paper Minecraft V1">Open</a>
</article>
<article class="game">
<div class="game-body">
<h3><a href="https://z3keeek1ng.github.io/3d-Table-Tennis-/">3D Table Tennis</a></h3>
<p>Play table tennis in 3D against the computer. The score appears on screen as you play, so you can follow the match, and there are controls for sound and pause, so you can mute the game or stop for a moment.</p>
</div>
<a class="open" href="https://z3keeek1ng.github.io/3d-Table-Tennis-/" aria-label="Open 3D Table Tennis">Open</a>
</article>
<article class="game">
<div class="game-body">
<h3><a href="https://z3keeek1ng.github.io/Fps-shooter-by-Electricity1423/">FPS Shooter</a></h3>
<p>A first-person shooter made by <a href="https://scratch.mit.edu/users/_Electricity1423_/">_Electricity1423_</a>, hosted here on GitHub Pages with its creator credited.</p>
</div>
<a class="open" href="https://z3keeek1ng.github.io/Fps-shooter-by-Electricity1423/" aria-label="Open FPS Shooter">Open</a>
</article>
</div>
</section>
</main>
<footer>
<div class="wrap">
<nav aria-label="Footer">
<a href="#projects">Projects</a>
<a href="#about">About</a>
<a href="https://www.youtube.com/@Z3keeeK1ngYT/shorts">YouTube</a>
</nav>
<p>Nidhog Studios is a TradeMark of Z3keK!ng©</p>
</div>
</footer>
<script>
(function () {
  var status = document.querySelector('#donate .copy-status');
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      function fallback() {
        var field = document.createElement('textarea');
        field.value = text;
        field.setAttribute('readonly', '');
        field.style.position = 'absolute';
        field.style.left = '-9999px';
        document.body.appendChild(field);
        field.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(field);
        status.textContent = ok ? 'Copied to clipboard.' : 'Could not copy. Select the address to copy it by hand.';
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () { status.textContent = 'Copied to clipboard.'; },
          fallback
        );
      } else {
        fallback();
      }
    });
  });
})();
</script>
</body>
</html>
