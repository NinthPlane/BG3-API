### Description

Performs the same operation as , by taking the position of `_Target` at the time this call is made, and moving the item to that position. Additionally, if `_UseRotation` is **1** then during its trajectory the item will gradually rotate to the rotation of `_Target`.

### Full Definitions

`call ItemMoveTo((ITEM)_Item, (GUIDSTRING)_Target, (REAL)_Speed, (REAL)_Acceleration, (INTEGER)_UseRotation, (STRING)_Event, (INTEGER)_DoHits)`

`call ItemMoveTo((ITEM)_Item, (GUIDSTRING)_Target, (REAL)_Speed, (REAL)_Acceleration, (INTEGER)_UseRotation, (STRING)_Event)`

`call ItemMoveTo((ITEM)_Item, (GUIDSTRING)_Target, (REAL)_Speed, (REAL)_Acceleration, (INTEGER)_UseRotation)`

### Example(s)

```
IF
FlagSet(_SilentLibrary_State_SecretDoorOpened, NULL_00000000-0000-0000-0000-000000000000, _)
THEN
ItemMoveTo(_SilentLibrary_SecretDoor, _SilentLibrary_SecretDoorDestination, 2.0, 0.0, 0, "SilentLibrary_OpenSecretDoor", 0);
```

### See Also

- [ItemMoveToPosition](ItemMoveToPosition.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ItemMoveTo)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ItemMoveTo)
- [Source](https://docs.baldursgate3.game/index.php?title=ItemMoveTo)
