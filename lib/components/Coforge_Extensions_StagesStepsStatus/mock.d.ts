declare const historyData: {
    data: {
        fetchDateTime: string;
        pxObjClass: string;
        resultCount: number;
        data: ({
            pxStageID: string;
            pxStageName: string;
            pxStageType: string;
            pxEnterStageTime: string;
            pxCompletedStageTime: string;
            pxCompletedBy: string;
            pxCompletedByOperator: string;
            pxWentTo: string;
            pyIsInitializationStage: string;
            pxObjClass: string;
            pxProcesses: {
                pxFlowID: string;
                pxProcessName: string;
                pyLabel: string;
                pxIsComplete: string;
                pxIsOptional: string;
                pxStartedBy: string;
                pxStartTime: string;
                pxCompletedTime: string;
                pxCompletedBy: string;
                pxObjClass: string;
                pxSteps: {
                    pxStepID: string;
                    pxStepType: string;
                    pyLabel: string;
                    pxIsComplete: string;
                    pxObjClass: string;
                }[];
            }[];
        } | {
            pxStageID: string;
            pxStageName: string;
            pxStageType: string;
            pxEnterStageTime: string;
            pxCompletedStageTime: null;
            pxCompletedBy: null;
            pxCompletedByOperator: null;
            pxWentTo: string;
            pyIsInitializationStage: string;
            pxObjClass: string;
            pxProcesses: ({
                pxFlowID: string;
                pxProcessName: string;
                pyLabel: string;
                pxIsComplete: string;
                pxIsOptional: string;
                pxStartedBy: string;
                pxStartTime: string;
                pxCompletedTime: string;
                pxCompletedBy: string;
                pxObjClass: string;
                pxSteps: {
                    pxStepID: string;
                    pxStepType: string;
                    pyLabel: string;
                    pxIsComplete: string;
                    pxObjClass: string;
                }[];
            } | {
                pxFlowID: string;
                pxProcessName: string;
                pyLabel: string;
                pxIsComplete: string;
                pxIsOptional: string;
                pxStartedBy: string;
                pxStartTime: string;
                pxCompletedTime: null;
                pxCompletedBy: null;
                pxObjClass: string;
                pxSteps: {
                    pxStepID: string;
                    pxStepType: string;
                    pyLabel: string;
                    pxIsComplete: string;
                    pxObjClass: string;
                }[];
            })[];
        } | {
            pxStageID: string;
            pxStageName: string;
            pxStageType: string;
            pxEnterStageTime: null;
            pxCompletedStageTime: null;
            pxCompletedBy: null;
            pxCompletedByOperator: null;
            pxWentTo: string;
            pyIsInitializationStage: string;
            pxObjClass: string;
            pxProcesses: {
                pxFlowID: string;
                pxProcessName: string;
                pyLabel: string;
                pxIsComplete: string;
                pxIsOptional: string;
                pxStartedBy: null;
                pxStartTime: null;
                pxCompletedTime: null;
                pxCompletedBy: null;
                pxObjClass: string;
                pxSteps: {
                    pxStepID: string;
                    pxStepType: string;
                    pyLabel: string;
                    pxIsComplete: string;
                    pxObjClass: string;
                }[];
            }[];
        } | {
            pxStageID: string;
            pxStageName: string;
            pxStageType: string;
            pxEnterStageTime: null;
            pxCompletedStageTime: null;
            pxCompletedBy: null;
            pxWentTo: null;
            pyIsInitializationStage: string;
            pxObjClass: string;
            pxProcesses: {
                pxFlowID: string;
                pxProcessName: string;
                pyLabel: string;
                pxIsComplete: string;
                pxIsOptional: string;
                pxStartedBy: null;
                pxStartTime: null;
                pxCompletedTime: null;
                pxCompletedBy: null;
                pxObjClass: string;
                pxSteps: {
                    pxStepID: string;
                    pxStepType: string;
                    pyLabel: string;
                    pxIsComplete: string;
                    pxObjClass: string;
                }[];
            }[];
            pxCompletedByOperator?: undefined;
        })[];
        hasMoreResults: boolean;
    };
    status: number;
    statusText: string;
    headers: {
        "content-length": string;
        "content-type": string;
    };
    request: {};
};
export default historyData;
//# sourceMappingURL=mock.d.ts.map