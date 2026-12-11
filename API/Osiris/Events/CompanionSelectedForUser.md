### Description

A player with `_UserID` has created their Daisy `_Character` in the character creator.

### Further Information

- Daisy is the internal name for the protector/dream character that is created at character creation.

### Full Definitions

`event CompanionSelectedForUser((CHARACTER)_Character, (INTEGER)_UserID)`

### Example(s)

```
IF
CompanionSelectedForUser(_Daisy,_UserID)
AND
DB_Avatars(_Avatar)
AND
GetReservedUserID(_Avatar,_UserID)
AND
NOT DB_GLO_DaisyDreams_Relationships(_Avatar, _)
AND
GetIdentity(_Daisy,0,_Gender)
THEN
DB_GLO_DaisyDreams_Relationships(_Avatar, _Daisy);
PROC_DaisyDesire_SetDaisyFor(_Avatar, _Daisy, _Gender);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CompanionSelectedForUser)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CompanionSelectedForUser)
- [Source](https://docs.baldursgate3.game/index.php?title=CompanionSelectedForUser)
