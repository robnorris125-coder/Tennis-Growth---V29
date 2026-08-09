export const CANONICAL_IMPORT_SECTIONS = [
  'organisation','sites','facilities','courts','programmes','programmeStages','coaches','memberships','playersAggregated',
  'revenue','costs','capacity','attendance','leads','conversions','retention','pathways','schools','events','governance','decisions','actions'
];

export function createCanonicalImport({sourceType='manual',sourceName='TennisGrowth',organisationId='local-org',sections={}}={}){
  const clean={};
  for(const key of CANONICAL_IMPORT_SECTIONS) if(key in sections) clean[key]=sections[key];
  return {importId:`tg-import-${Date.now()}`,sourceType,sourceName,organisationId,importedAt:new Date().toISOString(),sections:clean};
}
