"use client";

import { OperatingTableProps } from "@/components/props/OperatingTableProps";
import { HelpButton } from "@/components/ui/buttons/help-button";
import { ResetButton } from "@/components/ui/buttons/reset-button";
import { EditorInput } from "@/components/ui/custom-input/editor-input";
import { SwitchInput } from "@/components/ui/custom-input/switch-input";
import { TextAreaInput } from "@/components/ui/custom-input/textarea-input";
import { JoinQueue, Operating } from "@/types/Config";

export const OperatingTable = (props: OperatingTableProps) => {
  return (
    <>
      <SwitchInput
        parameter={props.config.operating?.lobbyPlayerSynchronise}
        name="Lobby Player Synchronise"
        key="operating.lobbyPlayerSynchronise"
        change={(v) =>
          props.setConfig({
            ...props.config,
            operating: {
              ...props.config.operating,
              lobbyPlayerSynchronise: v,
            },
          })
        }
        buttons={[
          <ResetButton
            key="operating.lobbyPlayerSynchronise-reset"
            click={() =>
              props.setConfig({
                ...props.config,
                operating: {
                  ...props.config.operating,
                  lobbyPlayerSynchronise: new Operating()
                    .lobbyPlayerSynchronise,
                },
              })
            }
          />,
          <HelpButton
            parameterName="lobbyPlayerSynchronise"
            key="operating.lobbyPlayerSynchronise-help"
          />,
        ]}
      />
      <SwitchInput
        parameter={props.config.operating?.disableServerShutdown}
        name="Disable Server Shutdown"
        key="operating.disableServerShutdown"
        change={(v) =>
          props.setConfig({
            ...props.config,
            operating: {
              ...props.config.operating,
              disableServerShutdown: v,
            },
          })
        }
        buttons={[
          <ResetButton
            key="operating.disableServerShutdown-reset"
            click={() =>
              props.setConfig({
                ...props.config,
                operating: {
                  ...props.config.operating,
                  disableServerShutdown: new Operating().disableServerShutdown,
                },
              })
            }
          />,
          <HelpButton
            parameterName="disableServerShutdown"
            key="operating.disableServerShutdown-help"
          />,
        ]}
      />
      <SwitchInput
        parameter={props.config.operating?.disableCrashReporter}
        name="Disable Crash Reporter"
        key="operating.disableCrashReporter"
        change={(v) =>
          props.setConfig({
            ...props.config,
            operating: {
              ...props.config.operating,
              disableCrashReporter: v,
            },
          })
        }
        buttons={[
          <ResetButton
            key="operating.disableCrashReporter-reset"
            click={() =>
              props.setConfig({
                ...props.config,
                operating: {
                  ...props.config.operating,
                  disableCrashReporter: new Operating().disableCrashReporter,
                },
              })
            }
          />,
          <HelpButton
            parameterName="disableCrashReporter"
            key="operating.disableCrashReporter-help"
          />,
        ]}
      />
      <SwitchInput
        parameter={props.config.operating?.disableAI}
        name="Disable AI"
        key="operating.disableAI"
        change={(v) =>
          props.setConfig({
            ...props.config,
            operating: { ...props.config.operating, disableAI: v },
          })
        }
        buttons={[
          <ResetButton
            key="operating.disableAI-reset"
            click={() =>
              props.setConfig({
                ...props.config,
                operating: {
                  ...props.config.operating,
                  disableAI: new Operating().disableAI,
                },
              })
            }
          />,
          <HelpButton
            parameterName="disableAI"
            key="operating.disableAI-help"
          />,
        ]}
      />
      <EditorInput
        parameter={props.config.operating?.playerSaveTime}
        name="Player Save Time"
        key="operating.playerSaveTime"
        change={(v) =>
          props.setConfig({
            ...props.config,
            operating: {
              ...props.config.operating,
              playerSaveTime: parseInt(v),
            },
          })
        }
        buttons={[
          <ResetButton
            key="operating.playerSaveTime-reset"
            click={() =>
              props.setConfig({
                ...props.config,
                operating: {
                  ...props.config.operating,
                  playerSaveTime: new Operating().playerSaveTime,
                },
              })
            }
          />,
          <HelpButton
            parameterName="playerSaveTime"
            key="operating.playerSaveTime-help"
          />,
        ]}
      />
      <EditorInput
        parameter={props.config.operating?.aiLimit}
        name="AI Limit"
        key="operating.aiLimit"
        min={-1}
        change={(v) =>
          props.setConfig({
            ...props.config,
            operating: {
              ...props.config.operating,
              aiLimit: parseInt(v),
            },
          })
        }
        buttons={[
          <ResetButton
            key="operating.aiLimit-reset"
            click={() =>
              props.setConfig({
                ...props.config,
                operating: {
                  ...props.config.operating,
                  aiLimit: new Operating().aiLimit,
                },
              })
            }
          />,
          <HelpButton parameterName="aiLimit" key="operating.aiLimit-help" />,
        ]}
      />
      <EditorInput
        parameter={props.config.operating?.slotReservationTimeout}
        min={5}
        max={300}
        name="Slot Reservation Timeout"
        key="operating.slotReservationTimeout"
        change={(v) =>
          props.setConfig({
            ...props.config,
            operating: {
              ...props.config.operating,
              slotReservationTimeout: parseInt(v),
            },
          })
        }
        buttons={[
          <ResetButton
            key="operating.slotReservationTimeout-reset"
            click={() =>
              props.setConfig({
                ...props.config,
                operating: {
                  ...props.config.operating,
                  slotReservationTimeout: new Operating()
                    .slotReservationTimeout,
                },
              })
            }
          />,
          <HelpButton
            parameterName="slotReservationTimeout"
            key="operating.slotReservationTimeout-help"
          />,
        ]}
      />
      <TextAreaInput
        name="Disable Navmesh Streaming"
        id="operating.disableNavmeshStreaming"
        placeholder='null = streaming on, [] = all off, ["Soldiers"] = only listed off'
        parameter={
          props.config.operating?.disableNavmeshStreaming == null
            ? "null"
            : JSON.stringify(
                props.config.operating?.disableNavmeshStreaming,
                undefined,
                4
              )
        }
        change={(v) => {
          if (
            v !== null &&
            !(Array.isArray(v) && v.every((n) => typeof n === "string"))
          )
            return;
          props.setConfig({
            ...props.config,
            operating: {
              ...props.config.operating,
              disableNavmeshStreaming: v as string[] | null,
            },
          });
        }}
        buttons={[
          <ResetButton
            key="operating.disableNavmeshStreaming-reset"
            click={() =>
              props.setConfig({
                ...props.config,
                operating: {
                  ...props.config.operating,
                  disableNavmeshStreaming: new Operating()
                    .disableNavmeshStreaming,
                },
              })
            }
          />,
          <HelpButton
            parameterName="disableNavmeshStreaming"
            key="operating.disableNavmeshStreaming-help"
          />,
        ]}
      />
      <EditorInput
        parameter={props.config.operating?.joinQueue?.maxSize}
        name="Join Queue Max Size"
        min={0}
        max={50}
        key="operating.joinQueue.maxSize"
        change={(v) =>
          props.setConfig({
            ...props.config,
            operating: {
              ...props.config.operating,
              joinQueue: {
                ...props.config.operating?.joinQueue,
                maxSize: parseInt(v),
              },
            },
          })
        }
        buttons={[
          <ResetButton
            key="operating.joinQueue.maxSize-reset"
            click={() =>
              props.setConfig({
                ...props.config,
                operating: {
                  ...props.config.operating,
                  joinQueue: new JoinQueue(),
                },
              })
            }
          />,
          <HelpButton
            parameterName="joinQueue"
            key="operating.joinQueue.maxSize-help"
          />,
        ]}
      />
    </>
  );
};
