import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { contactEmail } from '../config/site'

/** A mailto link to the studio with the subject line filled in, in the current language. */
export function useMailto() {
  const { t } = useI18n()

  return computed(
    () => `mailto:${contactEmail}?subject=${encodeURIComponent(t('contact.subject'))}`
  )
}
