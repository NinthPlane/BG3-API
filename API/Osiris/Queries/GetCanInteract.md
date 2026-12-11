### Description

This query checks if the `_Item` can be interacted with. The `_Bool` returns a 1 if yes, and a 0 if no. Non-interactable items cannot be clicked on or interacted with by players (area-of-effect spells etc won't affect them either), and generally behave like scenery.

### Full Definitions

`query GetCanInteract((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
IF
EnteredTrigger(_Player, (TRIGGER)_TriggerEntranceDoor)
AND
DB_Players(_Player)
AND
GetCanInteract((ITEM)_StreetDoor, 0)
AND
GetFlag((FLAG)_PlayerHasLetter, _Player, 1)
THEN
SetCanInteract(_StreetDoor, 1);
```

### See Also

- [GetDisableUse](GetDisableUse.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetCanInteract)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetCanInteract)
- [Source](https://docs.baldursgate3.game/index.php?title=GetCanInteract)
