export interface FaqItem {
	question: string;
	answer: string;
}

export const faqItems: FaqItem[] = [
	{
		question: 'Do you take walk-ins?',
		answer: 'Yes, though tables fill quickly on weekends. Reserving ahead is the safer bet.'
	},
	{
		question: 'Is there parking nearby?',
		answer: 'Street parking is available on Harbor Lane, with a public lot two blocks north.'
	},
	{
		question: 'Can you accommodate dietary restrictions?',
		answer: 'Most dishes can be adapted for vegetarian, vegan, and gluten-free diets — just let us know.'
	},
	{
		question: 'Do you host private events?',
		answer: 'We do. Reach out through the contact form below and we will follow up with details.'
	}
];
