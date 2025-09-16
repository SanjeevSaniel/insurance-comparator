/* eslint-disable react/jsx-no-useless-fragment */

import type { Meta, StoryObj } from "@storybook/react";

import CoforgeExtensionsStagesStepsStatus from "./index";

import historyData from "./mock";

const meta: Meta = {
  title: "CoforgeExtensionsStagesStepsStatus",
  component: CoforgeExtensionsStagesStepsStatus,
  excludeStories: /.*Data$/,
};

export default meta;

type Story = StoryObj;

if (!window.PCore) {
  window.PCore = {} as any;
}

// Enhanced mock stage history data with multiple steps
const mockStageHistoryWithSteps = [
  {
    // Stage 1 - Completed with multiple processes and steps
    pxStageID: "STAGE1",
    pxStageName: "Document Upload & Processing",
    pxStageType: "Primary",
    pxEnterStageTime: "2025-09-15T09:00:00.000Z",
    pxCompletedStageTime: "2025-09-15T09:20:27.173Z",
    pxCompletedBy: "Rajasekhar.Undabanda@coforge.com",
    pxCompletedByOperator: "Rajasekhar.Undabanda@coforge.com",
    pxWentTo: "STAGE2",
    pyIsInitializationStage: "false",
    pxObjClass: "Embed-StageHistory",
    pxProcesses: [
      {
        pxFlowID: "FLOW001",
        pxProcessName: "DocumentUploadProcess",
        pyLabel: "Document Upload and Validation",
        pxIsComplete: "True",
        pxIsOptional: "false",
        pxStartedBy: "Rajasekhar.Undabanda@coforge.com",
        pxStartTime: "2025-09-15T09:00:15.000Z",
        pxCompletedTime: "2025-09-15T09:10:30.000Z",
        pxCompletedBy: "Rajasekhar.Undabanda@coforge.com",
        pxSteps: [
          {
            pxStepID: "UPLOAD001",
            pxStepType: "ASSIGNMENT",
            pyLabel: "Upload PDF Document",
            pxIsComplete: "True",
          },
          {
            pxStepID: "VALIDATE001",
            pxStepType: "UTILITY",
            pyLabel: "Validate Document Format",
            pxIsComplete: "True",
          },
          {
            pxStepID: "SCAN001",
            pxStepType: "UTILITY",
            pyLabel: "Virus Scan Document",
            pxIsComplete: "True",
          },
        ],
      },
      {
        pxFlowID: "FLOW002",
        pxProcessName: "ExtractAttachmentContentGenAI",
        pyLabel: "Extract Content using GenAI",
        pxIsComplete: "True",
        pxIsOptional: "false",
        pxStartedBy: "System",
        pxStartTime: "2025-09-15T09:10:35.000Z",
        pxCompletedTime: "2025-09-15T09:20:27.171Z",
        pxCompletedBy: "System",
        pxSteps: [
          {
            pxStepID: "EXTRACT001",
            pxStepType: "UTILITY",
            pyLabel: "OCR Text Extraction",
            pxIsComplete: "True",
          },
          {
            pxStepID: "PARSE001",
            pxStepType: "UTILITY",
            pyLabel: "Parse Customer Information",
            pxIsComplete: "True",
          },
          {
            pxStepID: "PARSE002",
            pxStepType: "UTILITY",
            pyLabel: "Parse Business Details",
            pxIsComplete: "True",
          },
          {
            pxStepID: "VALIDATE002",
            pxStepType: "UTILITY",
            pyLabel: "Validate Extracted Data",
            pxIsComplete: "True",
          },
        ],
      },
    ],
  },
  {
    // Stage 2 - In Progress with mixed step completion
    pxStageID: "STAGE2",
    pxStageName: "Insurance Eligibility Check",
    pxStageType: "Primary",
    pxEnterStageTime: "2025-09-15T09:20:30.000Z",
    pxCompletedStageTime: null, // In progress
    pxCompletedBy: null,
    pxCompletedByOperator: null,
    pxWentTo: "STAGE3",
    pyIsInitializationStage: "false",
    pxObjClass: "Embed-StageHistory",
    pxProcesses: [
      {
        pxFlowID: "FLOW003",
        pxProcessName: "EligibilityCheckProcess",
        pyLabel: "Multi-Insurer Eligibility Check",
        pxIsComplete: "False", // Currently running
        pxIsOptional: "false",
        pxStartedBy: "System",
        pxStartTime: "2025-09-15T09:20:35.000Z",
        pxCompletedTime: null,
        pxCompletedBy: null,
        pxSteps: [
          {
            pxStepID: "PREPARE001",
            pxStepType: "UTILITY",
            pyLabel: "Prepare Eligibility Request",
            pxIsComplete: "True",
          },
          {
            pxStepID: "API001",
            pxStepType: "CONNECTOR",
            pyLabel: "Call Liberty Mutual API",
            pxIsComplete: "True",
          },
          {
            pxStepID: "API002",
            pxStepType: "CONNECTOR",
            pyLabel: "Call Travelers API",
            pxIsComplete: "False", // Currently processing
          },
          {
            pxStepID: "API003",
            pxStepType: "CONNECTOR",
            pyLabel: "Call Hartford API",
            pxIsComplete: "False",
          },
          {
            pxStepID: "PROCESS001",
            pxStepType: "UTILITY",
            pyLabel: "Process Eligibility Results",
            pxIsComplete: "False",
          },
        ],
      },
    ],
  },
  {
    // Stage 3 - Not Started
    pxStageID: "STAGE3",
    pxStageName: "Quote Request & Processing",
    pxStageType: "Primary",
    pxEnterStageTime: null, // Not started yet
    pxCompletedStageTime: null,
    pxCompletedBy: null,
    pxWentTo: "STAGE4",
    pyIsInitializationStage: "false",
    pxObjClass: "Embed-StageHistory",
    pxProcesses: [
      {
        pxFlowID: "FLOW004",
        pxProcessName: "RequestQuotesProcess",
        pyLabel: "Submit Quote Requests",
        pxIsComplete: "False",
        pxIsOptional: "false",
        pxStartedBy: null,
        pxStartTime: null,
        pxCompletedTime: null,
        pxCompletedBy: null,
        pxSteps: [
          {
            pxStepID: "QUOTE001",
            pxStepType: "CONNECTOR",
            pyLabel: "Request Quote from Liberty Mutual",
            pxIsComplete: "False",
          },
          {
            pxStepID: "QUOTE002",
            pxStepType: "CONNECTOR",
            pyLabel: "Request Quote from Travelers",
            pxIsComplete: "False",
          },
          {
            pxStepID: "QUOTE003",
            pxStepType: "CONNECTOR",
            pyLabel: "Request Quote from Hartford",
            pxIsComplete: "False",
          },
        ],
      },
    ],
  },
];

export const BaseCoforgeExtensionsStagesStepsStatus: Story = (args: any) => {
  window.PCore.getConstants = () => {
    return {
      CASE_INFO: {
        CASE_INFO_ID: "caseInfo.ID",
      },
    } as any;
  };

  window.PCore.getLocaleUtils = () => {
    return {
      getLocaleValue: (value: any) => {
        return value;
      },
    } as any;
  };

  window.PCore.getDataApiUtils = () => {
    return {
      getData: () => {
        return new Promise((resolve) => {
          resolve(historyData);
        });
      },
    } as any;
  };

  const props = {
    getPConnect: () => {
      return {
        getValue: (propertyPath: string) => {
          // Mock the clipboard property access
          console.log("Accessing property:", propertyPath);

          if (propertyPath === "pyWorkPage.pxStageHistory") {
            console.log(
              "Returning mock stage history with multiple steps:",
              mockStageHistoryWithSteps,
            );
            return mockStageHistoryWithSteps;
          }

          // Return default for other properties
          return propertyPath;
        },
        getContextName: () => {
          return "app/primary_1";
        },
        getLocalizedValue: (value: any) => {
          return value;
        },
        getActionsApi: () => {
          return {
            updateFieldValue: () => {
              /* nothing */
            },
            triggerFieldChange: () => {
              /* nothing */
            },
          };
        },
        ignoreSuggestion: () => {
          /* nothing */
        },
        acceptSuggestion: () => {
          /* nothing */
        },
        setInheritedProps: () => {
          /* nothing */
        },
        resolveConfigProps: () => {
          /* nothing */
        },
      };
    },
  };

  return (
    <>
      <CoforgeExtensionsStagesStepsStatus {...props} {...args} />
    </>
  );
};

BaseCoforgeExtensionsStagesStepsStatus.args = {
  label: "Insurance Workflow Progress - Stages & Steps",
};
