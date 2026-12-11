### Description

Sets all skill checks to succeed or fail.

- `1` — makes every skill check roll a success
- `-1` — makes every skill check roll a failure
- `0` — returns skill check rolls to normal

### Further Information

- As evident from the name, it’s a debug call: you shouldn’t use it in the scripts
- For testing purposes you can use shortcuts:
  - Shift + Q — guarantees a success
  - Shift + W — guarantees a failure
  - Shift + E — returns skill check rolls to normal

### Full Definitions

`call DebugDialogSkillCheck((INTEGER)_Flag)`

### Example(s)

```
IF
FlagSet(_Debug_SkillWin, _, _)
THEN
ClearFlag((FLAG)_Debug_SkillWin, NULL_00000000-0000-0000-0000-000000000000, 0);
DebugDialogSkillCheck(1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DebugDialogSkillCheck)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DebugDialogSkillCheck)
- [Source](https://docs.baldursgate3.game/index.php?title=DebugDialogSkillCheck)
