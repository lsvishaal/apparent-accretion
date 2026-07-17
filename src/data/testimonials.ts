export interface Testimonial {
	quote: string;
	name: string;
	role: string;
}

export const testimonials: Testimonial[] = [
	{
		quote:
			'Every dish tastes like it was made for you specifically. The grilled octopus alone is worth the trip.',
		name: 'Priya Menon',
		role: 'Regular guest'
	},
	{
		quote:
			'Warm, unfussy, and consistently excellent. Our go-to for anniversaries and ordinary Tuesdays alike.',
		name: 'Daniel Ostrowski',
		role: 'Neighborhood local'
	},
	{
		quote: "The kind of place you bring people you actually like. Never a bad meal here.",
		name: 'Amara Nwosu',
		role: 'Food writer'
	}
];
