<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/header/document.svg?title=Ruthless+Designer&subtitle=Attack+the+interface.+Prove+the+better+move.&logo=target&theme=red&align=center&mode=dark" />
    <img alt="Ruthless Designer — attack the interface and prove the better move" src="https://shieldcn.dev/header/document.svg?title=Ruthless+Designer&subtitle=Attack+the+interface.+Prove+the+better+move.&logo=target&theme=red&align=center&mode=light" />
  </picture>
</p>

> Fierce, evidence-based critique of a design, however good it looks. It changes nothing.

<p align="center">
  <a href="https://github.com/gvastethecreator/ruthless-designer-skill/actions/workflows/ci.yml"><img alt="CI status" src="https://shieldcn.dev/github/ci/gvastethecreator/ruthless-designer-skill.svg?workflow=ci&branch=master&variant=secondary&size=xs" /></a>
  <a href="https://gvastethecreator.github.io/ruthless-designer-skill/"><img alt="Project site" src="https://shieldcn.dev/badge/site-pages-b91c1c.svg?logo=githubpages&variant=branded&size=xs" /></a>
  <a href="https://agentskills.io/"><img alt="Agent Skills compatible" src="https://shieldcn.dev/badge/Agent+Skills-compatible-111111.svg?variant=secondary&size=xs" /></a>
  <a href="https://github.com/gvastethecreator/ruthless-designer-skill/stargazers"><img alt="GitHub stars" src="https://shieldcn.dev/github/stars/gvastethecreator/ruthless-designer-skill.svg?variant=secondary&size=xs" /></a>
  <a href="LICENSE"><img alt="MIT license" src="https://shieldcn.dev/github/license/gvastethecreator/ruthless-designer-skill.svg?variant=secondary&size=xs" /></a>
</p>

[Project site](https://gvastethecreator.github.io/ruthless-designer-skill/) · [Install](#install) · [Runtime harness](#runtime-evidence-harness) · [Contributing](CONTRIBUTING.md)

## Use It For

Hand it a page, an app, a screen, an image or interface code. It answers like the art director who has to sign the work.

- **The idea goes first.** It imagines a rival built on a different idea and says what people lose by getting this one. If no rival wins, the idea stands.
- **The look weighs as much as the use.** It judges colour, layout, surface, type and pictures before it touches a button.
- **Every charge is tested.** It argues the defence, searches before calling anything missing and measures before giving a number.
- **The answer is short.** One verdict, then at most five charges, worst first, in about four hundred words. Each says what is there, what it costs and what to draw instead. Ask about a charge to get the rest of its evidence.
- **It holds its ground.** A fact it missed withdraws a charge. Insistence does not.

The [guide](SKILLS/ruthless-designer/SKILL.md) works on its own. Reports default to plain text. The [optional toolkit](SKILLS/ruthless-designer/toolkit.md) documents the repository's extra checks and report formats.

## Install

With the Skills CLI:

```bash
npx skills add gvastethecreator/ruthless-designer-skill
```

Portable copy install on macOS/Linux:

```bash
target="${CODEX_HOME:-$HOME/.codex}/skills/ruthless-designer"
mkdir -p "$target"
cp ./SKILLS/ruthless-designer/SKILL.md "$target/"
```

Portable copy install on PowerShell:

```powershell
$skillsRoot = if ($env:CODEX_HOME) { Join-Path $env:CODEX_HOME "skills" } else { Join-Path $env:USERPROFILE ".codex\skills" }
$target = Join-Path $skillsRoot "ruthless-designer"
New-Item -ItemType Directory -Force $target | Out-Null
Copy-Item -Force .\SKILLS\ruthless-designer\SKILL.md $target
```

Those copy commands are for consumers without the canonical checkout. `SKILLS/ruthless-designer` is the only editable skill directory. Workspace copies should be junctions or symbolic links to it; never edit or synchronize a second physical copy.

## Usage

```text
Use $ruthless-designer on this landing page. Everyone says it looks great.
```

```text
Use $ruthless-designer to tear this app apart. Open it and use it before you judge.
```

```text
Use $ruthless-designer on this poster. I only have the image.
```

## Validate The Package

Run the complete local gate:

```bash
pnpm run check
```

That command validates the skill and metadata, validates the evaluation specifications, runs detector/harness/installer regression tests, and exercises the deliberately bad smoke fixture.

The smoke fixture uses `.scratch/ruthless-designer-smoke`. If that directory contains prior outputs,
choose a fresh path with `pnpm run check --out <new-path>`, or use `pnpm run check --overwrite`
only when replacing those outputs is authorized. The same options apply to `pnpm run smoke`.

Individual commands:

```bash
pnpm run validate
pnpm run evals
npm test
pnpm run smoke
```

## Static Detector

```bash
node SKILLS/ruthless-designer/scripts/detect-ui-antipatterns.mjs --json --fail-on=P1 ./src
```

The detector fails closed for missing targets and zero compatible files. Use `--allow-empty` only when an empty scan is genuinely expected. Findings include confidence and applicability; aesthetic regex signals still require human confirmation.

Common options:

- `--list-rules`: inspect the executable rule catalog without scanning a target.
- `--explain <rule-id>`: inspect a rule's severity, confidence, applicability, and contextual exceptions.
- `--changed-only`: staged, unstaged, and untracked non-ignored files.
- `--include-ignored`: include normally skipped test/fixture/generated/vendor directories.
- `--allowlist` / `--baseline`: suppress stable finding fingerprints.
- `--category`: filter by rule or category.
- `--fail-on=P1|P2|P3`: choose the severity gate.

## Runtime Evidence Harness

Choose a task-owned output directory outside the source tree. Existing outputs cause an error
that lists conflicts; pass `--overwrite` only when their replacement is authorized. The harness
rejects output paths that coincide with an input.

Static plus runnable UI:

```bash
node SKILLS/ruthless-designer/scripts/run-interface-review.mjs --path ./src --url http://localhost:5173 --require-runtime --out ./output/ruthless-designer/app-shell
```

Strict layout-shift regression:

```bash
node SKILLS/ruthless-designer/scripts/run-interface-review.mjs --path ./src --url http://localhost:5173 --strict-cls --out ./output/ruthless-designer/app-shell-strict
```

The harness records source findings, successful/failed runtime observations, screenshots, console/network signals, viewport state, evidence coverage, and blocked gates. A screenshot is reported as captured and `not-compared`; the tool does not pretend capture alone proves visual quality.

Runtime action files support `assert-visible`, `assert-text`, and `assert-url`. Async state coverage passes only when every declared state has a non-empty named action group and a successful observable assertion; listing state names is not evidence. A signature claim also needs an observable target:

```bash
node SKILLS/ruthless-designer/scripts/run-interface-review.mjs --url http://localhost:5173 --require-signature --signature-proof "conflict rail is present" --signature-selector "[data-signature='conflict-rail']" --out ./output/ruthless-designer/signature
```

The report uses a nonnumeric `assessment`: `blocked` when a required evidence gate fails, `findings` when the package contains static or runtime findings, and `evidence-collected` when evidence was gathered without findings. It also records the highest severity, observed and unknown dimensions, and deliberately limited claims for production integrity, task effectiveness, and distinctiveness. `evidence-collected` is not a quality verdict; source plus screenshots still cannot prove that users understand the work or that the design is distinctive.

Gate automation with `--fail-on`, `--require-runtime`, `--require-signature`, and fixture-only `--expect-assessment`. The old `--fail-under-score`, `--fail-verdict`, and `--expect-verdict` flags are rejected because their numeric/verdict model claimed precision the harness did not possess.

Runtime screenshots and logs can contain private product data. The harness removes URL credentials, query strings, fragments, bearer tokens, and common secret assignments from its reports, but review artifacts before sharing them.

## Standalone Design Dossiers

Material critiques, screenshot reviews, design proposals, and redesign proposals can be delivered as synchronized evidence dossiers. Write the structured manifest, then generate strict ingestion-first Markdown plus standalone HTML:

```bash
node SKILLS/ruthless-designer/scripts/generate-design-report.mjs --manifest ./output/ruthless-designer/app-shell/report-manifest.json --out ./output/ruthless-designer/app-shell/report.html --strict-assets
```

The generator always writes `report.md` beside `report.html` (or accepts `--markdown-out <path.md>`), copies local evidence losslessly into `report-assets/`, and keeps both views on the same normalized manifest. It validates annotation geometry and cross-references, requires every marker to name its literal visible subject, rejects proposal callouts on before/reference evidence, and renders exact context-padded annotation zooms when dimensions are available. It also escapes hostile text, embeds supported local images in HTML, fails strict mode on missing/corrupt/external assets, remains readable without JavaScript, and prints cleanly. Draft mode exposes missing or remote evidence in both reports as a sanitized visible warning instead of silently omitting or fetching it.

The standalone generator overwrites its output paths; choose new paths or authorize replacement before running it.

The runtime harness also writes `report.md`, `report-assets/`, and `report.html` automatically beside `review.json` and the compact `README.md` index. That automated dossier remains an evidence pack: it does not turn detector output or a captured screenshot into a human design verdict.

## Check The Active Installation

Codex may be loading a copied or misdirected skill. Diagnose the required junction topology with:

```bash
pnpm run doctor
```

Use `--check` when any missing, copied, or misdirected target should fail:

```bash
node scripts/doctor-skill.mjs --check
```

Preview direct junctions for both `.agents` and `.codex`:

```bash
pnpm run install:local
```

Create missing junctions after inspecting the dry run:

```bash
node scripts/install-local-skill.mjs --write
```

Replacing a real directory or a junction to the wrong source requires explicit authority:

```bash
node scripts/install-local-skill.mjs --write --replace
```

The installer validates every destination before mutating any of them, rejects nested/same-source paths, and creates direct directory junctions on Windows. The doctor reports healthy only when every required destination resolves to the canonical skill; byte-identical copies still fail because copies can drift.

## Project Structure

- [`SKILL.md`](./SKILLS/ruthless-designer/SKILL.md): standalone critique guide.
- [`references/`](./SKILLS/ruthless-designer/references): optional maintainer notes the guide does not load, on creation, direction, product, production hardening, brand, data/information, visual craft, language/authorship, critique, motion implementation, proof, tooling, and contrasting examples.
- [`scripts/`](./SKILLS/ruthless-designer/scripts): dependency-free static detector and runtime evidence harness.
- [`tests/`](./tests): positive, negative, adversarial, validator, doctor, and installer regression tests.
- [`evals/`](./evals): trigger and behavioral contracts for clean-context forward testing.

## Status

Preview public skill project.

- Skill package, metadata, links, context budgets, and evaluation specs are validated locally.
- Static detector and harness adversarial suites run without external dependencies.
- Runtime browser evidence requires Playwright in the target project or a configured Playwright path.
- The harness captures evidence but deliberately does not claim visual comparison without an actual before/reference review.
- Behavioral eval cases are versioned; fresh-context forward tests remain the quality gate for future releases.

## Attribution And License

Released under the [MIT License](./LICENSE).

Support continued maintenance through [GitHub Sponsors](https://github.com/sponsors/gvastethecreator) or [Ko-fi](https://ko-fi.com/gvaste). Report vulnerabilities through the private route in [SECURITY.md](SECURITY.md).
