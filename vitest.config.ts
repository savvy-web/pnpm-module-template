import { AgentPlugin } from "@vitest-agent/plugin";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
	plugins: [
		AgentPlugin({
			console: {
				human: "stream",
				agent: "agent",
			},
			coverageTargets: { lines: 70, functions: 70, statements: 70, branches: 65 },
		}),
	],
	test: {
		projects: [
			{
				extends: true,
				test: {
					name: "@savvy-web/pnpm-module-template",
					environment: "node",
					include: ["__test__/**/*.{test,spec}.{ts,tsx,js,jsx}"],
					exclude: [...configDefaults.exclude, "__test__/{fixtures,snapshots,utils}/**"],
				},
			},
		],
		tags: [...AgentPlugin.TAGS],
		pool: "forks",
		globalSetup: ["vitest.setup.ts"],
		coverage: {
			provider: "v8",
			thresholds: { lines: 50, functions: 50, statements: 50, branches: 50 },
			exclude: [],
		},
	},
});
