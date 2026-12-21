<script setup>
import { onMounted } from 'vue'
import { profile, experience, clientWork, ownWork, stack } from './content.js'
import { playIntro, playScrollEntries } from './motion.js'

onMounted(() => {
  playIntro()
  playScrollEntries()
})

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
      <div class="intro-body">
        <p class="lede">
          {{ profile.role }} since May 2022, based in {{ profile.place }}. I build REST APIs with NestJS
          and front ends with React TypeScript, mostly point of sales, inventory and accounting systems for
          local businesses. I work AI-first: agents I built myself plan the tickets, write the code and review
          each other, and I read and approve every change before it merges.
        </p>
        <dl class="facts">
          <div><dt>Writing code</dt><dd>since {{ profile.since }}</dd></div>
          <div><dt>Day to day</dt><dd>NestJS, React TypeScript</dd></div>
          <div><dt>Workflow</dt><dd>AI agents, human review</dd></div>
          <div><dt>GitHub</dt><dd><a :href="profile.github">LastNyx</a></dd></div>
        </dl>
      </div>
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
            <p class="exp-org">{{ job.org }}<span v-if="job.kind" class="muted"> · {{ job.kind }}</span></p>
            <p class="exp-note">{{ job.note }}</p>
          </div>
        </li>
      </ol>
    </section>

    <section id="work" class="wrap" aria-labelledby="work-h">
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
            <span class="entry-status">{{ job.status }}</span>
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

    <section class="wrap tools" aria-labelledby="tools-h">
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

    <section id="contact" class="wrap contact" aria-labelledby="contact-h">
      <h2 id="contact-h">Have a system that has outgrown its spreadsheet?</h2>
      <ul class="links">
        <li v-if="profile.email">
          <a :href="`mailto:${profile.email}`">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z"/></svg>
            {{ profile.email }}
          </a>
        </li>
        <li>
          <a :href="profile.github">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
            GitHub
          </a>
        </li>
        <li>
          <a :href="profile.linkedin">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/></svg>
            LinkedIn
          </a>
        </li>
      </ul>
    </section>
  </main>

  <footer class="wrap">
    <div class="foot">
      <span>© {{ new Date().getFullYear() }} {{ profile.name }}</span>
      <a href="#top">Back to top</a>
    </div>
  </footer>
</template>
