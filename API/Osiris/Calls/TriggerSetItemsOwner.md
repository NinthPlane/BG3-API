### Description

Sets `_Owner` as current owner for all items inside of `_AreaTrigger`.

### Full Definitions

`call TriggerSetItemsOwner((TRIGGER)_AreaTrigger, (CHARACTER)_Owner)`

### Example(s)

```
PROC
PROC_Init_SetItemOwners((STRING)_Region)
AND
DB_ItemOwnerShipTriggers(_Region,_Trigger,_Owner)
THEN
TriggerSetItemsOwner(_Trigger,_Owner);
PROC_TriggerRegisterForPlayers(_Trigger);
NOT DB_ItemOwnerShipTriggers(_Region,_Trigger,_Owner);
DB_OwnershipTrigger_Internal(_Trigger, (CHARACTER)_Owner);
```

### See Also

- [TriggerClearItemsOwner](TriggerClearItemsOwner.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+TriggerSetItemsOwner)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=TriggerSetItemsOwner)
- [Source](https://docs.baldursgate3.game/index.php?title=TriggerSetItemsOwner)
