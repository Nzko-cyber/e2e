import fs from 'fs';
import path from 'path';
import { randomString } from '../../../../packages/tests/api-tests/src/utils';
import { BASE_URL } from '../datas/setup-mock-datas';

export let projectId: string | null = null;

export async function createNamespace(): Promise<string | null> {
  try {
    const response = await fetch(`${BASE_URL}/project-explorer/api/Namespace`, {
      method: 'POST',
      headers: {
        accept: 'text/plain',
        'Content-Type': 'application/json-patch+json',
      },
      body: JSON.stringify({
        name: 'Namespace_for_one_test_' + randomString(4),
        description: 'Playwright test',
      }),
    });

    const text = await response.text();
    // console.log(response)

    return response.ok ? text : null;
  } catch (error: any) {
    console.error('❌ Namespace creation failed:', error.message || error);
    return null;
  }
}

export async function createProject(): Promise<string | null> {
  try {
    const response = await fetch(`${BASE_URL}/project-explorer/api/Project`, {
      method: 'POST',
      headers: {
        accept: 'text/plain',
        'Content-Type': 'application/json-patch+json',
      },
      body: JSON.stringify({
        name: 'project_for_testing_' + randomString(2),
        description: 'test',
        namespaceId :'',
      }),
    });

    const text = await response.text(); 
    if (response.ok) {
    // console.log(response)

      console.log(`✅ Project created with ID: ${text}`);
      projectId = text; 
      return text; 
    } else {
      console.error(`❌ Failed to create project: ${text}`);
      return null;
    }
  } catch (error: any) {
    console.error('❌ Project creation failed:', error.message || error);
    return null;
  }
}

export async function createFolderStructure(projectId: string): Promise<{
  rootFolderId: string;
  datasetsFolderId: string;
  semanticModelsFolderId: string;
  analysisFolderId: string;
} | null> {
  try {
    const rootResponse = await fetch(`${BASE_URL}/project-explorer/api/Folder`, {
      method: 'POST',
      headers: {
        accept: 'text/plain',
        'Content-Type': 'application/json-patch+json',
        ProjectId: projectId,
      },
      body: JSON.stringify({
        name: 'Test Folder',
        parentId: null,
      }),
    });

    const rootId = await rootResponse.text();
    if (!rootResponse.ok) {
    // console.log(rootResponse)
      
      console.error('❌ Root folder creation failed:', rootId);
      return null;
    }

    const folders: Record<string, string> = {
      datasetsFolderId: '',
      semanticModelsFolderId: '',
      analysisFolderId: ''
    };

    const subFolders = ['datasets', 'semantic-models', 'analysis'];

    for (const name of subFolders) {
      const subResponse = await fetch(`${BASE_URL}/project-explorer/api/Folder`, {
        method: 'POST',
        headers: {
          accept: 'text/plain',
          'Content-Type': 'application/json-patch+json',
          ProjectId: projectId,
        },
        body: JSON.stringify({ name, parentId: rootId }),
      });

      const subFolderId = await subResponse.text();

      if (subResponse.ok) {
        console.log(`✅ Created ${name}:`, subFolderId);
        if (name === 'datasets') folders.datasetsFolderId = subFolderId;
        if (name === 'semantic-models') folders.semanticModelsFolderId = subFolderId;
        if (name === 'analysis') folders.analysisFolderId = subFolderId;
      } else {
        console.error(`❌ Subfolder creation failed for ${name}:`, subFolderId);
      }
    }

    return {
      rootFolderId: rootId,
      datasetsFolderId: folders.datasetsFolderId,
      semanticModelsFolderId: folders.semanticModelsFolderId,
      analysisFolderId: folders.analysisFolderId
    };
  } catch (error: any) {
    console.error('❌ Folder structure creation failed:', error.message || error);
    return null;
  }
}

export async function uploadFilesToDatasets(projectId: string, folderId: string): Promise<string[]> {
  const transactionsPath = path.resolve(__dirname, '../../utils/resources/transactions.csv');
  const cleanedSuperstorePath = path.resolve(__dirname, '../../utils/resources/cleaned_superstore.csv');
  const productPath = path.resolve(__dirname, '../../utils/resources/product.csv');
  const files = [
    { path: transactionsPath, name: 'transactions.csv' },
    { path: cleanedSuperstorePath, name: 'cleaned_superstore.csv' },
    { path: productPath, name: 'product.csv' },
  ];
  const datasetIds: string[] = [];
  for (const file of files) {
    try {
      const form = new FormData();
      form.append('file', await fs.openAsBlob(file.path), file.name);

      const uploadRes = await fetch(`${BASE_URL}/project-explorer/api/File/Upload`, {
        method: 'POST',
        headers: {
          accept: 'application/json',
          ProjectId: projectId,
          FolderId: folderId
        },
        body: form,
      });

      const uploadBody = await uploadRes.json();

      if (uploadRes.ok) {
        console.log(`✅ Uploaded ${file.name}:`, uploadBody);

        const registerRes = await fetch(`${BASE_URL}/project-explorer/api/File`, {
          method: 'POST',
          headers: {
            accept: 'application/json',
            'Content-Type': 'application/json-patch+json',
            ProjectId: projectId,
          },
          body: JSON.stringify({
            folderId,
            option: 'DataSet',
            files: [{
              fileId: uploadBody.fileId,
              fileName: file.name,
            }],
          }),
        });

        const registerBody = await registerRes.text();
        if (registerRes.ok) {
          console.log(`✅ Registered ${file.name} as dataset:`, registerBody);
          datasetIds.push(uploadBody.fileId);
        } else {
          console.error(`❌ Registration failed for ${file.name}:`, registerBody);
        }
      } else {
        console.error(`❌ Upload failed for ${file.name}:`, uploadBody);
      }
    } catch (error: any) {
      console.error(`❌ Upload exception for ${file.name}:`, error.message || error);
    }
  }
  return datasetIds;
}
