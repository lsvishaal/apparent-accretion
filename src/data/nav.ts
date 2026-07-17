export interface NavLink {
	label: string;
	href: string;
}

export const navLinks: NavLink[] = [
	{ label: 'Home', href: '/' },
	{ label: 'About', href: '/about' },
	{ label: 'Menu', href: '/menu' },
	{ label: 'Reservations', href: '/reservations' },
	{ label: 'Contact', href: '/contact' }
];
