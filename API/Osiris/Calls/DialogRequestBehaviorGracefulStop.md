
### Full Definitions

`call DialogRequestBehaviorGracefulStop((INTEGER)_InstanceID, (INTEGER)_Immediate)`

### Example(s)

```
IF
TextEvent("OIWRLDBHVR_Anvil_Orin_GracefulStop")
AND
DB_WYR_OrinsImpersonation_Behavior_Anvil(S_GLO_Orin_bf24e0ec-a3a6-4905-bd2d-45dc8edf8101, _DialogID)
AND
GetHostCharacter(_Player)
THEN
DebugText(_Player, "OIWRLDBHVR_Anvil_Orin_GracefulStop");
DialogRequestBehaviorGracefulStop((INTEGER)_DialogID, 0);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3_WYR_OrinsImpersonation)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogRequestBehaviorGracefulStop)
