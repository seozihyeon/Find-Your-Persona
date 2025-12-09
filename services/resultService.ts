import { ADJECTIVES_MAP, NOUNS_MAP, DIMENSION_LABELS, TRAIT_FEATURES } from '../constants';
import { Dimension, PersonalityType, MatchInfo } from '../types';

export const getPersonalityName = (indexA: number, indexB: number) => {
  return {
    adjective: ADJECTIVES_MAP[indexA] || "알 수 없는",
    noun: NOUNS_MAP[indexB] || "직장인"
  };
};

// Helper to get labels based on bits
export const getTraitLabels = (indexA: number, indexB: number): string[] => {
  const tags: string[] = [];
  
  // Group A (Order: System, Delegation, Energy, Speech)
  const bitA3 = (indexA >> 3) & 1; // System
  const bitA2 = (indexA >> 2) & 1; // Delegation
  const bitA1 = (indexA >> 1) & 1; // Energy
  const bitA0 = indexA & 1;        // Speech

  tags.push(DIMENSION_LABELS[Dimension.System][bitA3]);
  tags.push(DIMENSION_LABELS[Dimension.Delegation][bitA2]);
  tags.push(DIMENSION_LABELS[Dimension.Energy][bitA1]);
  tags.push(DIMENSION_LABELS[Dimension.Speech][bitA0]);

  // Group B (Order: Sensitivity, Relation, Expression, Motivation)
  const bitB3 = (indexB >> 3) & 1; // Sensitivity
  const bitB2 = (indexB >> 2) & 1; // Relation
  const bitB1 = (indexB >> 1) & 1; // Expression
  const bitB0 = indexB & 1;        // Motivation

  tags.push(DIMENSION_LABELS[Dimension.Sensitivity][bitB3]);
  tags.push(DIMENSION_LABELS[Dimension.Relation][bitB2]);
  tags.push(DIMENSION_LABELS[Dimension.Expression][bitB1]);
  tags.push(DIMENSION_LABELS[Dimension.Motivation][bitB0]);

  return tags;
};

export const getDescription = (
  adjective: string,
  noun: string,
  bits: {
    system: number, delegation: number, energy: number, speech: number,
    sensitivity: number, relation: number, expression: number, motivation: number
  }
) => {
  return `당신은 ${adjective} ${noun}입니다. 
  시스템에 대해서는 ${bits.system ? '개혁적인 성향' : '순응하는 성향'}을 보이며, 
  업무를 ${bits.delegation ? '직접 해결하려는' : '위임하고 가르치려는'} 스타일입니다. 
  인간관계에서는 ${bits.relation ? '정이 많고 따뜻하지만' : '공과 사를 명확히 구분하며'}, 
  내면적으로는 ${bits.sensitivity ? '스트레스를 덤덤하게 넘기는 편' : '상황에 민감하게 반응하는 섬세한 면'}이 있습니다.`;
};

export const calculateResult = (scores: Record<Dimension, number>): PersonalityType => {
  const getBit = (dim: Dimension) => scores[dim] > 0.5 ? 1 : 0;

  // Group A bits
  const bitA3 = getBit(Dimension.System);
  const bitA2 = getBit(Dimension.Delegation);
  const bitA1 = getBit(Dimension.Energy);
  const bitA0 = getBit(Dimension.Speech);
  const indexA = (bitA3 << 3) | (bitA2 << 2) | (bitA1 << 1) | bitA0;

  // Group B bits
  const bitB3 = getBit(Dimension.Sensitivity);
  const bitB2 = getBit(Dimension.Relation);
  const bitB1 = getBit(Dimension.Expression);
  const bitB0 = getBit(Dimension.Motivation);
  const indexB = (bitB3 << 3) | (bitB2 << 2) | (bitB1 << 1) | bitB0;

  const { adjective, noun } = getPersonalityName(indexA, indexB);
  const code = `${indexA}-${indexB}`;

  const description = getDescription(adjective, noun, {
    system: bitA3,
    delegation: bitA2,
    energy: bitA1,
    speech: bitA0,
    sensitivity: bitB3,
    relation: bitB2,
    expression: bitB1,
    motivation: bitB0
  });
  
  const advice = bitB0 
    ? "월급 외에도 회사 생활에서 작은 즐거움 하나를 찾아보는 건 어떨까요?" 
    : "너무 완벽을 추구하다 번아웃이 오지 않도록 주의하세요.";

  // Generate Strengths and Weaknesses
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  
  // Helper to push features based on bit
  const pushFeatures = (dim: Dimension, bit: number) => {
    strengths.push(TRAIT_FEATURES[dim][bit].strength);
    weaknesses.push(TRAIT_FEATURES[dim][bit].weakness);
  };

  pushFeatures(Dimension.System, bitA3);
  pushFeatures(Dimension.Delegation, bitA2);
  pushFeatures(Dimension.Energy, bitA1);
  pushFeatures(Dimension.Speech, bitA0);
  pushFeatures(Dimension.Sensitivity, bitB3);
  pushFeatures(Dimension.Relation, bitB2);
  pushFeatures(Dimension.Expression, bitB1);
  pushFeatures(Dimension.Motivation, bitB0);

  // --- Compatibility Logic ---
  const bestA = indexA ^ 15; 
  const bestB = indexB;
  const bestMatchName = getPersonalityName(bestA, bestB);
  const bestTags = getTraitLabels(bestA, bestB);
  
  const worstA = indexA;
  const worstB = indexB ^ 15;
  const worstMatchName = getPersonalityName(worstA, worstB);
  const worstTags = getTraitLabels(worstA, worstB);

  const bestMatch: MatchInfo = {
    code: `${bestA}-${bestB}`,
    adjective: bestMatchName.adjective,
    noun: bestMatchName.noun,
    reason: "업무 스타일은 정반대라 서로의 빈틈을 메워주지만, 일하는 동기와 가치관이 같아서 말이 잘 통합니다.",
    tags: bestTags
  };

  const worstMatch: MatchInfo = {
    code: `${worstA}-${worstB}`,
    adjective: worstMatchName.adjective,
    noun: worstMatchName.noun,
    reason: "업무 방식은 비슷해서 부딪히기 쉬운데, 속마음과 목표가 정반대라 서로 이해하기 힘듭니다.",
    tags: worstTags
  };

  return {
    code,
    adjective,
    noun,
    description,
    advice,
    scores,
    strengths,
    weaknesses,
    bestMatch,
    worstMatch
  };
};