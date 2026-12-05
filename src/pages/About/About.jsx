import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Title from '../../components/ui/Title';
import { PATHS } from '../../constants/routes';

function About() {
  const { t } = useTranslation('about');
  return (
    <section>
      <div className="mx-30 mt-16">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="flex-2 items-center">
            <Breadcrumbs
              items={[
                { label: t('breadcrumb.home'), to: PATHS.HOME },
                { label: t('breadcrumb.about') },
              ]}
            />
            <Title
              title="A laptop store built by
six engineers."
              style="text-[64px]"
            />
            <p className="text-[18px] text-text-body whitespace-wrap max-w-172">
              WorkTech is our graduation project for the Digital Egypt Pioneers Initiative. We built
              it to fix what bothered us when we bought our own laptops: vague specs, installment
              costs you only see at checkout, and no fair way to compare.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 justify-items-center border-t border-ink-border flex-1 mt-10 lg:mt-55">
            <div className="flex gap-1">
              <div>
                <p className="text-text-muted text-mono-xs py-3">TRACK</p>
                <p className="text-ink text-body font-semibold">React Front-End</p>
              </div>
              <span className="h-15 w-px shrink-0 bg-line-soft ml-3"></span>
            </div>
            <div className="flex gap-1">
              <div>
                <p className="text-text-muted text-mono-xs py-3">TEAM</p>
                <p className="text-ink text-body font-semibold">6 members</p>
              </div>
              <span className="h-15 w-px shrink-0 bg-line-soft ml-3"></span>
            </div>
            <div>
              <p className="text-text-muted text-mono-xs py-3">DEMO</p>
              <p className="text-ink text-body font-semibold">Dec 2026</p>
            </div>
          </div>
        </div>
        <div className="mb-16.25">
          <Title
            title="What we hold ourselves to"
            style="text-[20px] md:text-[30px] mb-4 mt-[84px]"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 justify-items-center border-t border-ink-border flex-1 ">
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 ">
              <div>
                <p className="text-blue text-[12px] pt-7 mb-3">SPECS FIRST</p>
                <p className="text-ink text-price font-semibold">Numbers before adjectives</p>
                <p className="text-text-muted text-body py-3">
                  Every listing names the exact processor, GPU wattage, panel and ports. If we
                  cannot confirm a spec, we leave it out instead of guessing.
                </p>
              </div>
              <span className="w-50 h-px md:h-50 md:w-px shrink-0 bg-line-soft ml-4"></span>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 ">
              <div>
                <p className="text-blue text-[12px] pt-7 mb-3">PLANNABLE PRICES</p>
                <p className="text-ink text-price font-semibold">
                  The monthly figure, on every card
                </p>
                <p className="text-text-muted text-body py-3">
                  Most people here buy laptops in installments. So the monthly amount sits under the
                  price everywhere, not three steps into checkout.
                </p>
              </div>
              <span className="w-50 h-px md:h-50 md:w-px shrink-0 bg-line-soft ml-4"></span>
            </div>
            <div>
              <p className="text-blue text-[12px] pt-9 mb-3">NEUTRAL TOOLS</p>
              <p className="text-ink text-price font-semibold ">
                Comparisons that do not take sides
              </p>

              <p className="text-text-muted text-body py-3">
                The Finder and Compare rank laptops by your answers and their specs only. No brand
                pays to move up.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-18 justify-between items-center">
          <div className="flex-1">
            <Title title="How it is built" style="text-[30px] mb-[14px]" />
            <div className="border-t border-ink-border">
              <p className="text-body text-text-body py-8">
                A React single-page app. Redux holds the cart, wishlist and comparison so they
                survive page changes. Product data comes from a REST API we wrote for the project,
                so filters can work on real spec fields instead of free text.
              </p>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-center gap-5 border-t border-t-on-ink-muted border-b border-line-soft p-3">
              <p>UI</p>
              <p>React · React Router · CSS modules</p>
            </div>
            <div className="flex justify-between items-center gap-5 border-t border-b border-line-soft p-3">
              <p>STATE</p>
              <p>Redux Toolkit · persisted to localStorage</p>
            </div>
            <div className="flex justify-between items-center gap-5 border-t border-b border-line-soft p-3">
              <p>DATA</p>
              <p>Node.js REST API · JSON catalog</p>
            </div>
            <div className="flex justify-between items-center gap-5 border-t border-b border-line-soft p-3">
              <p>QUALITY</p>
              <p>Form validation · end-to-end flow tests</p>
            </div>
            <div className="flex justify-between items-center gap-5 border-t border-b border-line-soft p-3">
              <p>HOSTING</p>
              <p>Vercel · GitHub repository</p>
            </div>
          </div>
        </div>
        <div className="mt-21">
          <div className="flex justify-between">
            <Title title="The Team" style="text-[30px] mb-4" />
            <p className="text-text-muted text-[12px]">DEPI · REACT FRONT-END TRACK</p>
          </div>
          <div className="border-t border-ink-border grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 py-5 mt-2">
            <div className="border border-line-soft rounded-lg flex items-center gap-3 p-3">
              <div className="size-14 rounded-full text-surface flex items-center justify-center bg-ink">
                01
              </div>
              <div>
                <p className="text-ink text-body font-bold py-1"> Salem Mohamed</p>
                <p className="text-[13px] text-text-muted">
                  Team lead · state management and GitHub
                </p>
              </div>
            </div>
            <div className="border border-line-soft rounded-lg flex items-center gap-3 p-3">
              <div className="size-14 rounded-full text-surface flex items-center justify-center bg-navy">
                02
              </div>
              <div>
                <p className="text-ink text-body font-bold py-1"></p>
                <p className="text-[13px] text-text-muted">UI/UX design · design system</p>
              </div>
            </div>
            <div className="border border-line-soft rounded-lg flex items-center gap-3 p-3">
              <div className="size-14 rounded-full text-surface flex items-center justify-center bg-blue-hover">
                03
              </div>
              <div>
                <p className="text-ink text-body font-bold py-1"></p>
                <p className="text-[13px] text-text-muted">Catalog, filters and product page</p>
              </div>
            </div>
            <div className="border border-line-soft rounded-lg flex items-center gap-3 p-3">
              <div className="size-14 rounded-full text-surface flex items-center justify-center bg-value">
                04
              </div>
              <div>
                <p className="text-ink text-body font-bold py-1"></p>
                <p className="text-[13px] text-text-muted">Cart, checkout and validation</p>
              </div>
            </div>
            <div className="border border-line-soft rounded-lg flex items-center gap-3 p-3">
              <div className="size-14 rounded-full text-surface flex items-center justify-center bg-success">
                05
              </div>
              <div>
                <p className="text-ink text-body font-bold py-1"></p>
                <p className="text-[13px] text-text-muted">API, data model and Finder logic</p>
              </div>
            </div>
            <div className="border border-line-soft rounded-lg flex items-center gap-3 p-3">
              <div className="size-14 rounded-full text-surface flex items-center justify-center bg-text-muted">
                06
              </div>
              <div>
                <p className="text-ink text-body font-bold py-1"></p>
                <p className="text-[13px] text-text-muted">Testing, documentation and deployment</p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div>
            <Title title="Project milestones" style="text-[30px] mt-[84px]" />
            <div className="w-full h-px bg-ink-border my-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 pt-5">
            <div className="border-t-4 border-ink ">
              <div>
                <p className="text-gold-ink text-[12px] py-5">16 OCT · DONE</p>
                <p className="text-ink text-body py-1">Planning & requirements</p>
                <p className="text-text-muted text-[13px]">Proposal, sitemap, user stories</p>
              </div>
            </div>
            <div className="border-t-4 border-blue ">
              <div>
                <p className="text-blue text-[12px] py-5">6 NOV · DONE</p>
                <p className="text-ink text-body py-1">Analysis & design</p>
                <p className="text-text-muted text-[13px]">UI design, diagrams, data model</p>
              </div>
            </div>
            <div className="border-t-4 border-navy ">
              <div>
                <p className="text-navy text-[12px] py-5">30 NOV . DONE</p>
                <p className="text-ink text-body py-1">Implementation</p>
                <p className="text-text-muted text-[13px]">React app, API, deployment</p>
              </div>
            </div>
            <div className="border-t-4 border-success ">
              <div>
                <p className="text-success text-[12px] py-5">4 DEC . DONE</p>
                <p className="text-ink text-body py-1">Testing & presentation</p>
                <p className="text-text-muted text-[13px]">Test plan, report, final demo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-auto py-3 mx-10 rounded-lg bg-ink-hover mt-22 flex flex-col md:flex-row justify-between items-center gap-5">
        <div>
          <h5 className="text-surface text-h2 mx-5">See the store the way a customer would.</h5>
        </div>
        <div className="flex flex-col lg:flex-row gap-5 ">
          <Link
            to={PATHS.FINDER}
            className="bg-gold-hover hover:brightness-105 transition duration-170 p-4 text-ink rounded-lg font-bold text-center md:mr-3 whitespace-nowrap"
          >
            Try The Finder
          </Link>
          <Link
            to={PATHS.PRODUCTS}
            className="border border-line-strong hover:brightness-180 transition duration-170 p-4 text-surface rounded-lg font-bold md:mr-3 text-center whitespace-nowrap"
          >
            Browse Laptops
          </Link>
        </div>
      </div>
    </section>
  );
}
export default About;
