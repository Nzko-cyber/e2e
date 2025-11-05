import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { InstaBiPage } from '@apps/instabi/pages/DashboardPage';
import { BasePage } from '@apps/project-explorer/pages/BasePage';
import { analysisName,dashname,dashboardDescription } from '@support/datas/test-data';
import { all } from 'axios';
test('E2E::INSTABI:: Test for Instabi Dashboard Toolbar Panel', async ({ page }) => {
  const instabi = new InstaBiPage(page);
  const pebasepage = new BasePage(page);

  test.setTimeout(240000);

  allure.epic('Insta Bi');
  allure.story('Test for toolbar panel controls');
  allure.description('This test describes the interaction with various chart and control elements in the Instabi dashboard toolbar.');
  allure.severity('critical');
  allure.label('owner', 'QA Team');
await allure.historyId('toolbar-controls');
  await allure.step('Open analysis popover', async () => {
  
      await instabi.openAnalysisPopover();
      await instabi.checkingAnalysisPopover();
      await instabi.clickNewAnalysis();
      await pebasepage.savingResource(analysisName);
    });
  
    await allure.step('Create new dashboard and verify control editor UI', async () => {
      await instabi.createNewDashboard(dashname, dashboardDescription);
      await instabi.clickSemanticModelButton();
      await pebasepage.selectSemanticModel();
    });
  
    await allure.step('Add area chart controls (Category, Profit, Region)', async () => {
      await instabi.addAreaControl();
      await instabi.verifyControlEditor();
      await instabi.checkingControlEditor();
      await instabi.dragCategoryAndProfitToChart();
    });
    await allure.step('Add bar chart contols (Category, Profit,Region)', async () => {
      await instabi.addBarControl();
      await instabi.checkingControlEditor();
      await instabi.dragCategoryAndProfitToChart();
  
      // await instabi.openControlEditorByClickingChart()
    })
  await allure.step('Data Label adding value', async () => {
    await instabi.addDataLabelControl();
    await instabi.dragQuantityToChart()

  });
  await allure.step('Gauge adding value', async () => {
    await instabi.addGaugeControl();
    await instabi.dragQuantityToChart();
  });
  await allure.step('Pie Chart adding value', async () => {
    await instabi.addPieControl();
    await instabi.dragCategoryAndProfitToChart();
  });
  await allure.step('Line Chart adding value', async () => {
    await instabi.addLineControl();
    await instabi.dragCategoryAndProfitToChart();
  });
  await allure.step('Scatter Chart adding value', async () => {
    await instabi.addScatterControl();
    await instabi.dragValuesToScatter();
  });
  await allure.step('Gauage Chart adding value', async () => {
    await instabi.addGaugeControl();
    await instabi.dragQuantityToChart();
  });
  await allure.step('KeyMetrik Chart adding value', async () => {
    await instabi.addKeyMetricControl();
    await instabi.dragValuesToKeyMetric();
  });
  await allure.step('Funnel Chart adding value', async () => {
    await instabi.addFunnelControl();
    await instabi.dragCategoryAndProfitToChart();
  });
   await allure.step('TreeMap Chart adding value', async () => {
    await instabi.addTreemapControl();
    await instabi.dragCategoryAndProfitToChart();
  });

await allure.step('Verify that clicking on the data icon opens the Data section in the Controls editor.', async () => {


});
await allure.step('Verify that clicking to the Filters button opens Filters Panel', async () => {
});
await allure.step('Verify that clicking to the Settings button opens Dashboard editor', async () => {
});
await allure.step('Verify that when clicking to the AI assistant button, it opens AI assistant section in Dashboard editor', async () => {
});
await allure.step('Verify that AI assistant has suggestions', async () => {
})
await allure.step('Verify that dashboard settings section can be hidden', async () => {
});
await allure.step('Search Controls bu Name in Select Control modal', async () => {
})
await allure.step('Resize control panel', async () => {
})
  
 
  await allure.step('Checking Control editor', async () => {
    await instabi.checkingControlEditor();
  });

  
  await allure.step('Resize control panel', async () => {
    await instabi.resizeControlPanel();
  });

  await allure.step('Verify AI assistant functionality', async () => {
    await instabi.verifyAiAssistant();
  });
});