### Description

Returns the current gender of the character.

Parameters:

- `_Character` = the character you’re checking
- `_AllowShapeshiftOverride` = Values 0 or 1 (representing bool values false an true). When set to 0 returns the gender of true shape. When set to 1 returns the gender value of the current shape. Example: Gale is “Male“ but if he shapeshifts into a female elf his current shape is “Female“ while his true shape is still “Male“
- `_Gender` = the return value in string form.

### Full Definitions

`query GetGender((CHARACTER)_Character, (INTEGER)_AllowShapeshiftOverride, [out](STRING)_Gender)`

### Example(s)

```
PROC
PROC_Apprentice_TadpoleSceneSetUp((CHARACTER)_Player)
AND
GetGender(_Player,0,_Gender)
AND
DB_Apprentice_TadpoledGender(_Gender, _Flag)
THEN
SetFlag(_Flag, _Apprentice);
```

### See Also

- [GetIdentity](GetIdentity.md)
- [GetBodyType](GetBodyType.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetGender)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetGender)
- [Source](https://docs.baldursgate3.game/index.php?title=GetGender)
