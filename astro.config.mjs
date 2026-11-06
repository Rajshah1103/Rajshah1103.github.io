// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://rajshah1103.github.io',
	integrations: [
		starlight({
			title: 'Raj Shah',
			description: 'Software and guides I publish.',
			favicon: '/favicon.svg',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Rajshah1103' }],
			sidebar: [
				{ label: 'Software', items: ['notch-buddy', 'seatbelt', 'pullmate', 'email-engine', 'podyard', 'roleradar', 'pdf-editor'] },
				{ label: 'Guides', items: ['guides/extend-notch-buddy'] },
				{ label: 'Setup', items: ['setup/tools', 'setup/apps', 'setup/workflow'] },
			],
		}),
	],
});
