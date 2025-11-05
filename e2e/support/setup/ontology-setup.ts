import fs from 'fs/promises';
import path from 'path';
import { payload, getObjectTypesMock, getLinkTypeMock } from '../datas/setup-mock-datas';
import envCache from '../datas/env-cache.json';
const ENV_PATH = path.resolve(__dirname, 'env-cache.json');
import { BASE_URL } from '../datas/setup-mock-datas';

const CACHE_PATH = path.resolve(__dirname, 'object-type-group.json');

export const primaryprimaryKeys: string[] = [];
export let objectTypeId: string[] | null = [];
export let objectTypeGroupId: string | null = null;
export let linkTypeId: string | null = null;


export async function createOntologyGroup(projectId: string, envNameSeed:string): Promise<string | null> {
  try {
    const response = await fetch(`${BASE_URL}ontology/api/ObjectTypeGroup`, {
      method: 'POST',
      headers: {
        accept: 'text/plain',
        'Content-Type': 'application/json-patch+json',
      },
      body: JSON.stringify(payload),
      
    });
    const text = await response.text();
      objectTypeGroupId = text; 
    // console.log(response)
    return response.ok ? text : null;
  } catch (error: any) {
    console.error('❌ Project creation failed:', error.message || error);
    return null;
  }

}

export async function createObjectType(
  projectId: string,
  ontologyGroupId:string,
  datasetIds: string[],
  envNameSeed: string,
): Promise<string[]> {
  const objectTypes = getObjectTypesMock(projectId,ontologyGroupId, datasetIds, envNameSeed);
  const objectTypeId: string[] = [];

  for (const mock of objectTypes) {
    const payload = {
      ...mock,
      projectId,
      groups: [{ id: ontologyGroupId }],
      hasGeo: false,
      isEvent: false,
      status: '0',
      visibility: '0',
    };

    try {
      const response = await fetch(`${BASE_URL}ontology/api/ObjectType`, {
        method: 'POST',
        headers: {
          accept: 'text/plain',
          'Content-Type': 'application/json-patch+json',
          ProjectId: projectId,
        },
        body: JSON.stringify(payload),
      });
      const text = await response.text();

      if (response.ok) {
        objectTypeId.push(text);
      //  console.log(response)

        console.log(`✅ ObjectType "${payload.name}" created:`, text);
      } else {
        console.error(`❌ Failed to create "${payload.name}":`, text);
      }
    } catch (error: any) {
      console.error(`❌ Error creating "${mock.name}":`, error.message || error);
    }
  }

  return objectTypeId;
}



export async function createLinkType(
  projectId:string,
  ontologyGroupId:string,
  datasetIds:string[],
  objectTypeResult:string[],
  primaryKey:string[],
  envNameSeed:string,

): Promise<string | null> {
  const payload = getLinkTypeMock(projectId, ontologyGroupId, datasetIds, envNameSeed, objectTypeResult, primaryKey);

  try {
    const res = await fetch(`${BASE_URL}ontology/api/LinkType`, {
      method: 'POST',
      headers: {
        accept: 'application/json, text/plain, */*',
        'Content-Type': 'application/json-patch+json',
        ProjectId: projectId,
      },
      
      body: JSON.stringify(payload),
    });

    const text = await res.text();
    // console.log(res)

    if (res.ok) {
      linkTypeId = text;

      console.log('✅ LinkType created:', text);
    } else {
      console.error(`❌ Failed to create LinkType [${res.status}]:`, text);
    }
  } catch (err: any) {
    console.error('❌ LinkType creation error:', err.message || err);
  }
  return linkTypeId;
}


export async function getProductIdField(objectTypeResult: string[]): Promise<string[]> {
  const targetIds = objectTypeResult.slice(1, 3);
  const primaryKeys: string[] = [];

  for (const id of targetIds) {
    try {
      const response = await fetch(`${BASE_URL}ontology/api/ObjectType?id=${id}`, {
        method: 'GET',
        headers: {
          'accept': 'text/plain',
        },
      });

      if (!response.ok) {
    // console.log(response)

        console.error(`❌ Failed to fetch object type ${id}: ${response.status}`);
        continue;
      }

      const data = await response.json();
      const primaryField = data.properties?.find((prop: any) => prop.isPrimary === true);

      if (primaryField) {
        console.log(`✅ Found primary key for ${id}: ${primaryField.id}`);
        primaryKeys.push(primaryField.id);
      } else {
        console.warn(`⚠️ Primary key not found for ${id}`);
      }
    } catch (error: any) {
      console.error(`❌ Error fetching object type ${id}:`, error.message || error);
    }
  }

  return primaryKeys;
}


export async function getObjectTypeNamesById(objectTypeResult: string[]): Promise<string[]> {
  const targetIds = objectTypeResult.slice(0, 3);
  const names: string[] = [];

  for (const id of targetIds) {
    try {
      const response = await fetch(`${BASE_URL}ontology/api/ObjectType?id=${id}`, {
        method: 'GET',
        headers: {
          'accept': 'text/plain',
        },
      });
      if (!response.ok) {
        console.error(`❌ Failed to fetch object type ${id}: ${response.status}`);
        continue;
      }
      const data = await response.json();
      if (data.name) {
    // console.log(response)

        console.log(`✅ Found name for ${id}: ${data.name}`);
        names.push(data.name);
      } else {
        console.warn(`⚠️ Name not found for ${id}`);
      }
    } catch (error: any) {
      console.error(`❌ Error fetching object type ${id}:`, error.message || error);
    }
  }

  return names;
}

export async function getPropertyIdByName(objectTypeId: string , targetName: string): Promise<string | null> {
 try {
  const response = await fetch(`${BASE_URL}ontology/api/ObjectType?Id=${objectTypeId}`, {
    method: 'GET',
    headers: {
      'accept': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch object type. Status: ${response.status}`);
  }

  const json = await response.json();
  const properties = json.properties;
  

  if (!Array.isArray(properties)) {
    throw new Error(`Unexpected response format: 'properties' is not an array`);
  }
  const match = properties.find((prop: any) => prop.name === targetName);
  return match ? match.id : null;
  
 }  catch (error: any) {
  console.error(`❌ Error fetching properties for object type ${objectTypeId}:`, error.message || error);
  return null;
 }  
}

export async function getObjectTypes(): Promise<{ id: string; name: string }[]> {
  try {
    const url = `${BASE_URL}ontology/api/ObjectType/getWithPagination?PageNumber=1&PageSize=1000`;
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        accept: 'application/json'
      }
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch object types: ${res.status}`);
    }

    const json = await res.json();
    const items = json?.items ?? [];

    return items.map((item: any) => ({
      id: item.id,
      name: item.name
    }));
  } catch (error) {
    console.error('❌ Error fetching object types:', error);
    return [];
  }
}

export async function getOntologyGroupIds(prefix: string): Promise<string[]> {
  const response = await fetch(`${BASE_URL}ontology/api/ObjectTypeGroup/getWithPagination?SearchTerm=${encodeURIComponent(prefix)}`, {
    method: 'GET',
    headers: {
      accept: 'application/json', 
    },
  });

  if (!response.ok) {
    console.error(`Failed to fetch groups: ${response.statusText}`);
    return [];
  }

  const groups = await response.json();

  return groups?.items
    ?.filter((item: any) => item.name?.startsWith(prefix))
    .map((item: any) => item.id) ?? [];
}
