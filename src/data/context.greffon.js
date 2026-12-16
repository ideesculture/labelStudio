// Plugin build: replaces data/context.js, whose demo records must not be shipped
import { t } from '../lib/i18n.js'

export const CONTEXTS = {
  set: { kind: 'set', kindLabel: t('Set'), title: '', back: t('Back to the set'), records: [] },
  search: { kind: 'search', kindLabel: t('Search'), title: '', back: t('Back to the results'), records: [] },
}
