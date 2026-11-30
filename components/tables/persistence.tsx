"use client";

import { PersistenceTableProps } from "@/components/props/PersistenceTableProps";
import { HelpButton } from "@/components/ui/buttons/help-button";
import { ResetButton } from "@/components/ui/buttons/reset-button";
import { EditorInput } from "@/components/ui/custom-input/editor-input";
import { SwitchInput } from "@/components/ui/custom-input/switch-input";
import { TextAreaInput } from "@/components/ui/custom-input/textarea-input";
import { Persistence } from "@/types/Config";

export const PersistenceTable = (props: PersistenceTableProps) => {
  const persistence: Persistence = {
    ...new Persistence(),
    ...props.config.game?.gameProperties?.persistence,
  };

  const setPersistence = (changes: Partial<Persistence>) =>
    props.setConfig({
      ...props.config,
      game: {
        ...props.config.game,
        gameProperties: {
          ...props.config.game?.gameProperties,
          persistence: { ...persistence, ...changes },
        },
      },
    });

  return (
    <>
      <EditorInput
        parameter={persistence.autoSaveInterval}
        min={0}
        max={60}
        name="Auto Save Interval (minutes, 0 = off)"
        key="gameProperties.persistence.autoSaveInterval"
        change={(v) => setPersistence({ autoSaveInterval: parseInt(v) })}
        buttons={[
          <ResetButton
            key="gameProperties.persistence.autoSaveInterval-reset"
            click={() =>
              setPersistence({
                autoSaveInterval: new Persistence().autoSaveInterval,
              })
            }
          />,
          <HelpButton
            parameterName="autoSaveInterval"
            key="gameProperties.persistence.autoSaveInterval-help"
          />,
        ]}
      />
      <EditorInput
        parameter={persistence.saveRetention}
        min={1}
        max={128}
        name="Save Retention"
        key="gameProperties.persistence.saveRetention"
        change={(v) => setPersistence({ saveRetention: parseInt(v) })}
        buttons={[
          <ResetButton
            key="gameProperties.persistence.saveRetention-reset"
            click={() =>
              setPersistence({
                saveRetention: new Persistence().saveRetention,
              })
            }
          />,
          <HelpButton
            parameterName="saveRetention"
            key="gameProperties.persistence.saveRetention-help"
          />,
        ]}
      />
      <SwitchInput
        parameter={persistence.loadSessionSave}
        name="Load Session Save"
        key="gameProperties.persistence.loadSessionSave"
        change={(v) => setPersistence({ loadSessionSave: v })}
        buttons={[
          <ResetButton
            key="gameProperties.persistence.loadSessionSave-reset"
            click={() =>
              setPersistence({
                loadSessionSave: new Persistence().loadSessionSave,
              })
            }
          />,
          <HelpButton
            parameterName="loadSessionSave"
            key="gameProperties.persistence.loadSessionSave-help"
          />,
        ]}
      />
      <SwitchInput
        parameter={persistence.keepSessionSave}
        name="Keep Session Save"
        key="gameProperties.persistence.keepSessionSave"
        change={(v) => setPersistence({ keepSessionSave: v })}
        buttons={[
          <ResetButton
            key="gameProperties.persistence.keepSessionSave-reset"
            click={() =>
              setPersistence({
                keepSessionSave: new Persistence().keepSessionSave,
              })
            }
          />,
          <HelpButton
            parameterName="keepSessionSave"
            key="gameProperties.persistence.keepSessionSave-help"
          />,
        ]}
      />
      <EditorInput
        parameter={persistence.hiveId}
        min={0}
        max={16383}
        name="Hive ID"
        key="gameProperties.persistence.hiveId"
        change={(v) => setPersistence({ hiveId: parseInt(v) })}
        buttons={[
          <ResetButton
            key="gameProperties.persistence.hiveId-reset"
            click={() => setPersistence({ hiveId: new Persistence().hiveId })}
          />,
          <HelpButton
            parameterName="hiveId"
            key="gameProperties.persistence.hiveId-help"
          />,
        ]}
      />
      <TextAreaInput
        name="Databases"
        id="gameProperties.persistence.databases"
        placeholder='{ "MyCustomDb": { "preset": "{F128A4430B15EE4F}Configs/Systems/Persistence/Database/JsonSaveGame.conf" } }'
        parameter={
          persistence.databases === undefined
            ? ""
            : JSON.stringify(persistence.databases, undefined, 4)
        }
        change={(v) => {
          if (typeof v !== "object" || v === null || Array.isArray(v)) return;
          setPersistence({ databases: v as Persistence["databases"] });
        }}
        buttons={[
          <ResetButton
            key="gameProperties.persistence.databases-reset"
            click={() => setPersistence({ databases: undefined })}
          />,
          <HelpButton
            parameterName="databases"
            key="gameProperties.persistence.databases-help"
          />,
        ]}
      />
      <TextAreaInput
        name="Storages"
        id="gameProperties.persistence.storages"
        placeholder='{ "session": { "database": "MyCustomDb" } }'
        parameter={
          persistence.storages === undefined
            ? ""
            : JSON.stringify(persistence.storages, undefined, 4)
        }
        change={(v) => {
          if (typeof v !== "object" || v === null || Array.isArray(v)) return;
          setPersistence({ storages: v as Persistence["storages"] });
        }}
        buttons={[
          <ResetButton
            key="gameProperties.persistence.storages-reset"
            click={() => setPersistence({ storages: undefined })}
          />,
          <HelpButton
            parameterName="storages"
            key="gameProperties.persistence.storages-help"
          />,
        ]}
      />
    </>
  );
};
