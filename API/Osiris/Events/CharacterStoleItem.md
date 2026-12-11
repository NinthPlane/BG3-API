### Description

Thrown when `_Character` successfully stole `_Item` in the world.
Parameters:

- `(ITEM)_Item`: the stolen item
- `(GUIDSTRING)_ItemRootTemplate`: root template of the stolen item
- `(REAL)_X`: X coordinate where the theft took place
- `(REAL)_Y`: Y coordinate where the theft took place
- `(REAL)_Z`: Z coordinate where the theft took place
- `(CHARACTER)_OldOwner`: victim of the theft
- `(ITEM)_SrcContainer`: container that used to contain the stolen item, `NULL_00000000-0000-0000-0000-000000000000`if the item was not in a container
- `(INTEGER)_Amount`: how many of the items were stolen if they were a stack. Will always be 1 if item is not stackable.
- `(INTEGER)_GoldValue`: total gold value that was stolen with `_Amount` taken into account.

### Further Information

Stealing vs Pickpocketing

- Pickpocketing an item throws different events:
  - [CharacterPickpocketFailed](CharacterPickpocketFailed.md) on fail
  - [CharacterPickpocketSuccess](CharacterPickpocketSuccess.md) on success

### Full Definitions

`event CharacterStoleItem((CHARACTER)_Character, (ITEM)_Item, (GUIDSTRING)_ItemRootTemplate, (REAL)_X, (REAL)_Y, (REAL)_Z, (CHARACTER)_OldOwner, (ITEM)_SrcContainer, (INTEGER)_Amount, (INTEGER)_GoldValue)`

### Example(s)

```
IF
CharacterStoleItem(_Thief, _ZhentShipment_Chest, _, _X,_Y,_Z, _Victim, _, _, _)
AND
NOT DB_PartyMembers(_Victim)
AND
DB_PartyMembers(_Thief)
AND
NOT DB_GlobalFlag(_ZhentShipment_Quest_Intimidated)
AND
NOT DB_GlobalFlag(_ZhentShipment_State_ChestNotInPlace)
THEN
DB_ZhenShipment_ChestStolen(1);
PROC_GlobalSetFlagAndCache(_ZhentShipment_State_ChestNotInPlace);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterStoleItem)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterStoleItem)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterStoleItem)
