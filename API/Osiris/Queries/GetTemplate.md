### Description

Returns the root template `_Template` of `_Target`.

### Full Definitions

`query GetTemplate((GUIDSTRING)_Target, [out](GUIDSTRING)_Template)`

### Example(s)

```
IF
MovedFromTo((ITEM)_GortashGloves, _Gortash, (ITEM)_CampChest, _)
AND
DB_Camp_UserCampChest(_, _CampChest)
AND
GetTemplate(_GortashGloves, _MAG_Gortash_Gloves)
AND
QRY_GetClosestAvailableCharacterTo(_Gortash, 0)
AND
DB_ClosestAvailableCharacterTo_PreferAvatar(_Char, _Gortash, _, _)
THEN
ToInventory(_GortashGloves, _Char);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetTemplate)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetTemplate)
- [Source](https://docs.baldursgate3.game/index.php?title=GetTemplate)
