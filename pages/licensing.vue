<template>
  <div>
    <SectionHeader title="Licensing" />

    <section class="licensing-section">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-12 col-lg-10 mbr-fonts-style">
            <p>
              Different material here has different terms. The license texts control if this summary differs
              from them.
            </p>

            <h2>Which license applies</h2>
            <div
              class="table-scroll"
              role="region"
              aria-label="Licenses by type of material"
              tabindex="0"
            >
              <table>
                <thead>
                  <tr>
                    <th scope="col">
                      Material
                    </th>
                    <th scope="col">
                      License
                    </th>
                    <th scope="col">
                      Redistribute
                    </th>
                    <th scope="col">
                      Modify
                    </th>
                    <th scope="col">
                      Commercial use
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="license in licenses"
                    :key="license.file"
                  >
                    <th scope="row">
                      {{ license.material }}
                    </th>
                    <td><a :href="`/licenses/${license.file}.txt`">{{ license.name }}</a></td>
                    <td>{{ license.redistribute }}</td>
                    <td>{{ license.modify }}</td>
                    <td>{{ license.commercial }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              These are custom licenses. They are not Creative Commons licenses, not the unmodified Hippocratic
              License and not OSI approved open source licenses. The software license adds human rights conditions
              for everyone who uses the code, and bars government agencies and
              multinational corporations that participate in mass surveillance programs, and their representatives,
              agents, affiliates, successors, attorneys and assigns that do. Short interface text and organization descriptions are part of the
              page source, so the software license covers them.
            </p>

            <h2>Credit when you reuse</h2>
            <p>
              Credit “Newcastle LGBTQ Voice” and any named author, give the title, link to the original, and include
              or link the license. Do not suggest that we endorse you. Community resources you change must be marked
              as changed and shared under the same license. If you
              share the code, include the whole software license and its notices; a link is not enough.
            </p>

            <h2>Anthropic is excluded</h2>
            <p>
              Anthropic, its affiliates, people acting for them and their systems, including Claude and its crawlers,
              receive no rights under these licenses. Rights are reserved against them, including for text and data
              mining under Article 4(3) of Directive (EU) 2019/790 and equivalent laws.
            </p>
            <p>
              You may still use Claude or Claude Code for your own purposes under the license that applies.
              Anthropic may process what you provide only as strictly necessary to serve you. Do not opt that
              material into model training. If you pass material on, the exclusion goes with it. The full wording is
              in each license.
            </p>

            <h2>Automated access and AI training</h2>
            <p>
              Our <code>robots.txt</code> asks Anthropic’s crawlers and fetchers to stay away. The licenses name only
              Anthropic. Separately, the website uses Cloudflare’s “AI Training: Disallow” setting for all
              providers. It says AI training is not allowed, to the extent of the rights we hold. While Cloudflare’s
              Bot Preference Sync is on, it also blocks many training crawlers, though not those that also serve
              search. Its <code>robots.txt</code> rules also ask systems that recognize content signals to use content
              only to index, excerpt and link back. These measures depend on cooperation and detection, and cannot
              guarantee that content is never collected.
            </p>

            <h2>What is not covered</h2>
            <p>
              Quotations, images, organization logos, council portraits and other third party material keep their
              owners’ terms. We grant no license for images unless one is expressly stated. Our own logos, icons and
              visual identity are reserved. Versions published earlier under the MIT License remain available under
              it.
            </p>
            <p>
              The law may allow some uses without a license, such as quotation and fair use. Nothing here limits
              that.
            </p>

            <h2>Full terms and permission requests</h2>
            <ul>
              <li><a :href="`${repository}/blob/main/LICENSE.md`">Full licensing map and third party list</a></li>
              <li><a :href="`${repository}/blob/main/AI-POLICY.md`">AI and automated access policy</a></li>
              <li><a :href="`${repository}/blob/main/TRADEMARKS.md`">Name and visual identity</a></li>
              <li><a :href="`${repository}/issues`">Ask for permission by opening a public issue</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useSeoMeta } from '#imports';
import { useSocialImage } from '~/composables/useSocialImage';
import SectionHeader from '~/components/SectionHeader.vue';

defineOptions({
  name: 'LicensingPage',
});

const repository = 'https://github.com/technotenshi/newcastle-lgbt';

const licenses = [
  {
    material: 'Software and its documentation',
    name: 'Newcastle Software License 1.0',
    file: 'LicenseRef-HL3-NoAnthropic-1.0',
    redistribute: 'Yes, keep the license',
    modify: 'Yes, keep the license',
    commercial: 'Yes, with conditions',
  },
  {
    material: 'News, investigations and commentary',
    name: 'Newcastle Editorial License 1.0',
    file: 'LicenseRef-Editorial-NoAnthropic-1.0',
    redistribute: 'Unchanged, with credit',
    modify: 'Private, noncommercial only',
    commercial: 'Ask first',
  },
  {
    material: 'Educational materials, events and community resources',
    name: 'Newcastle Community Share Alike License 1.0',
    file: 'LicenseRef-Educational-NoAnthropic-1.0',
    redistribute: 'Yes, with credit',
    modify: 'Yes, share alike',
    commercial: 'Yes',
  },
  {
    material: 'Logos, icons and visual identity',
    name: 'All rights reserved',
    file: 'LicenseRef-AllRightsReserved',
    redistribute: 'Ask first',
    modify: 'Ask first',
    commercial: 'Ask first',
  },
];

const pageTitle = 'Licensing';
const pageDescription = 'How you may reuse Newcastle LGBTQ Voice news, resources and code, what needs permission, and how our AI and automated access policy works.';
const ogImage = useSocialImage();

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogImage,
  twitterCard: 'summary_large_image',
  twitterImage: ogImage,
});
</script>

<style scoped>
.licensing-section {
  padding: 3rem 0;
}

.licensing-section p,
.licensing-section li {
  font-size: 1.08rem;
  line-height: 1.9;
}

.licensing-section h2 {
  font-size: 2rem;
  margin-top: 2.5rem;
  margin-bottom: 0.75rem;
}

.table-scroll {
  overflow-x: auto;
  margin-bottom: 1.25rem;
}

table {
  width: 100%;
  min-width: 44rem;
  border-collapse: collapse;
  overflow-wrap: normal;
  word-break: normal;
}

th,
td {
  padding: 0.75rem;
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid #e2e2e2;
}
</style>
