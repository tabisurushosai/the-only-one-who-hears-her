import { scenarioY1C1 } from './scenario_Y1_C1'
import { scenarioY1Full } from './scenario_Y1_FULL'

export const scenario = {
  year1: {
    chapter1: scenarioY1C1,
    full: scenarioY1Full,
  },
}

export function getScenario(year = 'year1', chapter = 'full') {
  return scenario[year]?.[chapter] ?? null
}
