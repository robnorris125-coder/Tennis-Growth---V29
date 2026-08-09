/**
 * Server-only provider adapter for a future live model.
 * No API key is included or expected client-side.
 * Deterministic calculations must be produced before this adapter is called.
 */
import {validateIntelligenceOutput} from '../intelligence/intelligence-service.js';
export async function analyseWithProvider({structuredBusinessData,deterministicResults,approvedKnowledge,provider}){
  if(!provider) throw new Error('No live intelligence provider configured');
  const payload={structuredBusinessData,deterministicResults,approvedKnowledge};
  const result=await provider.generateStructuredIntelligence(payload);
  if(!validateIntelligenceOutput(result)) throw new Error('Live provider returned invalid TennisGrowth intelligence output');
  return {...result,meta:{...(result.meta||{}),mode:'live-provider',factsAreSourceOfTruth:true}};
}
export function providerStatus(provider){return {connected:!!provider,mode:provider?'live-provider':'mock-rule-based',keyExposure:'server-only required'};}
