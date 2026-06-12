import '@/styles/main.scss'

import { initSliders } from './js/modules/slider'
import { initPhoneMask } from './js/modules/phoneMask'
import { initAccordion } from '@/js/modules/accordion'
import { initMenu } from '@/js/modules/mobileMenu'
import { initDropdown } from '@/js/modules/dropdown'
import { initModals } from '@/js/modules/modals'
import { initScrollAnimations } from '@/js/modules/animation'

document.addEventListener('DOMContentLoaded', () => {
	// initMenu({
	// 	burgerSelector: '.header__burger',
	// 	menuSelector: '.header__nav',
	// 	activeClass: 'is-open',
	// 	lockClass: 'lock',
	// })
	// initDropdown({
	// 	itemSelector: '.header__lang',
	// 	triggerSelector: '.header__lang-current',
	// 	activeClass: 'is-open',
	// })
	// initScrollAnimations()
	// initSliders()
	// initModals()
	// initPhoneMask('.number-mask')
	// initAccordion({
	// 	rootSelector: '.faq',
	// 	itemSelector: '.faq__item',
	// 	triggerSelector: '.faq__item-head',
	// 	contentSelector: '.faq__item-body',
	// 	activeClass: 'is-open',
	// })
})
