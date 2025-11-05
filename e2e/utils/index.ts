import {deleteProject} from '../support/setup/delete-functions';
import { deleteObjectType } from '../support/setup/delete-functions';
import { fetchAllResourceIds } from '../support/setup/delete-functions';
import { BASE_URL } from '../support/datas/setup-mock-datas';
import { Page } from '@playwright/test';

export function generateRandomString(length: number): string {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    result += characters[randomIndex];
  }
  return result;
}

export async function dismissNotificationIfPresent(page) {
  try {
    const notification = page.locator('.mantine-Notifications-root button');
    
    const isVisible = await notification.isVisible()
      .catch(() => false);
    
    if (isVisible) {
      await page.waitForTimeout(500);
      await notification.click({
        force: true,
        timeout: 2000
      });
    }
  } catch (error) {
    console.log('No notification found or already dismissed');
  }
}




async function getMatchingProjectIds(prefix: string): Promise<string[]> {
  try {
    const res = await fetch(`${BASE_URL}project-explorer/api/Project/getWithPagination`, {
      method: 'GET',
      headers: { accept: 'text/plain' },
    });

    if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);

    const data = await res.json();
    return (data.items || [])
      .filter((item: any) => item.name?.startsWith(prefix))
      .map((item: any) => item.id);
  } catch (err: any) {
    console.error(' Error fetching project list:', err.message || err);
    return [];
  }
}

export async function deleteAllMatchingProjects(prefix: string) {
  const ids = await getMatchingProjectIds(prefix);
  if (ids.length === 0) {
    console.log(` No projects found with prefix "${prefix}"`);
    return;
  }

  console.log(` Found ${ids.length} projects to delete`);
  for (const id of ids) {
    await deleteProject(id);
  }

  console.log(' Deletion completed');
}

export const getMatchingTestIds = async (page:Page, datasetidBegin: string ) => {
  return await page.evaluate((prefix) => {
    return Array.from(document.querySelectorAll(`[data-testid^="${prefix}"]`))
      .map(el => el.getAttribute('data-testid'))
      .filter(Boolean); 
  }, datasetidBegin);
};

// export const deleteAllObjectTypesBySearch = async (searchTerm: string, projectId: string) => {
//   try {
//     const allIds = await fetchAllResourceIds(searchTerm);

//     if (allIds.length === 0) {
//       console.log(`No items with: "${searchTerm}"`);
//       return;
//     }


//     for (const id of allIds) {
//       const success = await deleteObjectType(projectId, id);
//       if (!success) {
//         console.warn(` Cant delete: ${id}`);
//       }
//     }

//     console.log('Deleted');
//   } catch (err) {
//     console.error('Problem with delete', err);
//   }
// };




export function normalizeAliases(model) {
  if (!model || !Array.isArray(model.views)) {
    return model;
  }
  model.views.forEach(view => {
    if (view.alias) {
      view.alias = view.alias.replace(/\s+/g, "_");
    }
  });
  return model;
}