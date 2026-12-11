### Description

Cancels a **ReadyCheck** with ID `_EventId`.

### Full Definitions

`call ReadyCheckCancel((STRING)_EventId)`

### Example(s)

```
IF
DB_MOO_Roof_ColonyTeleporterActivator(_Player, "MOO_Audience_ReadyCheck")
AND
DB_CantTalk(_Ketheric)
THEN
NOT DB_MOO_Roof_ColonyTeleporterActivator(_Player, "MOO_Audience_ReadyCheck");
ReadyCheckCancel("MOO_Audience_ReadyCheck");
```

### See Also

- [ReadyCheckGlobal](ReadyCheckGlobal.md)
- [ReadyCheckSpecific](ReadyCheckSpecific.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ReadyCheckCancel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ReadyCheckCancel)
- [Source](https://docs.baldursgate3.game/index.php?title=ReadyCheckCancel)
