import type { FaqItem } from '@/features/marketing/types'

export const FAQS: FaqItem[] = [
  {
    question: 'Is Flokana secure? Do you store user data?',
    answer:
      'Yes — Flokana is built with security first. All data is encrypted in transit and at rest, and we only store the minimum data required to run your automations. You can request deletion of your data at any time.',
  },
  {
    question: 'What customer support options do you offer?',
    answer:
      'We offer email support on all plans, live chat on Pro plans, and dedicated account managers with SLAs for Enterprise customers.',
  },
  {
    question:
      'What platforms does Flokana support? Can it automate desktop apps or just web apps?',
    answer:
      'Flokana works across web, desktop, and mobile applications — including legacy systems without APIs. Our agents interact with interfaces the same way a person would.',
  },
  {
    question: 'Can uiAgent integrate with other tools?',
    answer:
      'Yes. uiAgent connects with hundreds of tools out of the box, and supports custom integrations via webhooks and our open API.',
  },
  {
    question: 'Is on-premise deployment available for Flokana?',
    answer:
      'On-premise and private cloud deployments are available on Enterprise plans, with one-click server deployment and full compliance support.',
  },
]
