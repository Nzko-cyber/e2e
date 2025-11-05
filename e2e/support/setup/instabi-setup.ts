import { semanticModelName } from '@support/datas/test-data';
import { getAnalysisPayload,getDashboardTabPayload, getDashboardControlPayload, getDashboardPayload ,getSemanticModelPayloadForDashboard, getSemanticModelPayload} from '../datas/setup-mock-datas';
import { BASE_URL } from '../datas/setup-mock-datas';

export async function createAnalysis(projectId: string, folderId: string): Promise<string | null> {
  const payload = getAnalysisPayload(projectId, folderId);

  try {
   const response = await fetch(`${BASE_URL}/bi/api/Analysis`, {
      method: 'POST',
      headers: {
        accept: 'application/json, text/plain, */*',
        'Content-Type': 'application/json-patch+json',
        projectId,
      },
      body: JSON.stringify(payload),
    });

    const text = await response.text();

    if (response.ok) {
      console.log(' Analysis created:', text);
      return text;
    } else {
      console.error(` Failed to create Analysis [${response.status}]:`, text);
      return null;
    }
  } catch (err: any) {
    console.error(' Analysis creation error:', err.message || err);
    return null;
  }
}

export async function createDashboard(projectId: string, analysisId: string): Promise<string | null> {
    const payload = getDashboardPayload(analysisId);
  
    try {
      const response = await fetch(`${BASE_URL}/bi/api/Dashboard`, {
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
        console.log(' Dashboard created:', text);
        return text;
      } else {
        console.error(` Failed to create Dashboard [${response.status}]:`, text);
        return null;
      }
    } catch (err: any) {
      console.error(' Dashboard creation error:', err.message || err);
      return null;
    }
  }


export async function createDashboardControl(
  dashboardId: string,
  dashboardTabId: string,
  projectId: string
): Promise<string | null> {
  const payload = getDashboardControlPayload(dashboardId, dashboardTabId);

  try {
    const response = await fetch(`${BASE_URL}/bi/api/DashboardControl`, {
      method: 'POST',
      headers: {
        accept: 'text/plain',
        'Content-Type': 'application/json',
        ProjectId: projectId,
      },
      body: JSON.stringify(payload),
    });

    const text = await response.text();

    if (response.ok) {
      console.log(' Dashboard control created:', text);
      return text;
    } else {
      console.error(` Failed to create DashboardControl [${response.status}]:`, text);
      return null;
    }
  } catch (err: any) {
    console.error(' DashboardControl creation error:', err.message || err);
    return null;
  }
}

export async function createDashboardTab(
  projectId: string,
  dashboardId: string,
  analysisId: string,
  tabName: string = 'New Tab'
): Promise<string | null> {
  const payload = getDashboardTabPayload(dashboardId, analysisId, tabName);

  try {
    const response = await fetch(`${BASE_URL}/bi/api/DashboardTab`, {
      method: 'POST',
      headers: {
        accept: 'text/plain',
        'Content-Type': 'application/json',
        ProjectId: projectId,
      },
      body: JSON.stringify(payload),
    });

    const text = await response.text();

    if (response.ok) {
      console.log(' Dashboard tab created:', text);
      return text;
    } else {
      console.error(` Failed to create DashboardTab [${response.status}]:`, text);
      return null;
    }
  } catch (err: any) {
    console.error(' DashboardTab creation error:', err.message || err);
    return null;
  }
}
 import pactum from 'pactum';


export async function getSemanticModel( projectId: string, objectTypeName:string[], semanticModelId:string) {

  const payload = getSemanticModelPayloadForDashboard(objectTypeName,semanticModelId)
  try {
    const response = await pactum.spec()
      .post(`${BASE_URL}/bi/api/SemanticModel`)
      .withHeaders({
        'Content-Type': 'application/json-patch+json',
        'ProjectId': projectId
      })
      .withJson(payload)
      .toss();

    console.log(` Semantic Model created:`, response.body);
    return response;
  } catch (error: any) {
    console.error('❌ Failed to create Semantic Model:', error.message);
    return { error: true, message: error.message };
  }
}
