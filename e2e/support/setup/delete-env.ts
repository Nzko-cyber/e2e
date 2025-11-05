import {
  deleteProject,
  deleteAnalysis,
  deleteObjectType,
  deleteLinkType,
  deleteGroupId
} from './delete-functions';
import {getObjectTypes,getOntologyGroupIds} from '../../support/setup/ontology-setup'
import envCache from '../datas/env-cache.json';
import {deleteAllMatchingProjects} from '../../utils/index'

type EnvKey = 'mainEnv' | 'apiEnv';

async function deleteEverything(envKey: EnvKey) {
  const env = envCache[envKey];
  const projectId = env.projectId;

  console.log(`\n Starting cleanup for: ${envKey} [${projectId}]`);

  async function deletePwTestGroups() {
    const ontologyGroupIds = await getOntologyGroupIds('pw_test');
    console.log(` Found ${ontologyGroupIds.length} ontology groups starting with 'pw_test'`);
    for (const groupId of ontologyGroupIds) {
      await deleteGroupId( groupId);
    }
  }
  (async () => {
  await deleteAllMatchingProjects("project_for_testing");
})();

  const prefixes = ['product ', 'transactions ', 'cleaned_superstore ','pw_test_api_object_type '];

  function matchesPattern(name: string): boolean {
    return prefixes.some(prefix => name.startsWith(prefix) && name.length === prefix.length + 2);
  }

  async function deletePatternMatchingObjectTypes() {
    const allTypes = await getObjectTypes(); 
    const matching = allTypes.filter(obj => matchesPattern(obj.name));

    console.log(` Found ${matching.length} ObjectTypes matching the pattern.`);

    for (const obj of matching) {
      await deleteObjectType(obj.id);
    }
  }

  await deletePwTestGroups();

  if (Array.isArray(env.linkTypeResult)) {
    for (const linkTypeId of env.linkTypeResult) {
      await deleteLinkType(projectId, linkTypeId);
    }
  }

  const ontologyGroupIds = [env.ontologyGroupId, env.ontologyGroupId2].filter(Boolean);
  for (const groupId of ontologyGroupIds) {
    await deleteGroupId(groupId);
  }

  if (env.folderStructure?.analysisFolderId) {
    await deleteAnalysis(projectId, env.folderStructure.analysisFolderId);
  }

  await deleteProject(projectId);

  await deletePatternMatchingObjectTypes();

  console.log(` Finished cleanup for: ${envKey}`);
}


async function run() {
  await deleteEverything('mainEnv');
  await deleteEverything('apiEnv');
}

run().catch(console.error);