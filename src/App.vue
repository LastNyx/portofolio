<script setup>
import { onMounted } from 'vue'
import { profile, experience, clientWork, ownWork, stack, footerLinks } from './content.js'
import { playIntro, playScrollEntries } from './motion.js'

onMounted(() => {
  playIntro()
  playScrollEntries()
})

// How far along a project is, as the lit part of a moon.
const moon = {
  crescent: 'M8 2a6 6 0 0 1 0 12a3 6 0 0 0 0-12',
  half: 'M8 2a6 6 0 0 1 0 12z',
  gibbous: 'M8 2a6 6 0 0 1 0 12a2.5 6 0 0 1 0-12',
  full: 'M8 2a6 6 0 0 1 0 12a6 6 0 0 1 0-12',
}
</script>

<template>
  <header class="top wrap">
    <a class="wordmark" href="#top">{{ profile.name }}</a>
    <nav aria-label="Sections">
      <a href="#experience">Experience</a>
      <a href="#work">Work</a>
      <a href="#own">Own projects</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main id="top">
    <section class="intro wrap">
      <h1>I build the systems small businesses keep their books&nbsp;in.</h1>
      <p class="lede">
          {{ profile.role }} since May 2022, based in {{ profile.place }}. I build REST APIs with NestJS
          and front ends with React TypeScript, mostly point of sales, inventory and accounting systems for
          local businesses. I work AI-first: agents I built myself plan the tickets, write the code and review
          each other, and I read and approve every change before it merges.
      </p>
      <picture class="intro-art">
        <source srcset="/desk-night.png" media="(prefers-color-scheme: dark)" />
        <img src="/desk-day.png" width="1792" height="2044" alt="An owl on a stack of books beside an open ledger and a lamp, on a table draped in a cloth of stars with a crescent moon." />
      </picture>
      <dl class="facts">
          <div><dt>Writing code</dt><dd>since {{ profile.since }}</dd></div>
          <div><dt>Day to day</dt><dd>NestJS, React TypeScript</dd></div>
          <div><dt>Workflow</dt><dd>AI agents, human review</dd></div>
          <div><dt>GitHub</dt><dd><a :href="profile.github">LastNyx</a></dd></div>
      </dl>
    </section>

    <section id="experience" class="wrap" aria-labelledby="exp-h">
      <div class="section-head">
        <h2 id="exp-h">Experience</h2>
      </div>
      <ol class="exp">
        <li v-for="job in experience" :key="job.role + job.org">
          <p class="exp-dates">{{ job.from }} to {{ job.to }}</p>
          <div class="exp-main">
            <h3>{{ job.role }}</h3>
            <p class="exp-org">{{ job.org }}<span v-if="job.kind" class="muted nowrap">&nbsp;· {{ job.kind }}</span></p>
            <p class="exp-note">{{ job.note }}</p>
          </div>
        </li>
      </ol>
    </section>

    <section id="work" class="cloak" aria-labelledby="work-h">
      <div class="wrap">
      <div class="section-head">
        <h2 id="work-h">Projects at GDI</h2>
        <p>Built alone or as part of the team. Clients stay unnamed. Open a row for the details.</p>
      </div>

      <div class="ledger" role="list">
        <div class="ledger-cols" aria-hidden="true">
          <span>Project</span><span>Stack</span><span>Status</span>
        </div>
        <details v-for="job in clientWork" :key="job.title" class="entry" role="listitem">
          <summary>
            <span class="entry-main">
              <span class="entry-title">{{ job.title }}</span>
              <span class="entry-summary">{{ job.summary }}</span>
            </span>
            <span class="entry-stack"><template v-for="(tech, i) in job.stack" :key="tech"><span class="nowrap">{{ tech }}</span>{{ i < job.stack.length - 1 ? ', ' : '' }}</template></span>
            <span class="entry-status"><svg class="moon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" /><path :d="moon[job.phase]" /></svg>{{ job.status }}</span>
            <span class="toggle" aria-hidden="true"></span>
          </summary>
          <div class="entry-detail">
            <ul v-if="job.detail.length">
              <li v-for="line in job.detail" :key="line">{{ line }}</li>
            </ul>
            <p v-else class="muted">That's the whole story so far.</p>
          </div>
        </details>
      </div>
      </div>
    </section>

    <section id="own" class="wrap" aria-labelledby="own-h">
      <div class="section-head">
        <h2 id="own-h">Own projects</h2>
        <p>Things I built for myself. Some are public, some only run on my machine.</p>
      </div>
      <ul class="own">
        <li v-for="item in ownWork" :key="item.title">
          <h3>{{ item.title }}</h3>
          <p>{{ item.summary }}</p>
          <p class="own-meta">
            <span>{{ item.stack.join(' · ') }}</span>
            <a v-if="item.repo" :href="item.repo">Source on GitHub</a>
            <span v-else class="muted">Private</span>
          </p>
        </li>
      </ul>
    </section>

    <section id="tools" class="wrap tools" aria-labelledby="tools-h">
      <div>
        <h2 id="tools-h">Tools I reach for</h2>
        <dl class="stack">
          <div v-for="row in stack" :key="row.area">
            <dt>{{ row.area }}</dt>
            <dd>{{ row.items }}</dd>
          </div>
        </dl>
      </div>
    </section>
  </main>

  <footer id="contact" class="closing" aria-labelledby="contact-h">
    <div class="wrap">
      <h2 id="contact-h">Have a system that has outgrown its spreadsheet?</h2>

      <div class="closing-links">
        <nav v-for="group in footerLinks" :key="group.title" :aria-label="group.title">
          <h3>{{ group.title }}</h3>
          <ul>
            <li v-for="link in group.links" :key="link.href"><a :href="link.href">{{ link.label }}</a></li>
          </ul>
        </nav>
      </div>

      <div class="closing-bar">
        <p class="closing-name">
          {{ profile.name }}
          <span>© {{ new Date().getFullYear() }}</span>
        </p>
        <a class="cta" :href="profile.email ? `mailto:${profile.email}` : profile.linkedin">
          {{ profile.email ? 'Send me an email' : 'Message me on LinkedIn' }}
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9.5M8.5 4l4 4-4 4" /></svg>
        </a>
      </div>
    </div>

    <picture>
      <source srcset="/nyx-night.png" media="(prefers-color-scheme: dark)" />
      <img
        class="closing-art"
        src="/nyx-day.png"
        width="2688"
        height="1352"
        loading="lazy"
        decoding="async"
        alt="Nyx, goddess of night, drawn in a heavy robe, drawing a cloak of stars over a village where a few windows are still lit."
      />
    </picture>
  </footer>
</template>
