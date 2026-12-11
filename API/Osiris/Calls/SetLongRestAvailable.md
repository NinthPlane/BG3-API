### Description

Manually blocks or allows long rests from Osiris script. Define bool in `_IsEnabled`.

### Further Information

- `_IsEnabled`
  - **1:** Long rests are enabled.
  - **0:** Long rests are disabled.

### Full Definitions

`call SetLongRestAvailable((INTEGER)_IsEnabled)`

### Example(s)

```
IF
ReadyCheckPassed("ReturnReadyCheck")
AND
DB_Players(_Player)
THEN
ClearFlag((FLAG)_State_InPrison, _Player);
SetLongRestAvailable(1);
```

### See Also

- [CanAllPartiesLongRest](../Queries/CanAllPartiesLongRest.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetLongRestAvailable)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetLongRestAvailable)
- [Source](https://docs.baldursgate3.game/index.php?title=SetLongRestAvailable)
