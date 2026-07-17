export interface MenuItem {
	name: string;
	description: string;
	price: string;
}

export interface MenuCategory {
	category: string;
	items: MenuItem[];
}

export const menu: MenuCategory[] = [
	{
		category: 'Starters',
		items: [
			{
				name: 'Grilled octopus',
				description: 'Fennel, blood orange, chili oil',
				price: '$18'
			},
			{
				name: 'Whipped feta',
				description: 'Roasted peppers, warm pita, honey',
				price: '$12'
			},
			{
				name: 'Marinated olives',
				description: 'Citrus, rosemary, sea salt',
				price: '$8'
			}
		]
	},
	{
		category: 'Mains',
		items: [
			{
				name: 'Branzino',
				description: 'Whole roasted, lemon, herb salsa verde',
				price: '$34'
			},
			{
				name: 'Lamb kofta',
				description: 'Yogurt, sumac onions, flatbread',
				price: '$28'
			},
			{
				name: 'Orzo with prawns',
				description: 'Tomato, feta, dill',
				price: '$26'
			}
		]
	},
	{
		category: 'Desserts',
		items: [
			{
				name: 'Baklava',
				description: 'Pistachio, honey, orange blossom',
				price: '$10'
			},
			{
				name: 'Olive oil cake',
				description: 'Citrus glaze, crème fraîche',
				price: '$9'
			}
		]
	},
	{
		category: 'Drinks',
		items: [
			{
				name: 'House white blend',
				description: 'Glass',
				price: '$12'
			},
			{
				name: 'House red blend',
				description: 'Glass',
				price: '$12'
			},
			{
				name: 'Sparkling lemonade',
				description: 'Fresh mint',
				price: '$6'
			}
		]
	}
];
