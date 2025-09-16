import { Icon, Text, withConfiguration } from "@pega/cosmos-react-core";
import { useEffect, useState } from "react";
import "./create-nonce";
import type { PConnFieldProps } from "./PConnProps";
import StyledCoforgeExtensionsStagesStepsStatusWrapper from "./styles";

interface CoforgeExtensionsStagesStepsStatusProps extends PConnFieldProps {}

// Helper functions
const determineStageStatus = (stage: any) => {
  if (stage.pxCompletedStageTime) return "completed";
  if (stage.pxEnterStageTime) return "in-progress";
  return "not-started";
};

const getStageName = (stage: any) =>
  stage.pxStageName || `Stage ${stage.id + 1}`;
const getProcessName = (process: any, index: number) =>
  process.pyLabel || process.pxProcessName || `Process ${index + 1}`;
const getStepName = (step: any, index: number) =>
  step.pyLabel || step.pxStepName || `Step ${index + 1}`;

// Helper function to get status dot color
const getStatusDotColor = (status: string) => {
  if (status === "completed") return "#28a745";
  if (status === "in-progress") return "#ffc107";
  return "#dee2e6";
};

// Helper function to get border color - FIXED NESTED TERNARY
const getBorderColor = (stageStatus: string) => {
  if (stageStatus === "completed") return "#28a745";
  if (stageStatus === "in-progress") return "#ffc107";
  return "#dee2e6";
};

// Helper function to get badge background color - FIXED NESTED TERNARY
const getBadgeBackgroundColor = (stageStatus: string) => {
  if (stageStatus === "completed") return "#28a745";
  if (stageStatus === "in-progress") return "#ffc107";
  return "#6c757d";
};

// Helper function to get header background color - FIXED NESTED TERNARY
const getHeaderBackgroundColor = (stageStatus: string) => {
  if (stageStatus === "completed") return "#f8fff8";
  if (stageStatus === "in-progress") return "#fffbf0";
  return "#f8f9fa";
};

// Compact status indicator with proper alignment
const StatusDot = ({ status, size = 8 }: { status: string; size?: number }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      backgroundColor: getStatusDotColor(status),
      marginRight: 8,
      flexShrink: 0,
      alignSelf: "center",
    }}
  />
);

// Compact process item with proper alignment
const CompactProcessItem = ({ process }: { process: any }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      padding: "8px 12px",
      backgroundColor: "#f8f9fa",
      border: "1px solid #e9ecef",
      borderRadius: "4px",
      marginBottom: "6px",
      fontSize: "12px",
      minHeight: "32px",
    }}
  >
    <StatusDot
      status={process.isComplete ? "completed" : "not-started"}
      size={8}
    />
    <span
      style={{
        color: "#495057",
        fontWeight: "500",
        lineHeight: "1.2",
        flex: 1,
        wordBreak: "break-word",
      }}
    >
      {process.processName}
    </span>
    {process.isComplete && (
      <Icon
        name="check"
        style={{
          fontSize: 12,
          color: "#28a745",
          marginLeft: 8,
          flexShrink: 0,
        }}
      />
    )}
  </div>
);

// Compact step item with proper alignment and indentation
const CompactStepItem = ({ step }: { step: any }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      padding: "4px 8px",
      marginLeft: "16px",
      marginBottom: "3px",
      fontSize: "11px",
      color: "#6c757d",
      backgroundColor: step.isComplete ? "#f0f9f0" : "#fafafa",
      border: "1px solid #f0f0f0",
      borderRadius: "3px",
      minHeight: "24px",
    }}
  >
    <StatusDot
      status={step.isComplete ? "completed" : "in-progress"}
      size={6}
    />
    <span
      style={{
        flex: 1,
        lineHeight: "1.2",
        wordBreak: "break-word",
      }}
    >
      {step.stepName}
    </span>
    {step.isComplete && (
      <Icon
        name="check"
        style={{
          fontSize: 10,
          color: "#28a745",
          marginLeft: 4,
          flexShrink: 0,
        }}
      />
    )}
  </div>
);

// Enhanced stage details card with stage number and better styling
const CompactStageCard = ({
  stage,
  stageIndex,
}: {
  stage: any;
  stageIndex: number;
}) => (
  <div
    style={{
      minWidth: "250px",
      maxWidth: "300px",
      backgroundColor: "#ffffff",
      border: `2px solid ${getBorderColor(stage.stageStatus)}`,
      borderRadius: "8px",
      overflow: "hidden",
      boxShadow: "0 3px 6px rgba(0,0,0,0.12)",
      display: "flex",
      flexDirection: "column",
      position: "relative",
    }}
  >
    {/* Stage number badge */}
    <div
      style={{
        position: "absolute",
        top: "-1px",
        left: "-1px",
        backgroundColor: getBadgeBackgroundColor(stage.stageStatus),
        color: "white",
        width: "24px",
        height: "24px",
        borderRadius: "0 0 8px 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "10px",
        fontWeight: "700",
        zIndex: 1,
      }}
    >
      {stageIndex + 1}
    </div>

    {/* Stage header with enhanced styling */}
    <div
      style={{
        padding: "16px 20px 12px 20px",
        backgroundColor: getHeaderBackgroundColor(stage.stageStatus),
        borderBottom: "1px solid #e9ecef",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: "56px",
      }}
    >
      <div style={{ flex: 1, paddingRight: 12 }}>
        <Text
          style={{
            fontSize: "15px",
            fontWeight: "700",
            color: "#212529",
            lineHeight: "1.3",
            marginBottom: "4px",
            wordBreak: "break-word",
          }}
        >
          {getStageName(stage)}
        </Text>
        <div
          style={{
            fontSize: "11px",
            color: "#6c757d",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            fontWeight: "500",
          }}
        >
          {stage.stageStatus === "completed" && "✓ Completed"}
          {stage.stageStatus === "in-progress" && "⏳ In Progress"}
          {stage.stageStatus === "not-started" && "○ Not Started"}
        </div>
      </div>
      <StatusDot status={stage.stageStatus} size={12} />
    </div>

    {/* Processes and steps section */}
    <div
      style={{
        padding: "16px",
        flex: 1,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {stage.processes && stage.processes.length > 0 ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}
        >
          {/* Process count header */}
          {/* <div
            style={{
              fontSize: "12px",
              fontWeight: "600",
              color: "#495057",
              marginBottom: "8px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Icon name="cog" style={{ fontSize: 12, marginRight: 6 }} />
            Processes ({stage.processes.length})
          </div> */}

          {stage.processes.map((process: any, pIndex: number) => (
            <div
              key={`process-${stage.stageId}-${process.pxFlowID || process.id || pIndex}`}
            >
              <CompactProcessItem process={process} />
              {/* Steps container */}
              {process.steps && process.steps.length > 0 && (
                <div
                  style={{
                    marginBottom: "12px",
                    paddingLeft: "4px",
                  }}
                >
                  {/* <div
                    style={{
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#6c757d",
                      marginBottom: "4px",
                      marginLeft: "16px",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <Icon
                      name="list"
                      style={{ fontSize: 10, marginRight: 4 }}
                    />
                    Steps ({process.steps.length})
                  </div> */}
                  {process.steps.map((step: any, sIndex: number) => (
                    <CompactStepItem
                      key={`step-${stage.stageId}-${process.pxFlowID || process.id || pIndex}-${step.pxStepID || step.id || sIndex}`}
                      step={step}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            color: "#adb5bd",
            fontSize: "12px",
            padding: "24px 16px",
            fontStyle: "italic",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            minHeight: "80px",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <Icon name="info-circle" style={{ fontSize: 20, opacity: 0.5 }} />
          <span>No processes defined</span>
        </div>
      )}
    </div>

    {/* Stage footer with completion info */}
    {stage.completedBy && (
      <div
        style={{
          padding: "10px 16px",
          backgroundColor: "#f0f9f0",
          borderTop: "1px solid #e9ecef",
          fontSize: "10px",
          color: "#6c757d",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span>✓ {stage.completedBy}</span>
        {stage.completedTime && (
          <span>{new Date(stage.completedTime).toLocaleDateString()}</span>
        )}
      </div>
    )}
  </div>
);

// Main component - simplified without top bars
function CoforgeExtensionsStagesStepsStatus(
  props: CoforgeExtensionsStagesStepsStatusProps,
) {
  const { getPConnect, label } = props;
  const pConn = getPConnect();
  const [stageHistory, setStageHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const data = pConn.getValue("pyWorkPage.pxStageHistory") || [];
      const processedData = data.map((stage: any, stageIndex: number) => ({
        ...stage,
        id: stageIndex,
        stageId: stage.pxStageID || `stage-${stageIndex}`,
        stageStatus: determineStageStatus(stage),
        processes: (stage.pxProcesses || []).map(
          (process: any, processIndex: number) => ({
            ...process,
            id: processIndex,
            pxFlowID: process.pxFlowID || `flow-${processIndex}`,
            processName: getProcessName(process, processIndex),
            isComplete:
              process.pxIsComplete === "True" || process.pxIsComplete === true,
            steps: (process.pxSteps || []).map(
              (step: any, stepIndex: number) => ({
                ...step,
                id: stepIndex,
                pxStepID: step.pxStepID || `step-${stepIndex}`,
                isComplete:
                  step.pxIsComplete === "True" || step.pxIsComplete === true,
                stepName: getStepName(step, stepIndex),
              }),
            ),
          }),
        ),
      }));

      setStageHistory(processedData);
      setIsLoading(false);
    } catch (error) {
      console.error("Error processing stage history:", error);
      setStageHistory([]);
      setIsLoading(false);
    }
  }, [pConn]);

  if (isLoading) {
    return (
      <StyledCoforgeExtensionsStagesStepsStatusWrapper>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "40px 20px",
            color: "#6c757d",
            fontSize: "14px",
          }}
        >
          <Icon name="clock" style={{ fontSize: 18, marginRight: 10 }} />
          Loading workflow status...
        </div>
      </StyledCoforgeExtensionsStagesStepsStatusWrapper>
    );
  }

  return (
    <StyledCoforgeExtensionsStagesStepsStatusWrapper>
      {/* Simplified container without extra wrapper */}
      <div>
        {/* Clean header */}
        <div style={{ marginBottom: "20px" }}>
          <Text
            variant="h3"
            style={{
              color: "#212529",
              fontWeight: "700",
              fontSize: "20px",
              margin: 0,
              lineHeight: "1.3",
            }}
          >
            {label}
          </Text>
        </div>

        {stageHistory.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              color: "#adb5bd",
              fontSize: "14px",
              backgroundColor: "#ffffff",
              borderRadius: "8px",
              border: "2px dashed #dee2e6",
            }}
          >
            <Icon
              name="info-circle"
              style={{ fontSize: 32, marginBottom: 12, opacity: 0.5 }}
            />
            <div>No workflow data available</div>
          </div>
        ) : (
          /* Stage cards only - no top bars */
          <div
            style={{
              display: "flex",
              gap: "16px",
              overflowX: "auto",
              paddingBottom: "12px",
              scrollbarWidth: "thin",
              alignItems: "stretch",
            }}
          >
            {stageHistory.map((stage: any, stageIndex: number) => (
              <CompactStageCard
                key={`stage-card-${stage.stageId}`}
                stage={stage}
                stageIndex={stageIndex}
              />
            ))}
          </div>
        )}
      </div>
    </StyledCoforgeExtensionsStagesStepsStatusWrapper>
  );
}

export default withConfiguration(CoforgeExtensionsStagesStepsStatus);
