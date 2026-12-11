### Description

Thrown when a character gets assigned to a user, or when a character no longer is assigned to any user.

### Further Information

A character can either be explicitly assigned to a user from story, or by the game engine when a new user connects to a game. In both cases, this event gets thrown.

### Full Definitions

`event CharacterReservedUserIDChanged((CHARACTER)_Character, (INTEGER)_OldUserID, (INTEGER)_NewUserID)`

### Example(s)

```
IF
CharacterReservedUserIDChanged((CHARACTER)_Wyll, _, _)
AND
NOT QRY_KarlachAndWyllSameUser()
THEN
ClearFlag((FLAG)_WyllConfrontation_State_CampMomentCanTrigger, NULL_00000000-0000-0000-0000-000000000000);
SetFlag((FLAG)_WyllConfrontation_State_DifferentUsers);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CharacterReservedUserIDChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CharacterReservedUserIDChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=CharacterReservedUserIDChanged)
