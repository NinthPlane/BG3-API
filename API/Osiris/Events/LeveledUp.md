### Description

Sent when a character levels up.

### Further Information

This event is thrown once per level the character gains. For Players, this is thrown when the character gains enough XP to advance to the next level, even if they don't spend their new points.

### Full Definitions

`event LeveledUp((CHARACTER)_Character)`

### Example(s)

```
IF
LeveledUp(_Avatar)
AND
DB_Avatars(_Avatar)
AND
GetLevel(_Avatar, _Level)
AND
_Level >= 5
THEN
SetFlag(_Flag, NULL_00000000-0000-0000-0000-000000000000, 0);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+LeveledUp)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=LeveledUp)
- [Source](https://docs.baldursgate3.game/index.php?title=LeveledUp)
