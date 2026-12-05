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
<link rel="icon" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMjAgMjIwIiB3aWR0aD0iMjIwIiBoZWlnaHQ9IjIyMCIgeG1sbnM6YzJwYT0iaHR0cDovL2MycGEub3JnL21hbmlmZXN0Ij4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZjVhNGUiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjYjMxMjFjIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8IS0tIEZpbmFsOiBzcXVhcmUgbWFyayBmb3IgZmF2aWNvbnMgYW5kIGF2YXRhcnM7IHNtYWxsIGFjY2VudCBkb3QgcmVtb3ZlZCAtLT4KICA8cmVjdCB4PSIxMCIgeT0iMTAiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiByeD0iNDYiIGZpbGw9InVybCgjZykiLz4KICA8ZyBmaWxsPSIjZmZmZmZmIj4KICAgIDxyZWN0IHg9IjUwIiB5PSI1NCIgd2lkdGg9IjI2IiBoZWlnaHQ9IjExMiIgcng9IjUiLz4KICAgIDxyZWN0IHg9IjE0NCIgeT0iNTQiIHdpZHRoPSIyNiIgaGVpZ2h0PSIxMTIiIHJ4PSI1Ii8+CiAgICA8cmVjdCB4PSI3MiIgeT0iNTQiIHdpZHRoPSIyOCIgaGVpZ2h0PSIyOCIgcng9IjQiLz4KICAgIDxyZWN0IHg9Ijk2IiB5PSI4MiIgd2lkdGg9IjI4IiBoZWlnaHQ9IjI4IiByeD0iNCIvPgogICAgPHJlY3QgeD0iMTIwIiB5PSIxMTAiIHdpZHRoPSIyOCIgaGVpZ2h0PSIyOCIgcng9IjQiLz4KICA8L2c+CjxtZXRhZGF0YT48YzJwYTptYW5pZmVzdD5BQUFXZ21wMWJXSUFBQUFlYW5WdFpHTXljR0VBRVFBUWdBQUFxZ0E0bTNFRFl6SndZUUFBQUJaY2FuVnRZZ0FBQUVkcWRXMWtZekp0WVFBUkFCQ0FBQUNxQURpYmNRTjFjbTQ2WXpKd1lUb3hNbVZpWVdRNU1TMHpNR05tTFRReE5XTXRPR0l3WkMwd1pEa3lZVGt5TlRnd01EUUFBQUFEbDJwMWJXSUFBQUFwYW5WdFpHTXlZWE1BRVFBUWdBQUFxZ0E0bTNFRFl6SndZUzVoYzNObGNuUnBiMjV6QUFBQUFMeHFkVzFpQUFBQVJHcDFiV1JqWW05eUFCRUFFSUFBQUtvQU9KdHhFMk15Y0dFdWFXNW5jbVZrYVdWdWRDNTJNd0FBQUFBWVl6SnphR3dadlUyc1REVC9XTm9yYkhpZEdwd0FBQUJ3WTJKdmNxTnBaR002Wm05eWJXRjBiV2x0WVdkbEwzTjJaeXQ0Yld4cWFXNXpkR0Z1WTJWSlJIZ3NlRzF3T21scFpEb3pPVGd6TmpabE15MDBNakF6TFRSbVlUQXRPV0psT0MwMk5HRXpaR0ZsWlRWbE9UVnNjbVZzWVhScGIyNXphR2x3YUhCaGNtVnVkRTltQUFBQjRtcDFiV0lBQUFCQmFuVnRaR05pYjNJQUVRQVFnQUFBcWdBNG0zRVRZekp3WVM1aFkzUnBiMjV6TG5ZeUFBQUFBQmhqTW5Ob3ZUNGFTOTQ5UmRNeVZ6dXhZaUF1SGdBQUFabGpZbTl5b21kaFkzUnBiMjV6Z3FKbVlXTjBhVzl1YTJNeWNHRXViM0JsYm1Wa2FuQmhjbUZ0WlhSbGNuT2hhMmx1WjNKbFpHbGxiblJ6Z2FKamRYSnNlQzF6Wld4bUkycDFiV0ptUFdNeWNHRXVZWE56WlhKMGFXOXVjeTlqTW5CaExtbHVaM0psWkdsbGJuUXVkak5rYUdGemFGZ2dFRnpUVGZESGV1OTI5VmRodlhsOXUxdmQ2UkdUN3d0aFF4dWxNUGRFNXk2a1ptRmpkR2x2Ym5nZFkyOXRMbUZ1ZEdoeWIzQnBZeTVqYkdGMVpHVXVjSEp2ZG1sa1pXUnFjR0Z5WVcxbGRHVnljNkY0SDJOdmJTNWhiblJvY205d2FXTXViM0pwWjJsdUxXTnZibVpwWkdWdVkyVm5kVzVyYm05M2JtdGtaWE5qY21sd2RHbHZibmhtUTJ4aGRXUmxJSEJ5YjNacFpHVmtJSFJvYVhNZ1ptbHNaU0JoZENCMGFHVWdjbVZ4ZFdWemRDQnZaaUJoSUhWelpYSWdZVzVrSUcxaGVTQm9ZWFpsSUdOeVpXRjBaV1FnYjNJZ2JXOWthV1pwWldRZ2RHaGxJR1pwYkdVZ1kyOXVkR1Z1ZEhNdWJYTnZablIzWVhKbFFXZGxiblNoWkc1aGJXVm1RMnhoZFdSbGNtRnNiRUZqZEdsdmJuTkpibU5zZFdSbFpQVUFBQURJYW5WdFlnQUFBRUJxZFcxa1kySnZjZ0FSQUJDQUFBQ3FBRGliY1JOak1uQmhMbWhoYzJndVpHRjBZUUFBQUFBWVl6SnphR3dpVnBGcFh6QlRYOGV0Y0lkd1B4SUFBQUNBWTJKdmNxVmpZV3huWm5Ob1lUSTFObU53WVdSTUFBQUFBQUFBQUFBQUFBQUFaR2hoYzJoWUlHdGc3bCtiN3NmOFE1RmduTUQvSGVFWkVpUzdBa2VyUXRvbVk2NWpOdmU2Wkc1aGJXVnVhblZ0WW1ZZ2JXRnVhV1psYzNScVpYaGpiSFZ6YVc5dWM0R2laWE4wWVhKMEdRTW1abXhsYm1kMGFCa2VCQUFBQWo1cWRXMWlBQUFBSjJwMWJXUmpNbU5zQUJFQUVJQUFBS29BT0p0eEEyTXljR0V1WTJ4aGFXMHVkaklBQUFBQ0QyTmliM0tsWTJGc1oyWnphR0V5TlRacGMybG5ibUYwZFhKbGVFMXpaV3htSTJwMWJXSm1QUzlqTW5CaEwzVnlianBqTW5CaE9qRXlaV0poWkRreExUTXdZMll0TkRFMVl5MDRZakJrTFRCa09USmhPVEkxT0RBd05DOWpNbkJoTG5OcFoyNWhkSFZ5WldwcGJuTjBZVzVqWlVsRWVDeDRiWEE2YVdsa09qa3lZMlk0WmpNd0xUaGlPRFl0TkdRM09TMWlZMkZrTFdVMU1qZGhOR1E0WldSbFpISmpjbVZoZEdWa1gyRnpjMlZ5ZEdsdmJuT0RvbU4xY214NExYTmxiR1lqYW5WdFltWTlZekp3WVM1aGMzTmxjblJwYjI1ekwyTXljR0V1YVc1bmNtVmthV1Z1ZEM1Mk0yUm9ZWE5vV0NBUVhOTk44TWQ2NzNiMVYyRzllWDI3VzkzcEVaUHZDMkZERzZVdzkwVG5McUpqZFhKc2VDcHpaV3htSTJwMWJXSm1QV015Y0dFdVlYTnpaWEowYVc5dWN5OWpNbkJoTG1GamRHbHZibk11ZGpKa2FHRnphRmdnQ2h2WitNVlV4bFdwT0o2K2RhaEZld29KN1ZpaExCZ0Zmd0RRVkxtbGNxR2lZM1Z5YkhncGMyVnNaaU5xZFcxaVpqMWpNbkJoTG1GemMyVnlkR2x2Ym5Ndll6SndZUzVvWVhOb0xtUmhkR0ZrYUdGemFGZ2dVbGUvcjB3R1dFYUpBRk1ZZjZwTkxGMlhHOUtzZDFYUTJ5eDhlRC9jSU5kMFkyeGhhVzFmWjJWdVpYSmhkRzl5WDJsdVptK2paRzVoYldWdlFXNTBhSEp2Y0dsaklFWnBiR1Z6WjNabGNuTnBiMjVsTVM0d0xqQnJjM0JsWTFabGNuTnBiMjVsTWk0MExqQUFBQkE0YW5WdFlnQUFBQ2hxZFcxa1l6Smpjd0FSQUJDQUFBQ3FBRGliY1FOak1uQmhMbk5wWjI1aGRIVnlaUUFBQUJBSVkySnZjdEtFV1FJU29nRW1HQ0ZaQWdvd2dnSUdNSUlCamFBREFnRUNBaFJBNWFBSzdzSTUwTDY0Zy9vR1FnVTlaMVVUQURBS0JnZ3Foa2pPUFFRREF6QkpNUmN3RlFZRFZRUUtFdzVCYm5Sb2NtOXdhV01zSUZCQ1F6RXVNQ3dHQTFVRUF4TWxRVzUwYUhKdmNHbGpJRU52Ym5SbGJuUWdRM0psWkdWdWRHbGhiSE1nVW05dmRDQkRRVEFlRncweU5qQTRNRGN4T0RRek5UWmFGdzB5T0RBNE1EWXhPVFF6TlRaYU1FUXhGekFWQmdOVkJBb1REa0Z1ZEdoeWIzQnBZeXdnVUVKRE1Ta3dKd1lEVlFRREV5QkJiblJvY205d2FXTWdRMnhoZFdSbElFTnZiblJsYm5RZ1UybG5ibWx1WnpCWk1CTUdCeXFHU000OUFnRUdDQ3FHU000OUF3RUhBMElBQkpoNkNtdkxVQmdGRk5VMHZVS2xPVnRFNmRqZDE3TDVTdXdYMExlbUZpc0JNM2RrZC8zY3lqeEZBM1FvNVM0NmZYMC9paFkwVlo3bWZiOUtGNzAzdDVPaldEQldNQTRHQTFVZER3RUIvd1FFQXdJSGdEQVZCZ05WSFNVRURqQU1CZ29yQmdFRUFZUG9YZ0lCTUF3R0ExVWRFd0VCL3dRQ01BQXdId1lEVlIwakJCZ3dGb0FVemxIaUJJRk9aRnNqK09QRXo1bytuTUhYWE1Jd0NnWUlLb1pJemowRUF3TURad0F3WkFJd01YTWRGSjRCZXRMTFZZN09SdUU5bm9xYmJBWk9abi9hQXJYeVR3RkFaZktyUHp4RjJ2UG9KTmYxK1VDZGcxWEdBakJ3WDF6ZDlXR3FZa3FtTDVTRnF3MVF5U2pyMXpKZnBKTTkrMXJkRHdTUExNT1BPakt1aVhqb1UvcFVVZUc5UndtaFkzQmhaRmtObmdBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFQWllRT0V0Ulp5WlVNUHZMNXlKQnRBVjhZSVc2YTBIM2FId0Y5eks2aFI0UGwzVVo4YnVkTjV1algwT2NqRmxzNzk5ZTNDNnRwZG9rKzFpNVpQMk5zZUo0Y289PC9jMnBhOm1hbmlmZXN0PjwvbWV0YWRhdGE+PC9zdmc+Cg==">
<style>
/* Portfolio theme taken from the Z logo: red, coral, and white */
body { background: #ffffff; }
.hero { background: #ffffff; color: #111111; border-bottom: 6px solid #e52529; }
.top a { color: #111111; }
.top a:hover { color: #c41e22; }
.lede { color: #555555; }
.logo { border-radius: 0; }
.btn { background: #ff7a66; color: #111111; }
.btn-outline { border-color: #c41e22; color: #c41e22; }
.btn-outline:hover { background: #c41e22; color: #ffffff; }
.split { border-top-color: #f2d9d6; }
.split h2 { color: #111111; }
.split h2::before { background: #e52529; }
.game h3 a, .text-link { color: #c41e22; }
.open, .copy-btn { border-color: #c41e22; color: #c41e22; }
.open:hover, .copy-btn:hover { background: #c41e22; color: #ffffff; }
footer { background: #ffffff; color: #111111; border-top: 6px solid #e52529; }
footer a { color: #111111; }
footer p { color: #555555; }
footer p a { color: #c41e22; }
</style>
<style>
.page-cols { max-width: 72rem; margin: 0 auto; padding-inline: clamp(1.25rem, 5vw, 3.5rem); display: grid; gap: clamp(2rem, 5vw, 4rem); }
.main-col .split { grid-template-columns: minmax(0, 1fr); }
.main-col .split-head { position: static; }
.main-col .wrap { max-width: none; padding-inline: 0; }
@media (min-width: 960px) {
  .page-cols { grid-template-columns: minmax(0, 1fr) minmax(0, 22rem); align-items: start; }
  .side { position: sticky; top: 2rem; }
}
.side-box { border: 1px solid #f2d9d6; padding: 1rem 1.25rem 1.25rem; background: #ffffff; }
.side-box summary { display: flex; justify-content: space-between; align-items: center; gap: 1rem; cursor: pointer; list-style: none; font-family: "Unbounded", system-ui, sans-serif; font-weight: 600; font-size: 1.2rem; }
.side-box summary::-webkit-details-marker { display: none; }
.side-box summary::after { content: "\2212"; color: #c41e22; font-size: 1.4rem; line-height: 1; }
.side-box:not([open]) summary::after { content: "+"; }
.side-box summary:focus-visible { outline: 3px solid currentColor; outline-offset: 3px; }
.side-box .game { flex-direction: column; align-items: flex-start; padding-block: 1.1rem; }
.side-box .game-body { flex: none; }
.side-box .game h3 { font-size: 1.1rem; }
.side-box .open { margin-top: 0.75rem; }
</style>
</head>
<body>
<header class="hero">
<div class="wrap">
<nav class="top" aria-label="Main">
<a href="#games">Projects</a>
<a href="#about">About</a>
<a href="https://www.youtube.com/@Z3keeeK1ngYT/shorts">YouTube</a>
</nav>
<div class="hero-grid">
<figure class="logo-figure"><img class="logo" src="data:image/png;base64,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" alt="Z logo"></figure>
<div>
<h1>Z3keK!ng</h1>
<p class="lede">I like Astro Bot.</p>
<p>Here are the games and projects I've made, with a short paragraph on each one.</p>
<a class="btn" href="#games">See the projects</a>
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
<div class="page-cols">
<div class="main-col">
<section id="about" class="split" aria-labelledby="about-title">
<div class="split-head">
<h2 id="about-title">About</h2>
</div>
<div>
<p>I have been developing games since 2022, and I was inspired by the game <a href="https://www.teamasobi.com/">Astro Bot</a>, a platformer with a playful, polished style that showed me how much personality a game can have. That inspiration has stayed with me as I build my own projects. Today I make browser games and interactive projects under Nidhog Studios, focused on experiences that open instantly in your browser, with no downloads and no installations. The projects featured on this site include a 3D table tennis game, a Minecraft-inspired game, and a collection of Astro Bot music and sprites. They also include a disease simulator and a first-person shooter made by <a href="https://scratch.mit.edu/users/_Electricity1423_/">_Electricity1423_</a>.</p>
<p>I am currently looking to hire five to seven people to help grow Nidhog Studios and the projects that come next. If you share an interest in building playful, browser-based games, I would be glad to hear from you. To discuss opportunities, contact <a href="mailto:keyaan.Z3ke@protonmail.com">keyaan.Z3ke@protonmail.com</a>, and include a short introduction and a link to your work if you have one.</p>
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
</div>
<aside class="side" id="games" aria-label="Games">
<details class="side-box" open>
<summary>Games</summary>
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
</details>
</aside>
</div>


</main>
<footer>
<div class="wrap">
<nav aria-label="Footer">
<a href="#games">Projects</a>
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
