### Description

Sent when `_Character` is disarmed of an `_Item` that was equipped in the slot `_SlotName`.

### Full Definitions

`event CharacterDisarmed((CHARACTER)_Character, (ITEM)_Item, (STRING)_SlotName)`

### Example(s)

```
IF
CharacterDisarmed((CHARACTER)_Player,_Weapon,_)
AND
DB_Players(_Player)
AND
GetPosition(_Player,_X,_Y,_Z)
THEN
ApplyStatus(_Weapon,"ITEM_SHIMMER_DISARMED",-1.0,1);
ScatterAt(_Weapon,_X,_Y,_Z,3.0);
DB_PlayerWeaponDisarmed((ITEM)_Weapon,_Player);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterDisarmed)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterDisarmed)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterDisarmed)
