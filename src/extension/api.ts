import type { components } from "codewalk-api";

export type Health = components["schemas"]["Health"];

export function isHealthy(health: Health): boolean {
	return health.status === "ok";
}
