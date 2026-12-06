import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';

import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import Tabs from '../../components/ui/Tabs';
import Title from '../../components/ui/Title';
import { PATHS } from '../../constants/routes';
import { policyValues } from '../../utils/policyValues';

// Each tab and its sections, in page order. The tab is in the URL (?tab=returns) so links can open it.
const SECTIONS = {
  shipping: ['zones', 'receiving', 'missed'],
  returns: ['window', 'defective', 'refunds'],
  warranty: ['coverage', 'exclusions', 'claim'],
};
const TABS = Object.keys(SECTIONS);
const ZONES = ['cairo', 'alex', 'canal', 'sinai'];
const COLUMNS = ['zone', 'standard', 'fee', 'express'];

const PROSE = 'm-0 mt-2.5 text-body leading-[1.75] text-text-body';
const LIST_ITEM = 'text-body leading-[1.75] text-text-body';
const CELL = 'border-b border-line py-3 pe-3 text-start align-top';

/** Policies (Figma 16): shipping, returns and warranty tabs, "On this page" beside the text. */
function Policies() {
  const { t, i18n } = useTranslation('policies');
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = TABS.includes(searchParams.get('tab')) ? searchParams.get('tab') : TABS[0];
  const values = policyValues(i18n.language);
  const has = (key) => i18n.exists(key, { ns: 'policies' });

  const zonesTable = (
    <div className="my-3 overflow-x-auto">
      <table className="w-full min-w-130 border-collapse text-ui">
        <thead>
          <tr>
            {COLUMNS.map((column) => (
              <th
                key={column}
                scope="col"
                className="border-b border-ink py-2.5 pe-3 text-start font-mono text-mono-xs font-medium text-text-muted uppercase"
              >
                {t(`shipping.zones.table.headers.${column}`, values)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ZONES.map((zone) => (
            <tr key={zone}>
              <th scope="row" className={`${CELL} font-semibold`}>
                {t(`shipping.zones.table.rows.${zone}.zone`)}
              </th>
              <td className={CELL}>{t(`shipping.zones.table.rows.${zone}.standard`)}</td>
              <td className={`${CELL} font-mono`}>
                {t(`shipping.zones.table.rows.${zone}.fee`, values)}
              </td>
              <td className={CELL}>{t(`shipping.zones.table.rows.${zone}.express`, values)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <Container className="pt-10">
      <Breadcrumbs
        items={[
          { label: t('breadcrumb.home'), to: PATHS.HOME },
          { label: t('breadcrumb.policies') },
        ]}
      />
      <Title
        as="h1"
        title={t('title')}
        style="mt-2 text-h2 leading-title-help tracking-title-help xl:text-title-help"
      />
      <p className="m-0 mt-2.5 font-mono text-caption text-text-muted uppercase">{t('meta')}</p>

      <Tabs
        variant="underline"
        tabStyle="mt-7"
        label={t('tabsLabel')}
        items={TABS.map((id) => ({ id, label: t(`tabs.${id}`) }))}
        value={tab}
        onChange={(next) =>
          setSearchParams(next === TABS[0] ? {} : { tab: next }, { replace: true })
        }
      >
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-12 pt-2 xl:grid-cols-[220px_minmax(0,760px)]">
          <nav className="sticky top-5 hidden pt-8 xl:block" aria-labelledby="policies-toc">
            <p
              id="policies-toc"
              className="m-0 mb-2.5 font-mono text-mono-xs text-text-muted uppercase"
            >
              {t('onThisPage')}
            </p>
            <ol className="m-0 list-none border-s border-line p-0">
              {SECTIONS[tab].map((key) => (
                <li key={key}>
                  <a
                    href={`#policy-${key}`}
                    className="block py-2 ps-3.5 text-ui text-ink hover:text-blue-hover"
                  >
                    {t(`${tab}.toc.${key}`)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="min-w-0">
            {SECTIONS[tab].map((key) => {
              const base = `${tab}.${key}`;
              return (
                <section key={key} id={`policy-${key}`} className="scroll-mt-5">
                  <h2 className="mt-10 mb-2.5 text-h2-sm leading-h2-sm font-semibold tracking-h2-sm">
                    {t(`${base}.title`)}
                  </h2>
                  {has(`${base}.description`) && (
                    <p className={PROSE}>{t(`${base}.description`, values)}</p>
                  )}
                  {key === 'zones' && zonesTable}
                  {has(`${base}.items`) && (
                    <ul className="my-2 list-disc ps-5">
                      {Object.entries(t(`${base}.items`, { returnObjects: true })).map(
                        ([id, item]) => (
                          <li key={id} className={LIST_ITEM}>
                            {item}
                          </li>
                        ),
                      )}
                    </ul>
                  )}
                  {has(`${base}.note`) && <p className={PROSE}>{t(`${base}.note`, values)}</p>}
                </section>
              );
            })}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-ink p-5">
              <p className="m-0">
                <b className="font-semibold">{t('ctaBanner.title')}</b>
                <br />
                <span className="text-ui text-text-muted">{t('ctaBanner.description')}</span>
              </p>
              <div className="flex gap-2">
                <Button to={PATHS.FAQ} variant="outline">
                  {t('ctaBanner.buttons.faq')}
                </Button>
                <Button to={PATHS.CONTACT}>{t('ctaBanner.buttons.contact')}</Button>
              </div>
            </div>
          </article>
        </div>
      </Tabs>
    </Container>
  );
}

export default Policies;
