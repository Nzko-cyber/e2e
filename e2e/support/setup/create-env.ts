import fs from 'fs/promises';
import path from 'path';
import { generateRandomString } from '../../utils/index';
import { createNamespace, createProject, createFolderStructure, uploadFilesToDatasets } from './pe-setup';
import { createSemanticModel } from './smd-setup';
import { createOntologyGroup, getPropertyIdByName , createLinkType, createObjectType, getProductIdField,getObjectTypeNamesById} from './ontology-setup';
import { createDashboard, createAnalysis, createDashboardControl,createDashboardTab,getSemanticModel } from './instabi-setup';
async function setupEnv() {
  const envNameSeed = generateRandomString(2);

  const projectId = await createProject();
  if (!projectId) throw new Error('Failed to create project');

  const folderStructure = await createFolderStructure(projectId);
  if (!folderStructure) throw new Error('Failed to create folder');
 

  const datasetIds = await uploadFilesToDatasets(projectId, folderStructure.datasetsFolderId);
  if (datasetIds.length === 0) throw new Error('Failed to upload datasets');

  const ontologyGroupId = await createOntologyGroup(projectId, envNameSeed);
  if (!ontologyGroupId) throw new Error('Failed to create ontology group');
    const ontologyGroupId2 = await createOntologyGroup(projectId, envNameSeed);
  if (!ontologyGroupId) throw new Error('Failed to create ontology group');

  const objectTypeResult = await createObjectType(projectId, ontologyGroupId, datasetIds, envNameSeed);
  const primaryKey = await getProductIdField(objectTypeResult);
  const objectTypeName = await getObjectTypeNamesById(objectTypeResult);
  const linkTypeResult = await createLinkType(projectId, ontologyGroupId, datasetIds, objectTypeResult, primaryKey, envNameSeed);
  const semanticModelId = await createSemanticModel(projectId, objectTypeResult,folderStructure.semanticModelsFolderId);
  
  const analysisId = await createAnalysis(projectId, folderStructure.analysisFolderId);
  if (!analysisId) throw new Error('Failed to create analysis');
  const dashboardId = await createDashboard(projectId, analysisId);
  if (!dashboardId) throw new Error('Failed to create dashboard');
  // await getSemanticModel(projectId,objectTypeName,semanticModelId)
  const dashboardTabId = await createDashboardTab(projectId,dashboardId,analysisId );
  if (!dashboardTabId) throw new Error('Failed to create dashboard tab');
  const dashboardControlId = await createDashboardControl(dashboardId, dashboardTabId, projectId);
  if (!dashboardControlId) throw new Error('Failed to create dashboard control');

const getPropertyIdByName2 = await getPropertyIdByName(objectTypeResult[1], 'srp')
  .then(id => {
    if (id) {
      console.log(`Property ID: ${id}`);
    } else {
      console.log('Property not found');
    }
    return id;
  })
  .catch(err => {
    console.error('Error:', err);
    return null;
  });




  return {
    projectId,
    folderStructure,
    datasetIds,
    ontologyGroupId,
    objectTypeResult,
    primaryKey,
    linkTypeResult,
    semanticModelId,
    ontologyGroupId2,
    objectTypeName,
    getPropertyIdByName2,
    analysisId,
    dashboardId,
    dashboardTabId,
    dashboardControlId
  };
}

(async () => {
  
  const mainEnv = await setupEnv();
  const apiEnv = await setupEnv();

  const ENV_PATH = path.resolve(__dirname, '../datas/env-cache.json');
  await fs.writeFile(
    ENV_PATH,
    JSON.stringify({ mainEnv, apiEnv }, null, 2)
  );

  console.log(` Saved environment variables to ${ENV_PATH}`);
})();
