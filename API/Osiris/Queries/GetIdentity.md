### Description

Returns the current identity value of the character.

Parameters:

- `_Character` = the character you’re checking
- `_AllowShapeshiftOverride` = Whether to get the value from true shape or current shape. Check [GetGender](GetGender.md) for more info
- `_Identity` = the return value in string form. Values can be found in UUID Table Enumerations>Identity

### Full Definitions

`query GetIdentity((CHARACTER)_Character, (INTEGER)_AllowShapeshiftOverride, [out](STRING)_Identity)`

### Example(s)

```
IF
CompanionSelectedForUser(_Daisy,_UserID)
AND
DB_Avatars(_Avatar)
AND
DB_GLO_DaisyDreams_Relationships(_Avatar, _OldDaisy)
AND
DB_GLO_DaisyDreams_Daisies(_OldDaisy)
AND
GetReservedUserID(_Avatar,_UserID)
AND
GetIdentity(_Daisy,0,_Gender)
THEN
DB_GLO_DaisyDreams_Relationships(_Avatar, _Daisy);
NOT DB_GLO_DaisyDreams_Relationships(_Avatar, _OldDaisy);
PROC_DaisyDesire_SetDaisyFor(_Avatar, _Daisy, _Gender);
```

### See Also

- [GetGender](GetGender.md)
- [GetBodyType](GetBodyType.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetIdentity)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=GetIdentity)
- [Source](https://docs.baldursgate3.game/index.php?title=GetIdentity)
