import type { Profile } from './types'

export const profile: Profile = {
  name: 'Maxime Ferain',
  location: 'Montréal, QC',
  headline: 'Lorem ipsum dolor sit amet, consectetur adipiscing.',
  intro:
    'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  about: [
    'I trained in graphic design in Belgium, with a specialization in web design, and graduated with “Grande Distinction”.',
    'From 2011 to 2015 I ran a UK retailer’s two storefronts and marketplace channels in London as Web Manager. I then built web content and responsive emails for MD Financial Management in Montréal, and launched a Magento store from scratch as a webmaster in Liège.',
    'In 2018 I joined Bell Canada’s Digital Communications team, making the intranet for 60,000+ employees accessible and mobile-responsive, and redesigning the weekly company newsletter, which earned an Excellence & Innovation award.',
    'In 2022 I was selected for Bell U, Bell’s program to retrain employees as developers, scored in the 98th percentile on the IKM programmer assessment, and was hired by my host team as a Web Application Developer. There I led the Vue 2 to Vue 3 migration of the Operations Centre console used daily by about 600 network staff.',
    'Since September 2026 I’ve been a software developer at BRIQ Sports, building an AI-powered operations platform for sports organizations in React, TypeScript and Tailwind.',
  ],
  email: 'max.ferain@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/maximeferain' },
    { label: 'GitHub', href: 'https://github.com/mxmfrn' },
  ],
}
