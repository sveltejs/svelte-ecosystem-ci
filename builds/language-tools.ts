import { runInRepo } from '../utils.ts'
import type { RunOptions } from '../types.d.ts'

export async function build(options: RunOptions) {
	return runInRepo({
		...options,
		repo: 'sveltejs/language-tools',
		branch: 'master',
		commit: 'ea07dd6d65c6e5b3943a79b907162e92e5a091f4',
		beforeBuild: 'bootstrap',
		build: ['build', 'pnpm --dir packages/svelte-check build'],
	})
}

export const packages = {
	'@sveltejs/load-config': 'packages/load-config',
	'svelte-check': 'packages/svelte-check',
}
