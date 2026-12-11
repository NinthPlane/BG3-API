
### Full Definitions

`query DialogIsAutomated((DIALOGRESOURCE)_Dialog, [out](INTEGER)_IsAutomated)`

### Example(s)

```
PROC
PROC_StartDialog_ChangeClothing((DIALOGRESOURCE)_Dialog,(INTEGER)_DialogInstance)
AND
DialogIsAutomated(_Dialog, 0)
AND
DB_DialogRequestCache_SpeakerList_Players(_Dialog,_DialogInstance,_Player,_)
AND
NOT DB_Camp_TempVanityArmour((CHARACTER)_Player,_)
AND
NOT DB_EPI_Epilogue_IgnoredPartyGear(_Player)
AND
QRY_GetArmourSet((CHARACTER)_Player)
AND
DB_QRYRTN_GetArmourSet(ARMOURSET.Normal)
THEN
PROC_SetArmourSet((CHARACTER)_Player,ARMOURSET.Vanity);
DB_Camp_TempVanityArmour((CHARACTER)_Player,_DialogInstance);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3c_EPI_MainEpilogue)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DialogIsAutomated)
