<p align="center">
  <img src="../assets/prod/t3-black-web-icon-192x192.png" width="80" height="80" alt="PaperWrite icon" />
</p>

<h1 align="center">PaperWrite</h1>

<p align="center">Review a LaTeX paper with a coding agent, on the typeset page.</p>

> **Unofficial fork.** PaperWrite is based on the [T3 Code](https://github.com/pingdotgg/t3code)
> source code. It is not affiliated with, endorsed by, or maintained by T3 Tools, Inc.

PaperWrite shows the live PDF of your paper beside the chat. Select a passage, say what bothers you,
and the agent proposes rewrites. Each one is typeset in the whole document, so you compare real line
breaks and page layout before applying it.

## Install

Download the Apple Silicon build from
[Releases](https://github.com/abcamiletto/t3code/releases/latest). It is not notarized by Apple.
Papers build with [Tectonic](https://tectonic-typesetting.github.io/):

```sh
brew install tectonic
```

PaperWrite installs beside T3 Code and keeps its own data.

## Docs

- [Using the Paper panel](../docs/user/paper.md)
- [Maintaining and building the fork](../FORK.md)
- [Upstream README](../README.md)

The source code is [MIT licensed](../LICENSE).
