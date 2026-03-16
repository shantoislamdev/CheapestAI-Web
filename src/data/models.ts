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
  marqueeName?: string;
};

type RawModelsData = {
  models: RawModel[];
};

const data = modelsData as RawModelsData;

const formatPrice = (value: number) => `$${value.toFixed(2)}`;

const calculateSavings = (
  officialInput: number,
  cheapestInput: number,
  officialOutput: number,
  cheapestOutput: number,
) => {
  if (officialInput <= 0 || officialOutput <= 0) {
    return '0%';
  }

  const inputSavings = (officialInput - cheapestInput) / officialInput;
  const outputSavings = (officialOutput - cheapestOutput) / officialOutput;
  const averageSavings = (inputSavings + outputSavings) / 2;
  return `${Math.round(averageSavings * 100)}%`;
};

export const models = data.models;

export const marqueeModels = models
  .filter((model) => model.marquee)
  .map((model) => ({
    ...model,
    name: model.marqueeName ?? model.name,
  }));

export const pricingModels = models
  .filter((model) => model.pricingTable && model.officialPricing && model.cheapestPricing)
  .map((model) => {
    const savingsPercent =
      ((model.officialPricing!.inputPer1M - model.cheapestPricing!.inputPer1M) /
        model.officialPricing!.inputPer1M +
        (model.officialPricing!.outputPer1M - model.cheapestPricing!.outputPer1M) /
        model.officialPricing!.outputPer1M) /
      2;

    return {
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
      savings: `${Math.round(savingsPercent * 100)}%`,
      savingsPercent,
    };
  })
  .sort((a, b) => b.savingsPercent - a.savingsPercent)
  .map(({ savingsPercent, ...model }) => model);

export const heroStripModels = models
  .filter((model) => model.heroExample && model.cheapestPricing && model.officialPricing)
  .map((model) => ({
    id: model.id,
    name: model.name === 'Perplexity Sonar Reasoning' ? 'Sonar Reasoning' : model.name,
    rate: `${formatPrice(model.cheapestPricing!.inputPer1M)} / ${formatPrice(model.cheapestPricing!.outputPer1M)}`,
    delta: `-${calculateSavings(
      model.officialPricing!.inputPer1M,
      model.cheapestPricing!.inputPer1M,
      model.officialPricing!.outputPer1M,
      model.cheapestPricing!.outputPer1M,
    )}`,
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
