import  { BASE_URL, getSemanticModelPayload } from '../datas/setup-mock-datas';

export async function createSemanticModel(projectId: string, objectTypeIds: string[],folderId:string): Promise<string | null> {
  const payload = getSemanticModelPayload(objectTypeIds,folderId);

  try {
    const response = await fetch(`${BASE_URL}/smd/api/SemanticModel`, {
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
      console.log('✅ Semantic model created:', text);
      return text;
    } else {
      console.error(`❌ Failed to create semantic model [${response.status}]:`, text);
      return null;
    }
  } catch (err: any) {
    console.error('❌ Semantic model creation error:', err.message || err);
    return null;
  }
}
