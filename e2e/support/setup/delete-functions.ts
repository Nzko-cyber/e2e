import { BASE_URL } from '../datas/setup-mock-datas';
import envCache from '../datas/env-cache.json'
import { ResourceIdResponse } from '../datas/setup-mock-datas';

export async function deleteProject(projectId: string): Promise<boolean> {
  try {
    const response = await fetch(`${BASE_URL}/project-explorer/api/Project/${projectId}`, {
      method: 'DELETE',
      headers: {
        accept: 'text/plain'
      }
    });

    if (response.status === 204 || response.status === 200) {
      console.log(` Project "${projectId}" deleted successfully`);
      return true;
    } else {
      const text = await response.text();
      console.error(` Failed to delete project [${response.status}]: ${text}`);
      return false;
    }
  } catch (error: any) {
    console.error(' Error during project deletion:', error.message || error);
    return false;
  }
}

export async function deleteAnalysis(projectId: string, analysisId:string): Promise<boolean> {
  try {
    const response = await fetch(`${BASE_URL}/bi/api/Analysis?id=${projectId}`, {
      method: 'DELETE',
      headers: {
        accept: 'text/plain',
        ProjectId: projectId
      }
    });

    if (response.status === 204 || response.status === 200) {
      console.log(` Project "${analysisId}" deleted successfully`);
      return true;
    } else {
      const text = await response.text();
      console.error(` Failed to delete project [${response.status}]: ${text}`);
      return false;
    }
  } catch (error: any) {
    console.error(' Error during project deletion:', error.message || error);
    return false;
  }
}

export async function deleteObjectType( ObjectTypeResult:string): Promise<boolean> {
  try {
    const response = await fetch(`${BASE_URL}/ontology/api/ObjectType?Id=${ObjectTypeResult}`, {
      method: 'DELETE',
      headers: {
        accept: 'text/plain',
      }
    });

    // console.log(response)

    if (response.status === 204 || response.status === 200) {
      console.log(` ObjectTypes: "${ObjectTypeResult}" deleted successfully`);
      return true;
    } else {
      const text = await response.text();
      console.error(` Failed to delete project [${response.status}]: ${text}`);
      return false;
    }
  } catch (error: any) {
    console.error(' Error during project deletion:', error.message || error);
    return false;
  }
}


export async function deleteLinkType(projectId: string, LinkTypeId:string): Promise<boolean> {
  try {
    const response = await fetch(`${BASE_URL}/ontology/api/ObjectType?Id=${LinkTypeId}`, {
      method: 'DELETE',
      headers: {
        accept: 'text/plain',
        ProjectId: projectId
      }
    });

    if (response.status === 204 || response.status === 200) {
      console.log(` LinkType: "${LinkTypeId}" deleted successfully`);
      return true;
    } else {
      const text = await response.text();
      console.error(` Failed to delete project [${response.status}]: ${text}`);
      return false;
    }
  } catch (error: any) {
    console.error(' Error during project deletion:', error.message || error);
    return false;
  }
}


export async function deleteGroupId( OntologyGroupId:string): Promise<boolean> {
  try {
    const response = await fetch(`${BASE_URL}/ontology/api/ObjectTypeGroup?Id=${OntologyGroupId}`, {
      method: 'DELETE',
      headers: {
        accept: 'text/plain',
      }
    });

    if (response.status === 204 || response.status === 200) {
      console.log(` Group: "${OntologyGroupId}" deleted successfully`);
      return true;
    } else {
      const text = await response.text();
      console.error(` Failed to delete project [${response.status}]: ${text}`);
      return false;
    }
  } catch (error: any) {
    console.error(' Error during project deletion:', error.message || error);
    return false;
  }
}





export const fetchAllResourceIds = async (searchTerm: string): Promise<string[]> => {

  const response = await fetch(`${BASE_URL}/project-explorer/api/Resource/search?SearchTerm=${encodeURIComponent(searchTerm)}`, {
    method: 'GET',
    headers: {
      'accept': 'text/plain',
    },
  });

  if (!response.ok) {
    throw new Error(` Failed to fetch resources: ${response.status} ${response.statusText}`);
  }

  const json: ResourceIdResponse = await response.json();

  const objectTypeIds = json.objectTypes?.items.map(i => i.id) || [];
  const datasetIds = json.datasets?.items.map(i => i.id) || [];

  const allIds = [...objectTypeIds, ...datasetIds];

  console.log('  ID:', allIds);
  return allIds;
};
