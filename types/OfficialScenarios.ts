import { OptionsInterface } from "@/components/ui/multi-select";

// Official scenarios as of Arma Reforger 1.6.0
// https://community.bistudio.com/wiki/Arma_Reforger:Server_Config#scenarioId
export const OfficialScenarios: OptionsInterface[] = [
  {
    label: "Conflict - Everon",
    value: "{ECC61978EDCC2B5A}Missions/23_Campaign.conf",
  },
  {
    label: "Training",
    value: "{002AF7323E0129AF}Missions/Tutorial.conf",
  },
  {
    label: "Game Master - Everon",
    value: "{59AD59368755F41A}Missions/21_GM_Eden.conf",
  },
  {
    label: "Game Master - Arland",
    value: "{2BBBE828037C6F4B}Missions/22_GM_Arland.conf",
  },
  {
    label: "Game Master - Kolguyev",
    value: "{F45C6C15D31252E6}Missions/27_GM_Cain.conf",
  },
  {
    label: "Conflict - Northern Everon",
    value: "{C700DB41F0C546E1}Missions/23_Campaign_NorthCentral.conf",
  },
  {
    label: "Conflict - Southern Everon",
    value: "{28802845ADA64D52}Missions/23_Campaign_SWCoast.conf",
  },
  {
    label: "Conflict - Western Everon",
    value: "{94992A3D7CE4FF8A}Missions/23_Campaign_Western.conf",
  },
  {
    label: "Conflict - Montignac",
    value: "{FDE33AFE2ED7875B}Missions/23_Campaign_Montignac.conf",
  },
  {
    label: "Combat Ops - Arland",
    value: "{DAA03C6E6099D50F}Missions/24_CombatOps.conf",
  },
  {
    label: "Conflict - Arland",
    value: "{C41618FD18E9D714}Missions/23_Campaign_Arland.conf",
  },
  {
    label: "Combat Ops - Everon",
    value: "{DFAC5FABD11F2390}Missions/26_CombatOpsEveron.conf",
  },
  {
    label: "Capture & Hold - Briars",
    value: "{3F2E005F43DBD2F8}Missions/CAH_Briars_Coast.conf",
  },
  {
    label: "Capture & Hold - Montfort Castle",
    value: "{F1A1BEA67132113E}Missions/CAH_Castle.conf",
  },
  {
    label: "Capture & Hold - Concrete Plant",
    value: "{589945FB9FA7B97D}Missions/CAH_Concrete_Plant.conf",
  },
  {
    label: "Capture & Hold - Almara Factory",
    value: "{9405201CBD22A30C}Missions/CAH_Factory.conf",
  },
  {
    label: "Capture & Hold - Simon's Wood",
    value: "{1CD06B409C6FAE56}Missions/CAH_Forest.conf",
  },
  {
    label: "Capture & Hold - Le Moule",
    value: "{7C491B1FCC0FF0E1}Missions/CAH_LeMoule.conf",
  },
  {
    label: "Capture & Hold - Camp Blake",
    value: "{6EA2E454519E5869}Missions/CAH_Military_Base.conf",
  },
  {
    label: "Capture & Hold - Morton",
    value: "{2B4183DF23E88249}Missions/CAH_Morton.conf",
  },
  {
    label: "Elimination",
    value: "{C47A1A6245A13B26}Missions/SP01_ReginaV2.conf",
  },
  {
    label: "Air Support",
    value: "{0648CDB32D6B02B3}Missions/SP02_AirSupport.conf",
  },
  {
    label: "Conflict: HQ Commander - Everon",
    value: "{0220741028718E7F}Missions/23_Campaign_HQC_Everon.conf",
  },
  {
    label: "Conflict: HQ Commander - Arland",
    value: "{68D1240A11492545}Missions/23_Campaign_HQC_Arland.conf",
  },
  {
    label: "Conflict: HQ Commander - Kolguyev",
    value: "{BB5345C22DD2B655}Missions/23_Campaign_HQC_Cain.conf",
  },
  {
    label: "Operation Omega 01: Over The Hills And Far Away",
    value: "{10B8582BAD9F7040}Missions/Scenario01_Intro.conf",
  },
  {
    label: "Operation Omega 02: Radio Check",
    value: "{1D76AF6DC4DF0577}Missions/Scenario02_Steal.conf",
  },
  {
    label: "Operation Omega 03: Light In The Dark",
    value: "{D1647575BCEA5A05}Missions/Scenario03_Villa.conf",
  },
  {
    label: "Operation Omega 04: Red Silence",
    value: "{6D224A109B973DD8}Missions/Scenario04_Sabotage.conf",
  },
  {
    label: "Operation Omega 05: Cliffhanger",
    value: "{FA2AB0181129CB16}Missions/Scenario05_Hill.conf",
  },
  {
    label: "Combat Ops - Kolguyev",
    value: "{CB347F2F10065C9C}Missions/CombatOpsCain.conf",
  },
];

export const AllScenarios = [...OfficialScenarios];
