### Description

The event is triggered when the amor set of character `_Character` to `_ArmorSet`

### Full Definitions

`event ArmorSetChanged((CHARACTER)_Character, (ARMOURSET)_ArmorSet)`

### Example(s)

```
IF
ArmorSetChanged((CHARACTER)_Player_Gale, _ArmourSet)
AND
NOT DB_Offstage(_GaleDouble)
THEN
PROC_SetArmourSet(_GaleDouble, _ArmourSet);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ArmorSetChanged)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ArmorSetChanged)
- [Source](https://docs.baldursgate3.game/index.php?title=ArmorSetChanged)
