import modelsData from './models.json';

type RawModel = {
  id: string;
  name: string;
  provider: string;
  marquee?: boolean;
  heroExample?: boolean;
  pricingTable?: boolean;
  freeTier?: {
    category: string;
  };
  officialPricing?: {
    inputPer1M: number;
    outputPer1M: number;
  };
  cheapestPricing?: {
    inputPer1M: number;
    outputPer1M: number;
  };
};

type RawModelsData = {
  stats: {
    activeModels: string;
    avgSavings: string;
    sdkChange: string;
  };
  models: RawModel[];
};

const data = modelsData as RawModelsData;

const formatPrice = (value: number) => `$${value.toFixed(2)}`;

const calculateSavings = (official: number, cheapest: number) => {
  if (official <= 0) {
    return '0%';
  }

  return `${Math.round(((official - cheapest) / official) * 100)}%`;
};

export const siteStats = data.stats;
export const models = data.models;

export const marqueeModels = models.filter((model) => model.marquee);

export const pricingModels = models
  .filter((model) => model.pricingTable && model.officialPricing && model.cheapestPricing)
  .map((model) => ({
    id: model.id,
    name: model.name,
    official: {
      in: formatPrice(model.officialPricing!.inputPer1M),
      out: formatPrice(model.officialPricing!.outputPer1M),
    },
    ours: {
      in: formatPrice(model.cheapestPricing!.inputPer1M),
      out: formatPrice(model.cheapestPricing!.outputPer1M),
    },
    savings: calculateSavings(model.officialPricing!.inputPer1M, model.cheapestPricing!.inputPer1M),
  }));

export const heroStripModels = models
  .filter((model) => model.heroExample && model.cheapestPricing && model.officialPricing)
  .map((model) => ({
    id: model.id,
    name: model.name === 'Perplexity Sonar Reasoning' ? 'Sonar Reasoning' : model.name,
    rate: `${formatPrice(model.cheapestPricing!.inputPer1M)} / ${formatPrice(model.cheapestPricing!.outputPer1M)}`,
    delta: `-${calculateSavings(model.officialPricing!.inputPer1M, model.cheapestPricing!.inputPer1M)}`,
  }));

export const freeModels = models
  .filter((model) => model.freeTier)
  .map((model) => ({
    id: model.id,
    name: model.name,
    type: model.freeTier!.category,
  }));

export const docsModelResponse = models.slice(0, 3).map((model) => ({
  id: model.id,
  object: 'model',
  created: 1686935002,
  owned_by: model.provider,
}));
