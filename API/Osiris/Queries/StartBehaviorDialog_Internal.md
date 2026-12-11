
### Full Definitions

`query StartBehaviorDialog_Internal((DIALOGRESOURCE)_Dialog, (INTEGER)_AllowAttack, (GUIDSTRING)_Speaker1, (GUIDSTRING)_Speaker2, (GUIDSTRING)_Speaker3, (GUIDSTRING)_Speaker4, (GUIDSTRING)_Speaker5, (GUIDSTRING)_Speaker6, (GUIDSTRING)_Speaker7, (GUIDSTRING)_Speaker8, (GUIDSTRING)_TriggerID, [out](INTEGER)_Success, [out](INTEGER)_DialogInstance)`

### Example(s)

```
PROC
PROC_WYR_OrinsImpersonation_Anvil_StartWorldBehavior((CHARACTER)_Char)
AND
NOT DB_PermaDefeated(_Char)
AND
NOT DB_Is_InCombat((GUIDSTRING)_Char, _)
AND
NOT DB_WYR_OrinsImpersonation_Behavior_Anvil((CHARACTER)_Char, _)
AND
NOT DB_WYR_OrinsImpersonation_Behavior_Anvil_StopLoop(_Char)
AND
StartBehaviorDialog_Internal(
(DIALOGRESOURCE)BHVR_WRLD_DEN_WeaponSmith_Anvil_76b162f7-e424-4ac7-e028-4241b7ff1599,
1,
(CHARACTER)_Char,
NULL_00000000-0000-0000-0000-000000000000, NULL_00000000-0000-0000-0000-000000000000, NULL_00000000-0000-0000-0000-000000000000, NULL_00000000-0000-0000-0000-000000000000, NULL_00000000-0000-0000-0000-000000000000, NULL_00000000-0000-0000-0000-000000000000, NULL_00000000-0000-0000-0000-000000000000,
(TRIGGER)S_BHVR_WRLD_WYR_OrinsImpersonation_Anvil_SceneTrigger_001_2f93f84c-2fd9-4580-b1fc-087d2a04bc98, _Success, _DialogID)
THEN
DB_WYR_OrinsImpersonation_Behavior_Anvil(_Char, _DialogID);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3_WYR_OrinsImpersonation)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartBehaviorDialog_Internal)
