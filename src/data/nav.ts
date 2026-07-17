export interface NavLink {
	label: string;
	href: string;
}

export const navLinks: NavLink[] = [
	{ label: 'Home', href: '/' },
	{ label: 'About', href: '/about' },
	{ label: 'Menu', href: '/menu' },
	{ label: 'Gallery', href: '/gallery' },
	{ label: 'Reservations', href: '/reservations' },
	{ label: 'FAQ', href: '/faq' },
	{ label: 'Contact', href: '/contact' }
];
